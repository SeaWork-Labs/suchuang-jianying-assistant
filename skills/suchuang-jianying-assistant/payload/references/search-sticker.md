# search_sticker（搜索贴纸）

`POST /search_sticker`：按关键词搜索剪映贴纸。

```json
{"keyword":"点赞"}
```

响应重点：`data`，每项包含 `sticker_id`、`title` 和预览信息。

必须再次核对 `title`：

1. 优先精确匹配；
2. 再接受标题包含关键词；
3. 没有匹配时报告未找到，不要随意选第一项。

当前服务在无匹配时可能返回随机候选，因此“结果非空”不能作为匹配成功的依据。选中后把 `sticker_id` 传给 `add_sticker`。
