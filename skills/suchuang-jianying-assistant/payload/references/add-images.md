# add_images（添加图片）

`POST /add_images`：批量添加图片到新图片轨道。

```json
{
  "draft_url":"<draft_url>",
  "image_infos":"[{\"image_url\":\"https://example.com/a.jpg\",\"start\":0,\"end\":3000000}]",
  "alpha":1,
  "scale_x":1,
  "scale_y":1,
  "transform_x":0,
  "transform_y":0
}
```

- `draft_url`、`image_infos` 必填。
- `image_infos` 必须是 JSON 字符串。优先由 `imgs_infos` 生成。
- 变换参数作用于本次批量添加的图片。

响应重点：`draft_url`、`track_id`、`image_ids`、`segment_ids`、`segment_infos`。
