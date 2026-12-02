# add_masks（添加蒙版）

`POST /add_masks`：给一个或多个已有片段添加蒙版。

```json
{
  "draft_url":"<draft_url>",
  "segment_ids":["<segment_id>"],
  "name":"矩形",
  "X":0,
  "Y":0,
  "width":512,
  "height":512,
  "feather":0,
  "rotation":0,
  "invert":false,
  "roundCorner":0
}
```

先从 `add_images` 或 `add_videos` 响应取得 `segment_ids`。已确认支持的蒙版名称：`线性`、`镜面`、`圆形`、`矩形`、`爱心`、`星形`。

响应重点：`draft_url`、`masks_added`、`affected_segments`、`mask_ids`。
