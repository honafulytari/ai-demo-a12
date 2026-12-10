# 咣当 AI 影像 · 商业站 Demo

静态站点，Hash 路由，可直接用任意静态服务器打开。

## 本地运行

```bash
cd site
python3 -m http.server 8765
# 浏览器打开 http://127.0.0.1:8765/
```

或双击用本地静态服务打开 `index.html`（需 http 而非 file，以便加载 `data/content.json`）。

## 演示体验码

统一体验码：`GD2026`  
修改位置：`js/config.js` → `EXPERIENCE_CODE`

## 主要路由

- `#/` 首页无限视频流 + 开场叠加层
- `#/hall` AI互动影像馆
- `#/bespoke` AI定制影像馆
- `#/category/{brand|event|team|campus|person|family|enterprise|city}` 八个案例
- `#/works` 全屏竖向无限案例视频流 / `#/works?view=library` 互动 Demo 库 / `#/works?view=published` 样片
- `#/experience-gate` 体验码门禁
- `#/experience-center?mode=template|custom` 通用体验中心（需解锁）
- `#/experience/{category}/{themeId}` 九主题配置（需解锁）
- `#/cooperate` 联系我们 / 需求单
- `#/mine` 我的（收藏/体验/需求）
- `#/products` 原首页双产品入口留存页
