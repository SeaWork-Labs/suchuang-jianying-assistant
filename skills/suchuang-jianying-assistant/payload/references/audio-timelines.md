# audio_timelines（按音频生成时间线）

`POST /audio_timelines`：按多条音频的真实时长依次生成时间线。

```json
{
  "links":[
    "https://example.com/1.mp3",
    "https://example.com/2.mp3"
  ]
}
```

响应重点：`timelines`、`all_timelines`。音频必须是服务端可访问的公网 URL。
