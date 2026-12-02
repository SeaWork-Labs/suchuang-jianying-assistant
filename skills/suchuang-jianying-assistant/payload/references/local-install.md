# 下载并安装到剪映草稿箱

只在用户明确要求本地安装时执行。

## 准备

1. 建议先关闭剪映。
2. 确认 `draft_url` 为：

   `https://aigc-ai.com/openapi/capcut-mate/v1/get_draft?draft_id=...`

3. 优先让用户从剪映设置中确认草稿位置。Windows 常见默认目录：

   `%LOCALAPPDATA%\JianyingPro\User Data\Projects\com.lveditor.draft`

## 安装

自动发现默认目录：

```bash
node scripts/install-draft.mjs --draft-url "<draft_url>"
```

显式指定目录：

```bash
node scripts/install-draft.mjs --draft-url "<draft_url>" --draft-root "D:\JianyingDrafts\com.lveditor.draft"
```

也可以设置：

```powershell
$env:JIANYING_DRAFT_ROOT = "D:\JianyingDrafts\com.lveditor.draft"
```

安装器会：

- 验证 HTTPS 和 `aigc-ai.com` 域名；
- 拒绝外部跳转、路径穿越和重复文件；
- 限制文件数、单文件大小及总下载量；
- 要求 `draft_content.json` 和 `draft_meta_info.json`；
- 修复素材绝对路径和草稿元数据；
- 先复制到临时目录，再原子安装；
- 拒绝覆盖同名草稿。

若提示同名草稿已存在，不要删除或覆盖用户原草稿。让服务创建新草稿，或由用户自行处理旧草稿后再安装。
