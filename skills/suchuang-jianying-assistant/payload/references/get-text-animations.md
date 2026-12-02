# get_text_animations（查询文字动画）

`POST /get_text_animations`：查询文字入场、出场或循环动画。

```json
{"mode":2,"type":"in"}
```

- `type`：`in`、`out` 或 `loop`。
- `mode`：`0` 全部、`1` VIP、`2` 免费。免费 Skill 默认使用 `2`。

响应重点：`effects`。按 `name` 选择动画，并使用对应资源信息。
