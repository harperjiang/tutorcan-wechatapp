// pages/lesson/lesson.js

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
        if (lesson.calendar.repeat == true) {
            lesson.time =
                lesson.calendar.times.map(function (time) {
                    var weekday = i18n.formatWeekday(time.day_of_week);
                    var fromTime = i18n.formatTime(time.from);
                    var toTime = i18n.formatTime(time.to);
                    return FormatUtil.format("{0}, {1}-{2}", weekday, fromTime, toTime);
                }).join(",")
        } else {
            lesson.time = FormatUtil.format('{0} {1}',
                i18n.formatDate(lesson.calendar.oneoff_date),
                i18n.formatTimeRange(lesson.calendar.from_time, lesson.calendar.to_time))
        }
        var currentUser = webreq.token().current_user
        for(var s of lesson.students) {
           if(s.id == currentUser) {
             lesson.currency = s.currency
             lesson.remain = s.remain
             lesson.rate = s.rate
           }
        }
        return lesson
    },

    loadData: function () {
        const self = this
        const app = getApp()
        wx.setNavigationBarTitle({
            title: "TutorCan - " + i18n.getResBundle("lesson").title,
        })
        const daterange = DateUtil.weekrange()
        webreq.request({
            url: "lesson/searchLessons",
            data: {
                status: "SUSPEND,VALID"
            },
            success: res => {
                if (res.success) {
                    self.setData({
                      "lessons": res.lessons.map(self.convertData),
                      "resbundle":i18n.getResBundle("lesson")
                      })
                    app.globalData.loaded['lesson'] = true
                }
                wx.stopPullDownRefresh()
            }
        })
    },

    onLessonClick: function(event) {
        var lessonId = event.currentTarget.dataset.lessonid;
        wx.navigateTo({
            url: '/pages/lessondetail/lessondetail?lessonid=' + lessonId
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