// app.js
const webreq = require('utils/webreq.js')

App({
    onLaunch() {
        wx.login({
            success: res => {
                // login to tutorcan
                webreq.requestPublic({
                    url: 'wechatapp/login',
                    data: {code: res.code},
                    method: 'put',
                    header: {'Content-Type': 'application/json'},
                    success: function (res) {
                        if (res.sucesss) {
                            // Save local token
                            webreq.setToken(res.token)
                            wx.switchTab({url: '/pages/dashboard/dashboard'})
                        } else if (res.errorCode === 2301) { // Not binded
                            wx.navigateTo({url: '/pages/login/login'})
                        }
                    }
                })
            }
        })
    },
    globalData: {
        userInfo: null
    }
})
