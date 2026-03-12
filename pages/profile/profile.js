// pages/profile/profile.js
const app = getApp()

Page({
  data: {
    userInfo: {}
  },

  onLoad: function () {
    if (app.globalData.userInfo) {
      this.setData({
        userInfo: app.globalData.userInfo
      })
    }
  },

  onMenuTap: function(e) {
    const action = e.currentTarget.dataset.action
    wx.showToast({
      title: `点击了${action}`,
      icon: 'none'
    })
  }
})
