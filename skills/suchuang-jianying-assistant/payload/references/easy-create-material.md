# easy_create_material（快速组合素材）

`POST /easy_create_material`：快速组合音频，以及可选的一张图片或一个视频和一段文字。

```json
{
  "draft_url":"<draft_url>",
  "audio_url":"https://example.com/audio.mp3",
  "text":"示例文字",
  "img_url":"https://example.com/image.jpg",
  "text_color":"#ffffff",
  "font_size":15,
  "text_transform_y":0
}
```

`draft_url` 和非空 `audio_url` 必填；`img_url`、`video_url`、`text` 可选。需要复杂时间线或多素材时不要使用此接口。

响应只提供 `draft_url`，不会分别报告音频、图片、视频或文字是否写入。需要严格确认每类素材时，优先调用独立的 `add_*` 接口；也可以保存并下载草稿后检查轨道和本地素材文件。
