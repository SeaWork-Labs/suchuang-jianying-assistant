# add_videos（添加视频）

`POST /add_videos`：批量添加视频到新视频轨道。

```json
{
  "draft_url":"<draft_url>",
  "video_infos":"[{\"video_url\":\"https://example.com/a.mp4\",\"start\":0,\"end\":5000000}]",
  "alpha":1,
  "scale_x":1,
  "scale_y":1,
  "transform_x":0,
  "transform_y":0
}
```

`video_infos` 是 JSON 字符串，优先由 `video_infos` 辅助接口生成。

服务端会把公网视频下载进草稿素材目录；最终草稿通常保存本地素材路径，而不是原始 URL。

响应重点：`draft_url`、`track_id`、`video_ids`、`segment_ids`。
