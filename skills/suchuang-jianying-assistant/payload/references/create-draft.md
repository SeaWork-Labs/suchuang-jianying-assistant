# create_draft（创建草稿）

`POST /create_draft`：创建空白剪映草稿。

请求：

```json
{"width":1080,"height":1920}
```

- `width`、`height`：正整数，默认1920×1080。
- 9:16竖屏使用1080×1920。

响应重点：`draft_url`、`tip_url`。保存 `draft_url` 并传给后续编辑接口。
