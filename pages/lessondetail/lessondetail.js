// pages/lessonitem/lessondetail.js

const webreq = require('../../utils/webreq.js')
const DateUtil = require('../../utils/DateUtil.js')
const FormatUtil = require('../../utils/FormatUtil.js')
const i18n = require('../../utils/I18nUtil.js')

Page({
    /**
     * Page initial data
     */
    data: {},

    convertData: lesson => {
        return lesson
    },

    /**
     * Lifecycle function--Called when page load
     */
    loadData: function (options) {
        webreq.request({
            url: "lesson/getLesson",
            data: {lessonId: options.lessonid},
            success: res=> {
                if(res.success) {
                    self.setData(self.convertData(res.lesson));
                }
                wx.stopPullDownRefresh()
            }
        })
    },

    /**
     * Lifecycle function--Called when page load
     */
    onLoad: function (options) {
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
        if (getApp().globalData.loaded['lesson'] != true) {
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
        this.loadData()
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