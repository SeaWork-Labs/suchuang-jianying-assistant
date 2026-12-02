# add_effects（添加特效）

`POST /add_effects`：批量添加特效。

```json
{
  "draft_url":"<draft_url>",
  "effect_infos":"[{\"effect_title\":\"<特效名称>\",\"start\":0,\"end\":3000000}]"
}
```

`effect_infos` 是 JSON 字符串，优先由 `effect_infos` 辅助接口生成。

响应重点：`draft_url`、`track_id`、`effect_ids`、`segment_ids`。
