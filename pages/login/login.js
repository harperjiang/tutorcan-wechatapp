// pages/login.js
const webreq = require('../../utils/webreq.js')
Page({
    /**
     * Page initial data
     */
    data: {},

    /**
     * Lifecycle function--Called when page load
     */
    onLoad: function (options) {

    },

    updateUsername: e => {
        data.username = e.detail.value
    },

    updatePassword: e => {
        data.password = e.detail.value
    },

    inputFocus: function (e) {
        if (e.target.id == 'userid') {
            this.setData({
                'userid_focus': true
            });
        } else if (e.target.id == 'passwd') {
            this.setData({
                'passwd_focus': true
            });
        }
    },
    inputBlur: function (e) {
        if (e.target.id == 'userid') {
            this.setData({
                'userid_focus': false
            });
        } else if (e.target.id == 'passwd') {
            this.setData({
                'passwd_focus': false
            });
        }
    },

    login: function (e) {
        wx.login({
            success: res => {
                webreq.requestPublic({
                    url: 'wechatappauth/login',
                    data: {
                        code: res.code,
                        username: this.data.username,
                        password: this.data.password
                    },
                    success: res => {
                        if (res.success) {
                            webreq.setToken(res.token)
                            wx.switchTab('/pages/dashboard/dashboard')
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

