# 案例：三张图片、三段字幕和一首 BGM

目标：创建1080×1920、9秒、可继续编辑的竖屏剪映草稿。以下 URL 和文字替换为用户素材。

## 1. 创建草稿

`create_draft`

```json
{"width":1080,"height":1920}
```

保存返回的 `draft_url`。

## 2. 创建三段时间线

`timelines`

```json
{"duration":9000000,"num":3,"start":0,"type":0}
```

预期得到三段连续时间线：0–3秒、3–6秒、6–9秒。

## 3. 生成并添加图片

`imgs_infos`

```json
{
  "imgs":["https://example.com/1.jpg","https://example.com/2.jpg","https://example.com/3.jpg"],
  "timelines":[
    {"start":0,"end":3000000},
    {"start":3000000,"end":6000000},
    {"start":6000000,"end":9000000}
  ],
  "height":1920,
  "width":1080
}
```

把响应 `infos` 原样传给 `add_images.image_infos`：

```json
{
  "draft_url":"<draft_url>",
  "image_infos":"<imgs_infos返回的infos>",
  "alpha":1,
  "scale_x":1,
  "scale_y":1,
  "transform_x":0,
  "transform_y":0
}
```

## 4. 生成并添加字幕

`caption_infos`

```json
{
  "texts":["第一段字幕","第二段字幕","第三段字幕"],
  "timelines":[
    {"start":0,"end":3000000},
    {"start":3000000,"end":6000000},
    {"start":6000000,"end":9000000}
  ],
  "font_size":18
}
```

把响应 `infos` 传给 `add_captions.captions`，并设置文字样式：

```json
{
  "draft_url":"<draft_url>",
  "captions":"<caption_infos返回的infos>",
  "text_color":"#ffffff",
  "border_color":"#000000",
  "font_size":18,
  "transform_y":-700,
  "bold":true
}
```

## 5. 生成并添加 BGM

先用 `get_audio_duration` 检查音频时长。音频不少于9秒时：

`audio_infos`

```json
{
  "mp3_urls":["https://example.com/bgm.mp3"],
  "timelines":[{"start":0,"end":9000000}],
  "volume":0.6
}
```

把响应 `infos` 传给 `add_audios.audio_infos`：

```json
{
  "draft_url":"<draft_url>",
  "audio_infos":"<audio_infos返回的infos>"
}
```

## 6. 保存与安装

调用 `save_draft`：

```json
{"draft_url":"<draft_url>"}
```

用户要求安装时，使用最终 `draft_url` 运行 `scripts/install-draft.mjs`。完成后报告安装目录，并提醒用户重新打开或刷新剪映草稿箱。
