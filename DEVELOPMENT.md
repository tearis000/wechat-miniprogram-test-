# 微信小程序开发指南

## 开发环境准备

### 1. 下载微信开发者工具

访问 [微信开发者工具下载页面](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html) 下载对应操作系统的版本。

### 2. 注册小程序账号

1. 访问 [微信公众平台](https://mp.weixin.qq.com/)
2. 点击"立即注册"
3. 选择"小程序"
4. 按照指引填写信息并提交审核
5. 审核通过后，登录获取 AppID

### 3. 配置开发工具

1. 打开微信开发者工具
2. 使用微信扫码登录
3. 点击"+"号新建项目
4. 填入项目信息：
   - 项目名称：您的项目名称
   - 目录：选择当前项目目录
   - AppID：填入您的小程序 AppID（或选择测试号）
   - 开发模式：小程序
   - 后端服务：不使用云服务（如需要可选择微信云开发）

## 项目配置说明

### app.json - 全局配置

```json
{
  "pages": [
    "pages/index/index",
    "pages/profile/profile",
    "pages/about/about"
  ],
  "window": {
    "backgroundTextStyle": "light",
    "navigationBarBackgroundColor": "#1AAD19",
    "navigationBarTitleText": "微信小程序",
    "navigationBarTextStyle": "white"
  },
  "tabBar": {
    "color": "#7A7E83",
    "selectedColor": "#1AAD19",
    "borderStyle": "black",
    "backgroundColor": "#ffffff",
    "list": [
      {
        "pagePath": "pages/index/index",
        "text": "首页"
      },
      {
        "pagePath": "pages/profile/profile",
        "text": "我的"
      },
      {
        "pagePath": "pages/about/about",
        "text": "关于"
      }
    ]
  }
}
```

### project.config.json - 项目配置

主要配置项说明：
- `appid`: 小程序 AppID
- `projectname`: 项目名称
- `description`: 项目描述
- `compileType`: 编译类型（miniprogram/plugin）
- `libVersion`: 基础库版本

## 开发规范

### 文件命名

- 页面文件：小写字母，如 `index.wxml`
- 组件文件：使用 kebab-case，如 `my-component.wxml`
- 工具函数文件：驼峰命名，如 `utils.js`

### 代码风格

- 使用 2 空格缩进
- 使用单引号
- 每个文件末尾保留一个空行
- 函数和类之间保留一个空行

### 注释规范

```javascript
// 单行注释
/**
 * 多行注释
 * @param {string} param1 参数说明
 * @returns {boolean} 返回值说明
 */
```

## 常用 API

### 界面交互

```javascript
// 显示提示
wx.showToast({
  title: '操作成功',
  icon: 'success',
  duration: 2000
})

// 显示确认对话框
wx.showModal({
  title: '提示',
  content: '确定要删除吗？',
  success: (res) => {
    if (res.confirm) {
      console.log('用户点击确定')
    }
  }
})
```

### 网络请求

```javascript
wx.request({
  url: 'https://api.example.com/data',
  method: 'GET',
  data: {
    id: 1
  },
  success: (res) => {
    console.log(res.data)
  },
  fail: (err) => {
    console.error(err)
  }
})
```

### 本地存储

```javascript
// 保存数据
wx.setStorageSync('key', 'value')

// 读取数据
const value = wx.getStorageSync('key')

// 删除数据
wx.removeStorageSync('key')

// 清空所有数据
wx.clearStorageSync()
```

### 页面导航

```javascript
// 保留当前页面，跳转到应用内的某个页面
wx.navigateTo({
  url: '/pages/detail/detail?id=1'
})

// 关闭当前页面，跳转到应用内的某个页面
wx.redirectTo({
  url: '/pages/index/index'
})

// 跳转到 tabBar 页面，并关闭其他所有非 tabBar 页面
wx.switchTab({
  url: '/pages/index/index'
})

// 关闭所有页面，打开到应用内的某个页面
wx.reLaunch({
  url: '/pages/index/index'
})

// 返回上一页面或多级页面
wx.navigateBack({
  delta: 1
})
```

## 调试技巧

### 1. 使用控制台

打开调试器面板，查看：
- Console: 输出日志和错误信息
- Network: 查看网络请求
- Storage: 查看本地存储数据
- AppData: 查看当前页面数据

### 2. 使用 console.log

```javascript
console.log('普通日志')
console.warn('警告信息')
console.error('错误信息')
console.table(data) // 以表格形式显示对象
```

### 3. 断点调试

在代码行号左侧点击设置断点，程序执行到断点时会暂停。

### 4. 清除缓存

点击工具栏上的"清除缓存"按钮，可以清除：
- 文件缓存
- 数据缓存
- 授权信息

## 发布流程

### 1. 上传代码

1. 点击工具栏"上传"按钮
2. 填写版本号和项目备注
3. 点击"确定"上传

### 2. 提交审核

1. 登录 [微信公众平台](https://mp.weixin.qq.com/)
2. 进入"开发" -> "开发版本"
3. 选择要发布的版本，点击"提交审核"
4. 填写审核信息，提交

### 3. 发布

审核通过后，在"审核版本"中点击"发布"即可。

## 常见问题

### Q1: 如何获取用户信息？

使用 `<button open-type="getUserInfo">` 组件获取用户信息。

### Q2: 如何配置服务器域名？

登录微信公众平台，进入"开发" -> "开发设置" -> "服务器域名"，配置：
- request 合法域名
- socket 合法域名
- uploadFile 合法域名
- downloadFile 合法域名

### Q3: 如何进行版本控制？

建议使用 Git 进行版本控制，忽略以下文件：
- `.DS_Store`
- `node_modules/`
- `miniprogram_npm/`

## 参考资源

- [微信小程序官方文档](https://developers.weixin.qq.com/miniprogram/dev/framework/)
- [微信小程序组件文档](https://developers.weixin.qq.com/miniprogram/dev/component/)
- [微信小程序 API 文档](https://developers.weixin.qq.com/miniprogram/dev/api/)
- [微信小程序设计指南](https://developers.weixin.qq.com/miniprogram/design/)
