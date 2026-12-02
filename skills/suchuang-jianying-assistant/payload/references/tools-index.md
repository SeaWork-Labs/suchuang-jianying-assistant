# 接口索引

统一前缀：`https://aigc-ai.com/openapi/capcut-mate/v1`

接口英文名用于准确调用，中文需求说明用于快速理解功能。执行任务时只读取实际需要的参考文件。

## 草稿与编辑

| 需求 | 接口 | 参考 |
|---|---|---|
| 创建草稿 | `create_draft` | [create-draft.md](create-draft.md) |
| 保存草稿 | `save_draft` | [save-draft.md](save-draft.md) |
| 获取草稿文件清单 | `get_draft` | [get-draft.md](get-draft.md) |
| 添加视频 | `add_videos` | [add-videos.md](add-videos.md) |
| 添加音频 | `add_audios` | [add-audios.md](add-audios.md) |
| 添加图片 | `add_images` | [add-images.md](add-images.md) |
| 添加字幕 | `add_captions` | [add-captions.md](add-captions.md) |
| 添加贴纸 | `add_sticker` | [add-sticker.md](add-sticker.md) |
| 添加特效 | `add_effects` | [add-effects.md](add-effects.md) |
| 添加蒙版 | `add_masks` | [add-masks.md](add-masks.md) |
| 添加关键帧 | `add_keyframes` | [add-keyframes.md](add-keyframes.md) |
| 快速组合素材 | `easy_create_material` | [easy-create-material.md](easy-create-material.md) |

## 数据生成与检索

| 需求 | 接口 | 参考 |
|---|---|---|
| 平均或随机拆分时间线 | `timelines` | [timelines.md](timelines.md) |
| 按音频生成时间线 | `audio_timelines` | [audio-timelines.md](audio-timelines.md) |
| 生成图片数据 | `imgs_infos` | [imgs-infos.md](imgs-infos.md) |
| 生成视频数据 | `video_infos` | [video-infos.md](video-infos.md) |
| 生成音频数据 | `audio_infos` | [audio-infos.md](audio-infos.md) |
| 生成字幕数据 | `caption_infos` | [caption-infos.md](caption-infos.md) |
| 生成特效数据 | `effect_infos` | [effect-infos.md](effect-infos.md) |
| 生成关键帧数据 | `keyframes_infos` | [keyframes-infos.md](keyframes-infos.md) |
| 创建富文本样式 | `add_text_style` | [add-text-style.md](add-text-style.md) |
| 查询文字动画 | `get_text_animations` | [get-text-animations.md](get-text-animations.md) |
| 查询图片动画 | `get_image_animations` | [get-image-animations.md](get-image-animations.md) |
| 搜索贴纸 | `search_sticker` | [search-sticker.md](search-sticker.md) |
| 获取音频时长 | `get_audio_duration` | [get-audio-duration.md](get-audio-duration.md) |

## 格式转换

| 需求 | 接口 | 参考 |
|---|---|---|
| 从文本提取 URL | `get_url` | [get-url.md](get-url.md) |
| 字符串转列表 | `str_to_list` | [str-to-list.md](str-to-list.md) |
| 字符串列表转对象列表 | `str_list_to_objs` | [str-list-to-objs.md](str-list-to-objs.md) |
| 对象列表转字符串列表 | `objs_to_str_list` | [objs-to-str-list.md](objs-to-str-list.md) |

详细约定见 [api-conventions.md](api-conventions.md)。免费版不包含 `gen_video` 和 `gen_video_status`。
