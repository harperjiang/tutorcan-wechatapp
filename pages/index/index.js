// pages/index/index.js
const config = require('../../utils/config.js');
const StringUtil = require('../../utils/StringUtil.js')

Page({

  /**
   * Page initial data
   */
  data: {

  },

  onLogin: function (event) {
    const system = event.currentTarget.dataset.system;
    config.setSystem(system);
    wx.navigateTo({
      url: '/pages/index2/index2',
    })
  },
  /**
   * Lifecycle function--Called when page load
   */
  onLoad: function (options) {
    const system = config.getSystem();
    if (!StringUtil.isEmpty(system)) {
      wx.navigateTo({
        url: '/pages/index2/index2',
      })
    }
  },

  /**
   * Lifecycle function--Called when page is initially rendered
   */
  onReady: function () {

  },

  /**
   * Lifecycle function--Called when page show
   */
  onShow: function () {

  },

  /**
   * Lifecycle function--Called when page hide
   */
  onHide: function () {

  },

  /**
   * Lifecycle function--Called when page unload
   */
  onUnload: function () {

  },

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