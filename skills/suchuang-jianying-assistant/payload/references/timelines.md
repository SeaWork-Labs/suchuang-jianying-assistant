# timelines（创建时间线）

`POST /timelines`：把总时长拆分为多段时间线。

```json
{"duration":9000000,"num":3,"start":0,"type":0}
```

- `duration`、`start`：微秒。
- `num`：片段数。
- `type`：`0` 平均拆分，`1` 随机拆分。

响应重点：`timelines`、`all_timelines`。需要稳定可复现时使用 `type: 0`。
