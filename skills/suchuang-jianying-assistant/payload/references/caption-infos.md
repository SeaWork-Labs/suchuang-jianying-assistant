# caption_infos（生成字幕数据）

`POST /caption_infos`：把文字和时间线转换为 `add_captions` 所需的 JSON 字符串。

```json
{
  "texts":["第一段","第二段"],
  "timelines":[
    {"start":0,"end":3000000},
    {"start":3000000,"end":6000000}
  ],
  "font_size":18,
  "keywords":["重点"],
  "keyword_color":"#ff7100",
  "keyword_font_size":22
}
```

还可提供入场、循环、出场动画及转场字段。响应重点：`infos`，将其原样传给 `add_captions.captions`。
