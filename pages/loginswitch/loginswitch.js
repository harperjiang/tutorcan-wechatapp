// pages/loginswitch/loginswitch.js
const webreq = require('../../utils/webreq.js')
const i18n = require('../../utils/I18nUtil.js')

Page({

  /**
   * Page initial data
   */
  data: {

  },

  /**
   * Lifecycle function--Called when page load
   */
  onLoad(options) {
    this.setData({
      "loginChoices": JSON.parse(wx.getStorageSync('loginChoices')),
      "resbundle":i18n.getResBundle("loginswitch")
      })
  },

  onUserClick:function(event) {
    // Use the chosen user to login
    var userId = event.currentTarget.dataset.userid;
    webreq.login((_nth) => {
      
      wx.switchTab({
        url: '/pages/dashboard/dashboard'
      })
    }, {
      userid: userId
    })
  },

  /**
   * Lifecycle function--Called when page is initially rendered
   */
  onReady() {

  },

  /**
   * Lifecycle function--Called when page show
   */
  onShow() {

  },

  /**
   * Lifecycle function--Called when page hide
   */
  onHide() {

  },

  /**
   * Lifecycle function--Called when page unload
   */
  onUnload() {

  },

  /**
   * Page event handler function--Called when user drop down
   */
  onPullDownRefresh() {

  },

  /**
   * Called when page reach bottom
   */
  onReachBottom() {

  },

  /**
   * Called when user click on the top right corner to share
   */
  onShareAppMessage() {

  }
})