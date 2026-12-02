# save_draft（保存草稿）

`POST /save_draft`：保存当前草稿并返回可下载地址。

```json
{"draft_url":"<前序接口返回的draft_url>"}
```

响应重点：`draft_url`。把最终值交给安装器或继续编辑。
