# get_url（提取链接）

`POST /get_url`：从一段输出文本中提取链接或把多值结果整理为单值。

```json
{"output":"素材地址：https://example.com/image.jpg"}
```

响应重点：`output`。提取后仍需检查链接是否为用户允许访问的公网素材。
