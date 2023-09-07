// pages/dashboard/dashboard.js

const webreq = require('../../utils/webreq.js')
const i18nutil = require('../../utils/I18nUtil.js')
const tokenutil = require('../../utils/TokenUtils.js')
Page({

    /**
     * Page initial data
     */
    data: {},

    groupList: (datalist) => {
        var grouped = {}
        for (var data of datalist) {
            const key = data.date
            if (!(key in grouped)) {
                grouped[key] = []
            }
            grouped[key].push(data)
        }
        return Object.keys(grouped).map(key => {
            return {
                "key": i18nutil.formatDate(new Date(parseInt(key))),
                "value": grouped[key].map(function (event) {
                    event.from_time = i18nutil.formatTime(event.from_time)
                    return event
                })
            }
        })
    },

    convertData: function (data) {
        data.resbundle = i18nutil.getResBundle('dashboard')
        data.balance = 0
        data.group_events = this.groupList(data.lesson_events)
        data.progress = (data.class_week_done / data.class_week_total * 100) + '%'
        data.recaps = data.recaps.map(function (r) {
            r.date = i18nutil.formatDatetime(new Date(parseInt(r.date)))
        })
        data.display_name = webreq.token().display_name
        return data;
    },

    loadData: function () {
        const self = this
        const app = getApp()
        wx.setNavigationBarTitle({
            title: "TutorCan - " + i18nutil.getResBundle("dashboard").title,
        })
        webreq.request({
            url: 'summary/getStudentSummary',
            data: {},
            success: res => {
                if (res.success) {
                    self.setData(self.convertData(res));
                    app.globalData.loaded['dashboard'] = true
                } else {
                    wx.showToast({
                      title: 'Error:'+res.error_code,
                      icon:'error'
                    })
                }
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