#!/usr/bin/env node

import { constants } from "node:fs";
import {
  access,
  cp,
  mkdir,
  mkdtemp,
  readFile,
  rename,
  rm,
  stat,
  writeFile,
} from "node:fs/promises";
import { homedir, tmpdir } from "node:os";
import {
  basename,
  dirname,
  join,
  posix,
  resolve,
  sep,
  win32,
} from "node:path";
import { pathToFileURL } from "node:url";

const OFFICIAL_HOST = "aigc-ai.com";
const OFFICIAL_DRAFT_PATH = "/openapi/capcut-mate/v1/get_draft";
const DRAFT_ID_PATTERN = /^[A-Za-z0-9._-]{20,32}$/u;
const MAX_FILE_COUNT = 500;
const MAX_LIST_BYTES = 5 * 1024 * 1024;
const MAX_SINGLE_FILE_BYTES = 256 * 1024 * 1024;
const MAX_TOTAL_BYTES = 1024 * 1024 * 1024;

function isInside(root, target) {
  const normalizedRoot = resolve(root);
  const normalizedTarget = resolve(target);
  return (
    normalizedTarget === normalizedRoot ||
    normalizedTarget.startsWith(`${normalizedRoot}${sep}`)
  );
}

async function pathExists(target) {
  try {
    await stat(target);
    return true;
  } catch (error) {
    if (error?.code === "ENOENT") return false;
    throw error;
  }
}

function requireOfficialUrl(raw, expectedPath) {
  let url;
  try {
    url = new URL(raw);
  } catch {
    throw new Error(`无效链接：${raw}`);
  }
  if (
    url.protocol !== "https:" ||
    url.hostname.toLowerCase() !== OFFICIAL_HOST ||
    (expectedPath && url.pathname !== expectedPath)
  ) {
    throw new Error(`仅允许下载https://${OFFICIAL_HOST}提供的草稿文件`);
  }
  return url;
}

export function parseOfficialDraftUrl(raw) {
  const url = requireOfficialUrl(raw, OFFICIAL_DRAFT_PATH);
  const draftId = url.searchParams.get("draft_id");
  if (
    !draftId ||
    !DRAFT_ID_PATTERN.test(draftId) ||
    draftId === "." ||
    draftId === ".."
  ) {
    throw new Error("草稿链接缺少有效的draft_id");
  }
  return { url, draftId };
}

export function relativeDraftPath(fileUrl, draftId) {
  let rawDecoded;
  try {
    rawDecoded = decodeURIComponent(fileUrl).replaceAll("\\", "/");
  } catch {
    throw new Error(`无效链接：${fileUrl}`);
  }
  if (rawDecoded.split("/").some((part) => part === "." || part === "..")) {
    throw new Error(`检测到草稿路径穿越：${fileUrl}`);
  }
  const url = requireOfficialUrl(fileUrl);
  const decoded = decodeURIComponent(url.pathname).replaceAll("\\", "/");
  const parts = decoded.split("/").filter(Boolean);
  const index = parts.indexOf(draftId);
  if (index < 0) {
    throw new Error(`文件链接不属于草稿${draftId}`);
  }
  const relative = parts.slice(index);
  if (
    relative.length < 2 ||
    relative.some(
      (part) =>
        part === "." ||
        part === ".." ||
        part.includes(":") ||
        part.includes("\0"),
    )
  ) {
    throw new Error(`检测到草稿路径穿越：${fileUrl}`);
  }
  return relative;
}

function safeJoin(root, parts) {
  const target = resolve(root, ...parts);
  if (!isInside(root, target)) {
    throw new Error(`检测到草稿路径穿越：${target}`);
  }
  return target;
}

export function discoverDraftRoots(
  platform = process.platform,
  homeDirectory = homedir(),
  environment = process.env,
) {
  const candidates = [
    environment.JIANYING_DRAFT_ROOT,
    environment.CAPCUT_DRAFT_ROOT,
  ];
  if (platform === "win32") {
    const localAppData =
      environment.LOCALAPPDATA ??
      win32.join(homeDirectory, "AppData", "Local");
    candidates.push(
      win32.join(
        localAppData,
        "JianyingPro",
        "User Data",
        "Projects",
        "com.lveditor.draft",
      ),
    );
  } else if (platform === "darwin") {
    candidates.push(
      posix.join(
        homeDirectory,
        "Movies",
        "JianyingPro",
        "User Data",
        "Projects",
        "com.lveditor.draft",
      ),
    );
  }
  return [...new Set(candidates.filter(Boolean))];
}

function rewritePaths(value, sourceRoot, targetRoot) {
  if (Array.isArray(value)) {
    for (const item of value) rewritePaths(item, sourceRoot, targetRoot);
    return;
  }
  if (!value || typeof value !== "object") return;
  for (const key of ["path", "media_path"]) {
    const candidate = value[key];
    if (typeof candidate !== "string") continue;
    if (candidate.toLowerCase().startsWith(sourceRoot.toLowerCase())) {
      const relative = candidate
        .slice(sourceRoot.length)
        .replace(/^[\\/]+/u, "");
      value[key] = join(targetRoot, relative);
    }
  }
  for (const child of Object.values(value)) {
    rewritePaths(child, sourceRoot, targetRoot);
  }
}

async function patchInstalledDraft(directory, sourceRoot, targetRoot, draftRoot) {
  const contentPath = join(directory, "draft_content.json");
  if (await pathExists(contentPath)) {
    const content = JSON.parse(await readFile(contentPath, "utf8"));
    rewritePaths(content, sourceRoot, targetRoot);
    await writeFile(contentPath, `${JSON.stringify(content, null, 2)}\n`, "utf8");
  }

  const metaPath = join(directory, "draft_meta_info.json");
  if (await pathExists(metaPath)) {
    const meta = JSON.parse(await readFile(metaPath, "utf8"));
    meta.draft_name = basename(targetRoot);
    meta.draft_fold_path = targetRoot;
    meta.draft_root_path = draftRoot;
    await writeFile(metaPath, `${JSON.stringify(meta, null, 2)}\n`, "utf8");
  }
}

export async function installDraftDirectory(sourceDirectory, draftRoot) {
  const source = resolve(sourceDirectory);
  const sourceInfo = await stat(source);
  if (!sourceInfo.isDirectory()) throw new Error("下载结果不是草稿目录");

  const root = resolve(draftRoot);
  const rootInfo = await stat(root);
  if (!rootInfo.isDirectory()) throw new Error("剪映草稿路径不是目录");
  await access(root, constants.W_OK);

  const draftId = basename(source);
  if (!DRAFT_ID_PATTERN.test(draftId)) throw new Error("草稿目录名不是有效draft_id");
  const target = join(root, draftId);
  if (!isInside(root, target)) throw new Error("目标草稿路径越界");
  if (await pathExists(target)) throw new Error(`同名草稿已经存在：${target}`);

  const temporary = join(
    root,
    `.${draftId}.installing-${process.pid}-${Date.now()}`,
  );
  if (!isInside(root, temporary)) throw new Error("临时安装路径越界");
  try {
    await cp(source, temporary, {
      recursive: true,
      force: false,
      errorOnExist: true,
    });
    await patchInstalledDraft(temporary, source, target, root);
    await rename(temporary, target);
    return target;
  } catch (error) {
    await rm(temporary, { recursive: true, force: true });
    throw error;
  }
}

async function fetchBytes(
  url,
  fetchImpl = fetch,
  maxBytes = MAX_SINGLE_FILE_BYTES,
) {
  let lastError;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      const response = await fetchImpl(url, {
        headers: { accept: "application/json, application/octet-stream" },
        redirect: "manual",
        signal: AbortSignal.timeout(30_000),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      if (response.url) requireOfficialUrl(response.url);
      const declaredSize = Number(response.headers?.get?.("content-length"));
      if (Number.isFinite(declaredSize) && declaredSize > maxBytes) {
        throw new Error(`文件超过大小限制：${declaredSize} bytes`);
      }
      const bytes = Buffer.from(await response.arrayBuffer());
      if (bytes.length > maxBytes) {
        throw new Error(`文件超过大小限制：${bytes.length} bytes`);
      }
      return bytes;
    } catch (error) {
      lastError = error;
    }
  }
  throw new Error(
    `下载失败：${lastError instanceof Error ? lastError.message : String(lastError)}`,
  );
}

function rewriteHostedPaths(value, jsonDirectory, draftId) {
  if (Array.isArray(value)) {
    for (const item of value) rewriteHostedPaths(item, jsonDirectory, draftId);
    return;
  }
  if (!value || typeof value !== "object") return;
  for (const key of ["path", "media_path"]) {
    const candidate = value[key];
    if (typeof candidate !== "string") continue;
    const parts = candidate.replaceAll("\\", "/").split("/").filter(Boolean);
    const index = parts.indexOf(draftId);
    if (index >= 0 && parts.length > index + 1) {
      value[key] = join(jsonDirectory, ...parts.slice(index + 1));
    }
  }
  for (const child of Object.values(value)) {
    rewriteHostedPaths(child, jsonDirectory, draftId);
  }
}

export async function downloadDraft(draftUrl, outputDirectory, fetchImpl = fetch) {
  const { draftId } = parseOfficialDraftUrl(draftUrl);
  const rawList = await fetchBytes(
    draftUrl,
    fetchImpl,
    MAX_LIST_BYTES,
  );
  let response;
  try {
    response = JSON.parse(rawList.toString("utf8"));
  } catch {
    throw new Error("草稿文件列表不是有效JSON");
  }
  const files = response?.files ?? response?.data?.files;
  if (response?.code !== 0 || !Array.isArray(files)) {
    throw new Error("草稿文件列表响应格式不正确");
  }
  if (files.length === 0 || files.length > MAX_FILE_COUNT) {
    throw new Error(`草稿文件数量必须在1到${MAX_FILE_COUNT}之间`);
  }

  const entries = [];
  const normalizedTargets = new Set();
  for (const fileUrl of files) {
    if (typeof fileUrl !== "string") {
      throw new Error("草稿文件列表包含非字符串链接");
    }
    const parts = relativeDraftPath(fileUrl, draftId);
    const normalized = parts.join("/").toLowerCase();
    if (normalizedTargets.has(normalized)) {
      throw new Error(`草稿文件存在重复目标路径：${parts.join("/")}`);
    }
    normalizedTargets.add(normalized);
    entries.push({ fileUrl, parts });
  }
  const requiredFiles = [
    `${draftId.toLowerCase()}/draft_content.json`,
    `${draftId.toLowerCase()}/draft_meta_info.json`,
  ];
  for (const required of requiredFiles) {
    if (!normalizedTargets.has(required)) {
      throw new Error(`草稿缺少核心文件：${required.split("/").at(-1)}`);
    }
  }

  const outputRoot = resolve(outputDirectory);
  await mkdir(outputRoot, { recursive: true });
  const temporary = safeJoin(outputRoot, [`.download-${draftId}`]);
  const finalDirectory = safeJoin(outputRoot, [draftId]);
  if (await pathExists(finalDirectory)) {
    throw new Error(`下载目录已经存在：${finalDirectory}`);
  }
  await rm(temporary, { recursive: true, force: true });
  await mkdir(temporary, { recursive: false });

  try {
    let totalBytes = 0;
    for (const { fileUrl, parts } of entries) {
      const target = safeJoin(temporary, parts);
      const finalTarget = safeJoin(outputRoot, parts);
      const raw = await fetchBytes(fileUrl, fetchImpl);
      totalBytes += raw.length;
      if (totalBytes > MAX_TOTAL_BYTES) {
        throw new Error("草稿下载总大小超过1GB限制");
      }
      await mkdir(dirname(target), { recursive: true });
      if (target.toLowerCase().endsWith(".json")) {
        try {
          const data = JSON.parse(raw.toString("utf8"));
          rewriteHostedPaths(data, dirname(finalTarget), draftId);
          await writeFile(target, `${JSON.stringify(data, null, 2)}\n`, "utf8");
        } catch (error) {
          if (error instanceof SyntaxError) await writeFile(target, raw);
          else throw error;
        }
      } else {
        await writeFile(target, raw);
      }
    }
    const downloaded = join(temporary, draftId);
    if (!(await pathExists(downloaded))) throw new Error("草稿文件列表为空");
    await rename(downloaded, finalDirectory);
    return finalDirectory;
  } finally {
    await rm(temporary, { recursive: true, force: true });
  }
}

async function findWritableDraftRoot(candidates) {
  for (const candidate of candidates) {
    try {
      const info = await stat(candidate);
      if (!info.isDirectory()) continue;
      await access(candidate, constants.W_OK);
      return candidate;
    } catch {
      // 继续检查下一个候选目录。
    }
  }
  return undefined;
}

function parseArgs(args) {
  const options = {};
  for (let index = 0; index < args.length; index += 1) {
    const argument = args[index];
    if (argument === "--help" || argument === "-h") {
      options.help = true;
      continue;
    }
    if (
      argument === "--draft-url" ||
      argument === "--draft-root" ||
      argument === "--work-dir"
    ) {
      const value = args[index + 1];
      if (!value) throw new Error(`${argument}缺少参数`);
      options[argument.slice(2)] = value;
      index += 1;
      continue;
    }
    throw new Error(`未知参数：${argument}`);
  }
  return options;
}

function usage() {
  return [
    "剪映小助手草稿安装器",
    "",
    "用法：",
    "  node scripts/install-draft.mjs --draft-url <草稿下载链接>",
    "  node scripts/install-draft.mjs --draft-url <草稿下载链接> --draft-root <剪映草稿目录>",
    "",
    "也可设置环境变量 JIANYING_DRAFT_ROOT 指定剪映草稿目录。",
    "安装器不会覆盖同名草稿。",
  ].join("\n");
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  if (options.help) {
    process.stdout.write(`${usage()}\n`);
    return;
  }
  if (!options["draft-url"]) throw new Error("必须提供--draft-url");

  const draftRoot =
    options["draft-root"] ??
    (await findWritableDraftRoot(discoverDraftRoots()));
  if (!draftRoot) {
    throw new Error(
      "未找到可写的剪映草稿目录，请使用--draft-root或JIANYING_DRAFT_ROOT指定",
    );
  }
  const workRoot = options["work-dir"]
    ? resolve(options["work-dir"])
    : await mkdtemp(join(tmpdir(), "jianying-assistant-"));
  const removeWorkRoot = !options["work-dir"];

  try {
    const downloaded = await downloadDraft(options["draft-url"], workRoot);
    const installed = await installDraftDirectory(downloaded, draftRoot);
    process.stdout.write(
      `${JSON.stringify({ installed: true, draftDirectory: installed }, null, 2)}\n`,
    );
  } finally {
    if (removeWorkRoot) {
      await rm(workRoot, { recursive: true, force: true });
    }
  }
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  main().catch((error) => {
    process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
    process.exitCode = 1;
  });
}
