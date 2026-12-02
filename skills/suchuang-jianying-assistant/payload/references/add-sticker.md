# add_sticker（添加贴纸）

`POST /add_sticker`：把已选贴纸添加到指定时间段。

```json
{
  "draft_url":"<draft_url>",
  "sticker_id":"<search_sticker返回的ID>",
  "start":2000000,
  "end":5000000,
  "scale":1,
  "transform_x":0,
  "transform_y":0
}
```

先调用 `search_sticker` 并验证标题确实匹配用户需求。`start`、`end` 使用微秒。

响应重点：`draft_url`、`sticker_id`、`track_id`、`segment_id`、`duration`。
