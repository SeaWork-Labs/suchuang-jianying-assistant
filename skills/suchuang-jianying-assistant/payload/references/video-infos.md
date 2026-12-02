# video_infos（生成视频数据）

`POST /video_infos`：把视频 URL 和时间线转换为 `add_videos` 所需的 JSON 字符串。

```json
{
  "video_urls":["https://example.com/video.mp4"],
  "timelines":[{"start":0,"end":5000000}],
  "height":1920,
  "width":1080,
  "mask":null,
  "transition":null,
  "transition_duration":null,
  "volume":1
}
```

`mask` 可使用服务支持的剪映蒙版名称。`volume` 建议0–10。

响应重点：`infos`，传给 `add_videos.video_infos`。
