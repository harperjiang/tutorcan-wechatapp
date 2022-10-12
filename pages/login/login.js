// pages/login.js
const webreq = require('../../utils/webreq.js')
const config = require('../../utils/config.js')
const i18n = require('../../utils/I18nUtil.js')
Page({
  /**
   * Page initial data
   */
  data: {},

  /**
   * Lifecycle function--Called when page load
   */
  onLoad: function (options) {
    let resbundle = i18n.getResBundle('login');
    wx.setNavigationBarTitle({
      title: config.name() + ' - ' + resbundle.title,
    });
    this.setData({
      "logo": config.logo(),
      "resbundle": resbundle
    });
  },

  updateUsername: function (e) {
    this.data.username = e.detail.value
  },

  updatePassword: function (e) {
    this.data.password = e.detail.value
  },

  inputFocus: function (e) {
    if (e.target.id == 'username') {
      this.setData({
        'userid_focus': true
      });
    } else if (e.target.id == 'password') {
      this.setData({
        'passwd_focus': true
      });
    }
  },
  inputBlur: function (e) {
    if (e.target.id == 'username') {
      this.setData({
        'userid_focus': false
      });
    } else if (e.target.id == 'password') {
      this.setData({
        'passwd_focus': false
      });
    }
  },

  login: function (e) {
    webreq.login((_nth) => {
      wx.switchTab({
        url: '/pages/dashboard/dashboard'
      })
    }, {
      username: this.data.username,
      password: this.data.password
    })
  },
  /**
   * Lifecycle function--Called when page is initially rendered
   */
  onReady: function () {},

  /**
   * Lifecycle function--Called when page show
   */
  onShow: function () {},

  /**
   * Lifecycle function--Called when page hide
   */
  onHide: function () {},

  /**
   * Lifecycle function--Called when page unload
   */
  onUnload: function () {},

  /**
   * Page event handler function--Called when user drop down
   */
  onPullDownRefresh: function () {

  },

  /**
   * Called when page reach bottom
   */
  onReachBottom: function () {

  },

  /**
   * Called when user click on the top right corner to share
   */
  onShareAppMessage: function () {

  }
})