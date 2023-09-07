// pages/profile/profile.js

const webreq = require("../../utils/webreq.js")
const config = require("../../utils/config.js")
const i18n = require("../../utils/I18nUtil.js")
const tokenutil = require('../../utils/TokenUtils.js')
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
        const resbundle = i18n.getResBundle("profile")
        wx.setNavigationBarTitle({
          title: "TutorCan - " + resbundle.title,
        })
        webreq.request({
            url: "user/getUser",
            data: {},
            success: res => {
                if (res.success) {
                    res.info.resbundle = resbundle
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
        wx.login({
            success: res => {
                webreq.request({
                    url: 'wechatminipauth/logout',
                    data: { code: res.code },
                    success: res2 => {
                        if (res2.success) {
                            app.globalData.loaded = {}
                            wx.hideLoading({
                                success: (_nth) => {
                                    // config.setSystem(undefined)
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
                                        icon: 'error'
                                    })
                                },
                            })
                        }
                    }
                })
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
      if(!tokenutil.sameUser(webreq.token().token, this.data.token)) {
        this.loadData()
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