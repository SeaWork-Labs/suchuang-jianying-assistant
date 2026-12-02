# add_audios（添加音频）

`POST /add_audios`：批量添加音频到新音频轨道。

```json
{
  "draft_url":"<draft_url>",
  "audio_infos":"[{\"audio_url\":\"https://example.com/bgm.mp3\",\"start\":0,\"end\":9000000,\"volume\":0.6}]"
}
```

`audio_infos` 是 JSON 字符串，优先由 `audio_infos` 辅助接口生成。

响应重点：`draft_url`、`track_id`、`audio_ids`。
