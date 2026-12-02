# objs_to_str_list（对象列表转字符串列表）

`POST /objs_to_str_list`：把含 `output` 字段的对象列表转换为字符串列表。

```json
{
  "outputs":[
    {"output":"https://example.com/1.jpg"},
    {"output":"https://example.com/2.jpg"}
  ]
}
```

响应重点：`infos`，格式类似 `["...","..."]`。
