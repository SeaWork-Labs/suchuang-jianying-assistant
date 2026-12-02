# API 通用约定

## 请求

- 基础地址：`https://aigc-ai.com/openapi/capcut-mate/v1`
- 除 `get_draft` 使用 GET 外，其余公开接口均使用 POST JSON。
- 免费版不需要登录或 API Key。
- 使用 `scripts/call-api.mjs` 时只能调用内置29项白名单接口。

## 响应

线上服务可能在业务数据外增加统一包装。至少检查：

- `code`：`0` 通常表示成功；
- `message` 或 `msg`：业务提示；
- 接口自身字段，例如 `draft_url`、`infos`、`effects`、`data`。

不要只依据 HTTP 200 判断成功。

## 时间和坐标

- 时间统一使用微秒：1秒为 `1000000`。
- `start` 为开始时间，`end` 为结束时间，必须满足 `0 <= start < end`。
- 位置通常以画布中心为原点；不确定时使用 `transform_x: 0`、`transform_y: 0`。
- 9:16 竖屏使用 `width: 1080`、`height: 1920`。

## JSON 字符串字段

以下字段要求值本身是序列化后的 JSON 字符串：

- `image_infos`
- `video_infos`
- `audio_infos`
- `captions`
- `effect_infos`
- `keyframes`

示例：

```json
{
  "draft_url": "https://aigc-ai.com/...",
  "image_infos": "[{\"image_url\":\"https://example.com/1.jpg\",\"start\":0,\"end\":3000000}]"
}
```

## 草稿串联

`create_draft` 返回 `draft_url`。后续所有编辑接口继续使用该值，并优先采用最近一次响应中的 `draft_url`。完成后调用 `save_draft`。

草稿依赖服务端当前可用状态。若旧草稿无法继续编辑，创建新草稿并重新执行确定性的素材步骤。
