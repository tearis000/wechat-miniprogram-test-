# 微信小程序项目

这是一个基础的微信小程序项目，包含了完整的页面结构、样式和交互逻辑。

## 项目结构

```
├── pages/                  # 页面目录
│   ├── index/            # 首页
│   │   ├── index.wxml    # 页面结构
│   │   ├── index.wxss    # 页面样式
│   │   ├── index.js      # 页面逻辑
│   │   └── index.json    # 页面配置
│   ├── profile/          # 个人中心
│   │   ├── profile.wxml
│   │   ├── profile.wxss
│   │   ├── profile.js
│   │   └── profile.json
│   └── about/            # 关于
│       ├── about.wxml
│       ├── about.wxss
│       ├── about.js
│       └── about.json
├── images/                # 图片资源目录
├── app.js                 # 小程序入口文件
├── app.json              # 小程序配置文件
├── app.wxss              # 小程序全局样式
├── sitemap.json          # 站点地图配置
└── project.config.json   # 项目配置文件
```

## 功能特点

- ✅ 完整的页面导航系统
- ✅ TabBar 底部导航栏
- ✅ 用户信息获取和展示
- ✅ 响应式布局设计
- ✅ 页面间数据传递

## 快速开始

### 1. 安装开发工具

下载并安装[微信开发者工具](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html)

### 2. 注册小程序

访问[微信公众平台](https://mp.weixin.qq.com/)注册小程序，获取 AppID

### 3. 导入项目

1. 打开微信开发者工具
2. 选择"导入项目"
3. 填入 AppID
4. 选择项目目录
5. 点击"导入"即可

### 4. 配置 AppID

在 `project.config.json` 文件中，将 `appid` 字段替换为您的小程序 AppID：

```json
{
  "appid": "your_actual_appid_here"
}
```

## 页面说明

### 首页 (pages/index)
- 展示用户头像和昵称
- 提供快捷功能入口
- 导航到其他页面

### 个人中心 (pages/profile)
- 展示用户信息
- 提供常用功能菜单
- 订单、地址、收藏等入口

### 关于 (pages/about)
- 应用介绍
- 功能特点说明
- 技术栈信息

## 开发指南

### WXML 页面结构

WXML 是微信小程序的标记语言，类似于 HTML。主要特点：
- 使用 `view`、`text` 等组件
- 支持 `wx:if`、`wx:for` 等指令
- 使用 `{{ }}` 绑定数据

### WXSS 页面样式

WXSS 是微信小程序的样式语言，类似于 CSS。主要特点：
- 支持 `rpx` 响应式单位
- 支持 CSS 大部分特性
- 支持组件样式隔离

### JavaScript 逻辑

使用 JavaScript 编写页面逻辑：
- `Page()` 注册页面
- `App()` 注册小程序
- 生命周期函数：`onLoad`、`onReady`、`onShow` 等

## 注意事项

1. 图片资源需要放在 `images/` 目录下
2. 如果没有图片，可以暂时使用占位图片或网络图片
3. AppID 需要替换为实际的值才能预览和发布
4. 某些功能需要配置相应的服务器域名白名单

## 扩展建议

- 集成云开发能力
- 添加更多页面和功能
- 接入微信支付
- 使用组件化开发
- 添加数据统计

## 许可证

MIT License
