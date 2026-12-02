# get_draft（获取草稿文件）

`GET /get_draft?draft_id=<draft_id>`：取得草稿全部文件 URL。

`draft_id` 为20–32位安全标识，可从 `draft_url` 查询参数中取得。

响应重点：`files`，其内容是文件 URL 列表而不是 ZIP。下载和本地路径修复应交给 `scripts/install-draft.mjs`，不要自行拼接落盘路径。
