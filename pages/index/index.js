// pages/index/index.js

const webreq = require('../../utils/webreq.js')
const config = require('../../utils/config.js')
const i18n = require('../../utils/I18nUtil.js')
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
       config.setSystem('aiminuo')
        var self = this;
        wx.setNavigationBarTitle({
            title: "TutorCan - " + config.name(),
        })
        self.setData({"resbundle":i18n.getResBundle("index")})
        webreq.requestPublic({
            url: "product/searchProducts",
            data: {
                "validonly": true,
                "paging": {
                    "current_page": 0,
                    "page_size": 5
                }
            },
            success: res => {
                if (res.success) {
                    self.data.products = res.products.map(product => {
                        product.picture_url = self.convertUrl(product.picture_url)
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
                    "page_size": 5,
                    "current_page": 0
                }
            },
            success: res => {
                if (res.success) {
                    self.data.tutors = res.tutors.map(t => {
                        if (t.user_info.picture_url == undefined) {
                            t.user_info.picture_url = config.webserver() + 'resource/default_profile.jpg'
                        } else {
                            t.user_info.picture_url = self.convertUrl(t.user_info.picture_url)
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
        return config.webroot() + url;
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
                                        "current_user": res2.user_id,
                                        "username": res2.username,
                                        "display_name": res2.display_name,
                                        "timezone": res2.time_zone,
                                        "token": res2.token
                                    })
                                    wx.switchTab({
                                        url: '/pages/dashboard/dashboard'
                                    })
                                },
                            })
                        } else if (res2.error_code === 2301) { // Not binded
                            wx.hideLoading({
                                success: (_nth) => {
                                    wx.navigateTo({
                                        url: '/pages/login/login'
                                    })
                                },
                            })
                        } else {
                            wx.hideLoading({
                                success: (_nth) => {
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