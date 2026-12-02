# add_captions（添加字幕）

`POST /add_captions`：批量添加可编辑字幕。

必填：`draft_url`、`captions`。`captions` 是 JSON 字符串，优先由 `caption_infos` 生成。

常用样式参数：

```json
{
  "draft_url":"<draft_url>",
  "captions":"[{\"start\":0,\"end\":3000000,\"text\":\"你好\"}]",
  "text_color":"#ffffff",
  "border_color":"#000000",
  "alignment":1,
  "alpha":1,
  "font_size":18,
  "scale_x":1,
  "scale_y":1,
  "transform_x":0,
  "transform_y":-700,
  "bold":true,
  "italic":false,
  "underline":false,
  "has_shadow":false
}
```

`shadow_info` 可包含 `shadow_alpha`、`shadow_color`、`shadow_diffuse`、`shadow_distance`、`shadow_angle`。

响应重点：`draft_url`、`track_id`、`text_ids`、`segment_ids`、`segment_infos`。
