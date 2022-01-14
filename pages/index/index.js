// pages/index/index.js

const webreq = require('../../utils/webreq.js')

Page({

    /**
     * Page initial data
     */
    data: {
        banners: [
            { src: "" },
            { src: "" },
            { src: "" }
        ]
    },

    /**
     * Lifecycle function--Called when page load
     */
    onLoad: function (options) {
        var self = this;
        webreq.requestPublic({
            url: "product/searchProducts",
            data: {
                "validOnly": true,
                "paging": {
                    "currentPage": 0,
                    "pageSize": 10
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
                    "pageSize": 10,
                    "currentPage": 0
                }
            },
            success: res => {
                if (res.success) {
                    self.data.tutors = res.tutors.map(t => {
                        if (t.userInfo.pictureUrl == undefined) {
                            t.userInfo.pictureUrl = webreq.base + 'resource/default_profile.jpg'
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
        return webreq.base + url;
    },

    onSelectProduct: function (e) {
        wx.navigateTo({
            url: '/pages/product/product?id=' + e.currentTarget.dataset.id
        })
    },

    onSelectTutor: function (e) {
        wx.navigateTo({
          url: '/pages/tutor/tutor?id='+e.currentTarget.dataset.id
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