// pages/login.js
const webreq = require('../../utils/webreq.js')
const config = require('../../utils/config.js')
Page({
    /**
     * Page initial data
     */
    data: {},

    /**
     * Lifecycle function--Called when page load
     */
    onLoad: function (options) {
        wx.setNavigationBarTitle({
          title: config.name() + ' - Login to TutorCan',
        });
        this.setData({"logo":config.logo()})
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
        const self = this;
        wx.showLoading({
            title: 'Logging in',
        })
        wx.login({
            success: res => {
                webreq.requestPublic({
                    url: 'wechatminipauth/login',
                    data: {
                        code: res.code,
                        username: self.data.username,
                        password: self.data.password
                    },
                    success: res2 => {
                        if (res2.success) {
                            // Save user information locally
                            webreq.setToken({
                                "current_user": res2.user_id, 
                                "username": res2.username, 
                                "display_name": res2.display_name, 
                                "timezone": res2.time_zone,
                                "token": res2.token
                            })
                            wx.hideLoading({
                                success:(_nth) => {
                                    wx.switchTab({ url: '/pages/dashboard/dashboard' })
                                }
                            })
                        } else {
                            wx.hideLoading({
                                success:(_nth) => {
                                    wx.showToast({
                                        title: 'Login Failed',
                                        icon: 'error',
                                        duration: 2000
                                      })
                                }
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

