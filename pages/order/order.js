// pages/order/order.js

const webreq = require('../../utils/webreq.js')
const config = require('../../utils/config.js')
const DateUtil = require('../../utils/DateUtil.js')
const i18n = require('../../utils/I18nUtil.js')
const tokenutil = require('../../utils/TokenUtils.js')

Page({

  /**
   * Page initial data
   */
  data: {

  },

  /**
   * Lifecycle function--Called when page load
   */
  onLoad(options) {
    wx.setNavigationBarTitle({
      title: "TutorCan - " + i18n.getResBundle("order").title,
    })
  },

  loadData() {
    let self = this;
    const daterange = DateUtil.threemonthrange()
    webreq.request({
      url: "order/searchOrders",
      data: {
        status: "PAID",
        date_from: daterange.fromDate,
        date_to: daterange.toDate
      },
      success: res => {
        if (res.success) {
          self.setData({
            "orders": res.orders.map(self.convertData),
            "resbundle": i18n.getResBundle("order")
          })
        }
        wx.stopPullDownRefresh()
      }
    })
  },

  convertData: order => {
      order.order_date = 
        i18n.formatDatetime(order.order_date)
    return order
  },
  /**
   * Lifecycle function--Called when page is initially rendered
   */
  onReady() {

  },

  /**
   * Lifecycle function--Called when page show
   */
  onShow() {
    if(!tokenutil.sameUser(webreq.token().token, this.data.token)) {
      this.loadData()
    }
  },

  /**
   * Lifecycle function--Called when page hide
   */
  onHide() {

  },

  /**
   * Lifecycle function--Called when page unload
   */
  onUnload() {

  },

  /**
   * Page event handler function--Called when user drop down
   */
  onPullDownRefresh() {
    this.loadData()
  },

  /**
   * Called when page reach bottom
   */
  onReachBottom() {

  },

  /**
   * Called when user click on the top right corner to share
   */
  onShareAppMessage() {

  }
})