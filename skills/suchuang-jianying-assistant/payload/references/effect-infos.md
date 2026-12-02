# effect_infos（生成特效数据）

`POST /effect_infos`：把特效名称和时间线转换为 `add_effects` 所需的 JSON 字符串。

```json
{
  "effects":["<剪映特效名称>"],
  "timelines":[{"start":0,"end":3000000}]
}
```

`effects` 与 `timelines` 应对应。响应重点：`infos`，传给 `add_effects.effect_infos`。
