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
        lesson.resbundle=i18n.getResBundle("lessondetail")
        lesson.items = lesson.items.map(i=> {
          i.time = i18n.formatDate(new Date(i.date)) + ", " + i18n.formatTime(i.from_time)
          return i
        })
        let status_index = {"VALID":0,"SUSPEND":1,"SNAPSHOT":2,"CANCEL":3}
        lesson.status_count = [
          {"status":"VALID","count":0},
          {"status":"SUSPEND","count":0},
          {"status":"SNAPSHOT","count":0},
          {"status":"CANCEL","count":0}
        ]
        for(let item of lesson.items) {
          const sindex = status_index[item.status]
          lesson.status_count[sindex].count += 1
        }
        lesson.view_items = lesson.items.filter(i=>i.status=='VALID')
        lesson.student = lesson.students.find(s=> s.id == webreq.token().current_user)
        lesson.loaded = true
        return lesson
    },

    mergeItemInfo: function(item) {
      var exist = this.data.items.find(i=> i.id == item.item_id);
      exist.recap = item.recap;
      exist.feedback = item.students[0].feedback;
      exist.hasdetail = true;
      return this.data;
    },

    /**
     * Lifecycle function--Called when page load
     */
    loadData: function (lessonid) {
        const self = this
        
        webreq.request({
            url: "lesson/getLesson",
            data: {"lesson_id": lessonid},
            success: res=> {
                if(res.success) {
                    // wx.setNavigationBarTitle({
                    //   title: "TutorCan - " + res.lesson.title,
                    // })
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
      this.loadData(options.lessonid)
    },

    onViewValid: function(event) {
      this.data.view_items = this.data.items.filter(i=>i.status=='VALID')
      this.setData(this.data)
    },

    onViewSnapshot: function(event) {
      this.data.view_items = this.data.items.filter(i=>i.status=='SNAPSHOT')
      this.setData(this.data)
    },

    onViewCancel: function(event) {
      this.data.view_items = this.data.items.filter(i=>i.status=='CANCEL')
      this.setData(this.data)
    },

    onViewSuspend: function(event) {
      this.data.view_items = this.data.items.filter(i=>i.status=='SUSPEND')
      this.setData(this.data)
    },

    onViewDetail: function(event) {
      var itemId = event.currentTarget.dataset.itemid;
      var self = this;
      webreq.request({
        url: "lesson/getLessonItem",
        data: {"lesson_item_id": itemId},
        success: res=> {
            if(res.success) {
                self.setData(self.mergeItemInfo(res.lesson_item));
            }
            wx.stopPullDownRefresh()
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