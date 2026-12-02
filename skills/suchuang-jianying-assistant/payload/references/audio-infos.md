# audio_infos（生成音频数据）

`POST /audio_infos`：把音频 URL 和时间线转换为 `add_audios` 所需的 JSON 字符串。

```json
{
  "mp3_urls":["https://example.com/bgm.mp3"],
  "timelines":[{"start":0,"end":9000000}],
  "audio_effect":null,
  "volume":0.6
}
```

`mp3_urls` 与 `timelines` 应对应。响应重点：`infos`，将其原样传给 `add_audios.audio_infos`。
