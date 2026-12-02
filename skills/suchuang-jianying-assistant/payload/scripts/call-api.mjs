#!/usr/bin/env node

import { readFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";

export const OFFICIAL_BASE_URL =
  "https://aigc-ai.com/openapi/capcut-mate/v1";

export const ENDPOINTS = new Set([
  "create_draft",
  "save_draft",
  "add_videos",
  "add_audios",
  "add_images",
  "add_sticker",
  "add_keyframes",
  "add_captions",
  "add_effects",
  "add_masks",
  "add_text_style",
  "easy_create_material",
  "get_text_animations",
  "get_image_animations",
  "get_draft",
  "get_audio_duration",
  "timelines",
  "audio_timelines",
  "audio_infos",
  "imgs_infos",
  "caption_infos",
  "effect_infos",
  "keyframes_infos",
  "video_infos",
  "search_sticker",
  "get_url",
  "str_list_to_objs",
  "str_to_list",
  "objs_to_str_list",
]);

function requirePayload(payload) {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    throw new Error("请求数据必须是JSON对象");
  }
  return payload;
}

export function createRequestConfig(endpoint, payload = {}) {
  if (!ENDPOINTS.has(endpoint)) {
    throw new Error(`不允许调用的接口：${endpoint}`);
  }
  const data = requirePayload(payload);
  const headers = {
    accept: "application/json",
    "content-type": "application/json",
  };

  if (endpoint === "get_draft") {
    const draftId = data.draft_id;
    if (typeof draftId !== "string" || draftId.length === 0) {
      throw new Error("get_draft需要draft_id");
    }
    const query = new URLSearchParams({ draft_id: draftId });
    return {
      url: `${OFFICIAL_BASE_URL}/get_draft?${query.toString()}`,
      init: { method: "GET", headers },
    };
  }

  return {
    url: `${OFFICIAL_BASE_URL}/${endpoint}`,
    init: {
      method: "POST",
      headers,
      body: JSON.stringify(data),
    },
  };
}

export async function callApi(endpoint, payload, fetchImpl = fetch) {
  const request = createRequestConfig(endpoint, payload);
  const response = await fetchImpl(request.url, {
    ...request.init,
    signal: AbortSignal.timeout(30_000),
  });
  const text = await response.text();
  let result;
  try {
    result = JSON.parse(text);
  } catch {
    throw new Error(`接口返回的不是JSON（HTTP ${response.status}）`);
  }
  if (!response.ok) {
    const detail =
      result?.detail ?? result?.message ?? result?.msg ?? `HTTP ${response.status}`;
    throw new Error(`接口调用失败：${detail}`);
  }
  return result;
}

function usage() {
  return [
    "剪映小助手通用接口调用器",
    "",
    "用法：",
    "  node scripts/call-api.mjs --endpoint <接口名> --data '<JSON>'",
    "  node scripts/call-api.mjs --endpoint <接口名> --data-file <JSON文件>",
    "",
    "示例：",
    "  node scripts/call-api.mjs --endpoint create_draft --data '{\"width\":1080,\"height\":1920}'",
  ].join("\n");
}

function parseArgs(args) {
  const options = {};
  for (let index = 0; index < args.length; index += 1) {
    const argument = args[index];
    if (argument === "--help" || argument === "-h") {
      options.help = true;
      continue;
    }
    if (argument === "--endpoint" || argument === "--data" || argument === "--data-file") {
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

async function main() {
  const options = parseArgs(process.argv.slice(2));
  if (options.help) {
    process.stdout.write(`${usage()}\n`);
    return;
  }
  if (!options.endpoint) throw new Error("必须提供--endpoint");
  if (options.data && options["data-file"]) {
    throw new Error("--data和--data-file不能同时使用");
  }
  const raw = options["data-file"]
    ? await readFile(options["data-file"], "utf8")
    : (options.data ?? "{}");
  let payload;
  try {
    payload = JSON.parse(raw);
  } catch {
    throw new Error("请求数据不是有效JSON");
  }
  const result = await callApi(options.endpoint, payload);
  process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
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
