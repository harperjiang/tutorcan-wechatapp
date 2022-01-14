// app.js
const webreq = require('utils/webreq.js')

App({
    onLaunch() {
        // wx.login({
        //     success: res => {
        //         // login to tutorcan
        //         webreq.requestPublic({
        //             url: 'wechatappauth/login',
        //             data: {code: res.code},
        //             success:  res=> {
        //                 if (res.success) {
        //                     // Save local token
        //                     webreq.setToken({
        //                         "currentUser": res.userId, "username": res.username, 
        //                         "displayName": res.displayName, "timezone": res.timeZone,
        //                         "token": res.token
        //                     })
        //                     wx.switchTab({url: '/pages/dashboard/dashboard'})
        //                 } else if (res.errorCode === 2301) { // Not binded
        //                     wx.navigateTo({url: '/pages/login/login'})
        //                 }
        //             }
        //         })
        //     }
        // })
    },
    globalData: {
        userInfo: null
    }
})
