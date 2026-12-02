# keyframes_infos（生成关键帧数据）

`POST /keyframes_infos`：为已有片段批量生成关键帧 JSON 字符串。

```json
{
  "ctype":"KFTypeAlpha",
  "offsets":"0|100",
  "values":"0|1",
  "segment_infos":[
    {"id":"<segment_id>","start":0,"end":3000000}
  ],
  "height":1920,
  "width":1080
}
```

- `offsets` 与 `values` 用 `|` 分隔且数量一致。
- `segment_infos.start`、`end` 应使用片段内时间：固定传 `start: 0`，`end` 传片段自身时长。不要传片段在总时间线上的绝对起止时间。
- 位置类关键帧需要画布 `width` 或 `height`。
- 常用 `ctype`：`KFTypePositionX`、`KFTypePositionY`、`KFTypeRotation`、`UNIFORM_SCALE`、`KFTypeAlpha`。

响应重点：`keyframes_infos`，传给 `add_keyframes.keyframes`。
