// pages/profile/profile.js

const webreq = require("../../utils/webreq.js")

Page({

    /**
     * Page initial data
     */
    data: {
        "pictureUrl": "",
        "username": "",
        "displayName":"",
        "email": "",
        "timezone": ""
    },

    /**
     * Lifecycle function--Called when page load
     */
    onLoad: function (options) {
        webreq.request({
            url: "user/getUser",
            data: {},
            success: res => {
                this.setData(res.info)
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