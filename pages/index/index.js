// pages/index/index.js

const webreq = require('../../utils/webreq.js')
const config = require('../../utils/config.js')
Page({

    /**
     * Page initial data
     */
    data: {
        banners: [{
                src: "/resources/ad1.jpg"
            },
            {
                src: "/resources/ad2.jpg"
            },
            {
                src: "/resources/ad3.jpg"
            }
        ]
    },

    /**
     * Lifecycle function--Called when page load
     */
    onLoad: function (_options) {
        var self = this;
        webreq.requestPublic({
            url: "product/searchProducts",
            data: {
                "validonly": true,
                "paging": {
                    "currentPage": 0,
                    "pageSize": 5
                }
            },
            success: res => {
                if (res.success) {
                    self.data.products = res.products.map(product => {
                        product.pictureUrl = self.convertUrl(product.pictureUrl)
                        return product
                    })
                    self.setData(self.data)
                }
            }
        })
        webreq.requestPublic({
            url: "tutor/searchTutors",
            data: {
                "includeInactive": false,
                "paging": {
                    "pageSize": 5,
                    "currentPage": 0
                }
            },
            success: res => {
                if (res.success) {
                    self.data.tutors = res.tutors.map(t => {
                        if (t.userInfo.pictureUrl == undefined) {
                            t.userInfo.pictureUrl =  config.webserver + 'resource/default_profile.jpg'
                        } else {
                            t.userInfo.pictureUrl = self.convertUrl(t.userInfo.pictureUrl)
                        }
                        return t
                    })
                    self.setData(self.data)
                }
            }
        })
    },

    convertUrl: function (url) {
        if (url.startsWith('http')) {
            return url;
        }
        return config.webserver + url;
    },

    onSelectProduct: function (e) {
        const index = e.currentTarget.dataset.index
        const product = this.data.products[index]
        const content = encodeURIComponent(JSON.stringify(product))
        wx.navigateTo({
            url: '/pages/product/product?content=' + content
        })
    },

    onSelectTutor: function (e) {
        const index = e.currentTarget.dataset.index
        const tutor = this.data.tutors[index]
        const content = encodeURIComponent(JSON.stringify(tutor))
        wx.navigateTo({
            url: '/pages/tutor/tutor?content=' + content
        })
    },

    onLogin: function (_e) {
        wx.showLoading({
            title: 'Loading',
        })
        wx.login({
            success: res => {
                // login to tutorcan
                webreq.requestPublic({
                    url: 'wechatminipauth/login',
                    data: {
                        code: res.code
                    },
                    success: res2 => {
                        if (res2.success) {
                            wx.hideLoading({
                                success: (_nth) => {
                                    // Save local token
                                    webreq.setToken({
                                        "currentUser": res2.userId,
                                        "username": res2.username,
                                        "displayName": res2.displayName,
                                        "timezone": res2.timeZone,
                                        "token": res2.token
                                    })
                                    wx.switchTab({
                                        url: '/pages/dashboard/dashboard'
                                    })
                                },
                            })
                        } else if (res2.errorCode === 2301) { // Not binded
                            wx.hideLoading({
                                success: (_nth) => {
                                    wx.navigateTo({
                                        url: '/pages/login/login'
                                    })
                                },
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