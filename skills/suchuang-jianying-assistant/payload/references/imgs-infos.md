# imgs_infos（生成图片数据）

`POST /imgs_infos`：把图片 URL 和时间线转换为 `add_images` 所需的 JSON 字符串。

```json
{
  "imgs":["https://example.com/1.jpg"],
  "timelines":[{"start":0,"end":3000000}],
  "height":1920,
  "width":1080,
  "in_animation":null,
  "transition":null
}
```

可选动画字段：`in_animation`、`loop_animation`、`out_animation` 及各自 `*_duration`；转场使用 `transition`、`transition_duration`。

响应重点：`infos`，将其原样传给 `add_images.image_infos`。多张原图尺寸差异很大时，优先预处理为统一画布比例。
