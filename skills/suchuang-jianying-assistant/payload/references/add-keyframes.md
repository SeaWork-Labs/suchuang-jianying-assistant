# add_keyframes（添加关键帧）

`POST /add_keyframes`：向已有片段添加关键帧。

```json
{
  "draft_url":"<draft_url>",
  "keyframes":"[{\"segment_id\":\"<segment_id>\",\"property\":\"KFTypeAlpha\",\"offset\":0,\"value\":0},{\"segment_id\":\"<segment_id>\",\"property\":\"KFTypeAlpha\",\"offset\":3000000,\"value\":1}]"
}
```

- `keyframes` 是 JSON 字符串。
- `offset` 是相对于片段起点的微秒值，不是0–1比例。3秒片段的结尾为 `3000000`。
- 常见属性：`KFTypePositionX`、`KFTypePositionY`、`KFTypeScaleX`、`KFTypeScaleY`、`KFTypeRotation`、`KFTypeAlpha`。

响应重点：`draft_url`、`keyframes_added`、`affected_segments`。
