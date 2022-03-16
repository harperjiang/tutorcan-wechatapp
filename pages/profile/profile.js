// pages/profile/profile.js

const webreq = require("../../utils/webreq.js")

Page({

    /**
     * Page initial data
     */
    data: {
        "pictureUrl": "",
        "username": "",
        "displayName": "",
        "email": "",
        "timezone": ""
    },

    loadData: function () {
        const self = this
        const app = getApp()
        webreq.request({
            url: "user/getUser",
            data: {},
            success: res => {
                if (res.success) {
                    self.setData(res.info)
                    app.globalData.loaded['profile'] = true
                }
            }
        })
    },
    /**
     * Lifecycle function--Called when page load
     */
    onLoad: function (options) {

    },

    onSignout: function (e) {
        const self = this
        const app = getApp()
        wx.showLoading({
          title: 'Signing out',
        })
        webreq.request({
            url: 'wechatminipauth/logout',
            data: {},
            success: res => {
                if (res.success) {
                    app.globalData.loaded = {}
                    wx.hideLoading({
                      success: (_nth) => {
                          wx.navigateTo({
                            url: '/pages/index/index'
                        })
                      },
                    })
                } else {
                    wx.hideLoading({
                      success: (_nth) => {
                          wx.showToast({
                            title: 'Failed!',
                            icon:'error'
                          })
                      },
                    })
                }
            }
        })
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
        if (getApp().globalData.loaded['profile'] != true) {
            this.loadData();
        }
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