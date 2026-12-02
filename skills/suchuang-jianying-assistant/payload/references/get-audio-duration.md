# get_audio_duration（获取音频时长）

`POST /get_audio_duration`：读取公网音频时长。

```json
{"mp3_url":"https://example.com/bgm.mp3"}
```

支持常见音频格式。响应重点：`duration`，单位为微秒。使用前确认用户允许服务端访问该 URL。
