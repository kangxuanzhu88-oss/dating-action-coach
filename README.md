# 恋爱行动教练

一个面向男生版“男生追女生”的开源 Web App 原型。它把恋爱经验整理成可执行流程：认识、破冰、了解、升温、邀约、约会后复盘。

## 功能

- 阶段教练：根据认识场景、当前阶段和关键词生成下一步建议。
- 聊天复盘：粘贴聊天记录后，分析提问密度、投入平衡和下一句回复。
- 经验宝典：按搭讪、破冰、聊天、邀约、拒绝等主题整理行动原则。
- 90 天计划：把“扩大认识机会”拆成形象、社交、聊天质量和邀约筛选四个阶段。
- 本地看板：记录认识对象、当前阶段和下次话题，数据只保存在浏览器本地。

## 使用

直接打开 `index.html` 即可使用。也可以启动本地预览：

```bash
npm start
```

## 产品边界

这个项目不做 PUA、操控、骚扰或“保证追到”的承诺。它鼓励：

- 尊重同意和边界。
- 在明确拒绝后停止推进。
- 把大量认识人理解为社交练习和筛选，而不是把人当作指标。
- 用真实生活、倾听和稳定情绪建立吸引。

## 资料来源

本原型参考并综合了公开关系教育和沟通建议，包括：

- The Gottman Institute：[开放式问题与关系沟通](https://www.gottman.com/blog/better-conversations-partner-just-anyone-else/)、[bids for connection](https://www.gottman.com/blog/know-your-bids/)。
- Love Is Respect：[边界与期待](https://www.loveisrespect.org/resources/boundaries-expectations/)、[尊重对方边界](https://www.loveisrespect.org/resources/respecting-your-partners-boundaries/)、[同意如何运作](https://www.loveisrespect.org/resources/how-consent-works/)。
- One Love Foundation：[健康关系的信号](https://www.joinonelove.org/signs-healthy-relationship/)。
- Pew Research Center：[2023 年线上约会体验调查](https://www.pewresearch.org/internet/2023/02/02/the-experiences-of-u-s-online-daters/)、[2020 年线上约会利弊调查](https://www.pewresearch.org/internet/2020/02/06/users-of-online-dating-platforms-experience-both-positive-and-negative-aspects-of-courtship-on-the-web/)。
- 常见中文恋爱沟通经验中的破冰、邀约、复盘框架，并做了反骚扰和尊重边界改写。

## 开源建议

建议仓库结构：

```text
dating-action-coach/
  index.html
  styles.css
  app.js
  scripts/serve.mjs
  package.json
  README.md
  LICENSE
```

后续可以扩展：

- 接入可选 AI API，让用户自带 key 生成更细的回复。
- 加入多语言版本。
- 加入导入聊天截图 OCR。
- 加入“女生视角检查器”，提示哪些表达可能让对方有压力。
