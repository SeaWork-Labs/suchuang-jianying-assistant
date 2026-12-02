# get_image_animations（查询图片动画）

`POST /get_image_animations`：查询图片入场、出场或循环动画。

```json
{"mode":2,"type":"in"}
```

- `type`：`in`、`out` 或 `loop`。
- `mode`：`0` 全部、`1` VIP、`2` 免费。免费 Skill 默认使用 `2`。

响应重点：`effects`，包含动画 `id`、`name`、`duration`、`icon_url` 等。
