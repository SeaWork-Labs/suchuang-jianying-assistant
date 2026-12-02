# str_list_to_objs（字符串列表转对象列表）

`POST /str_list_to_objs`：把字符串列表转换为含 `output` 字段的对象列表。

```json
{"infos":["https://example.com/1.jpg","https://example.com/2.jpg"]}
```

响应重点：`infos`，格式类似 `[{"output":"..."}]`。
