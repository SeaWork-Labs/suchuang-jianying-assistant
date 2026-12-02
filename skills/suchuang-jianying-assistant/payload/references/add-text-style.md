# add_text_style（创建文本样式）

`POST /add_text_style`：为一句文本生成含关键词样式的富文本 JSON 字符串。

```json
{
  "text":"今天学习剪映自动化",
  "keyword":"剪映|自动化",
  "font_size":12,
  "keyword_color":"#ff7100",
  "keyword_font_size":15
}
```

多个关键词用 `|` 分隔。响应重点：`text_style`。
