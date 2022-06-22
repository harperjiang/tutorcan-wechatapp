const config = require('config.js');
const log = require('log.js');

const login = function (success) {
  wx.showLoading({
    title: '正在登录',
  })
  wx.login({
    success: res => {
      // login to tutorcan
      requestPublic({
        url: 'wechatminipauth/login',
        data: {
          code: res.code
        },
        success: res2 => {
          if (res2.success) {
            wx.hideLoading({
              success: (_nth) => {
                // Save local token
                const token = {
                  "current_user": res2.user_id,
                  "username": res2.username,
                  "display_name": res2.display_name,
                  "timezone": res2.time_zone,
                  "token": res2.token
                }
                setToken(token)
                success(token)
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
                  title: '登录失败:' + res2.error_code,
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
}

function endpoint() {
  const base = config.webserver()
  return base + "api/v1/";
}

const token = () => {
  const tokenstr = wx.getStorageSync('token')
  return tokenstr ? JSON.parse(tokenstr) : {}
}

const setToken = token => {
  wx.setStorageSync('token', JSON.stringify(token))
}

const requestPublic = req => {
  req.url = endpoint() + req.url
  req.method = 'post'
  if (req.header === undefined) {
    req.header = {}
  }
  req.header['content-type'] = 'application/json'
  const oldsuccess = req.success
  req.success = res => {
    oldsuccess(res.data)
  }
  wx.request(req)
}

const request = req => {
<<<<<<< HEAD
  req.url = endpoint() + req.url
  req.method = 'post'
  if (req.header === undefined) {
    req.header = {}
  }
  req.header['content-type'] = 'application/json'
  const tobj = token()
  req.data.current_user = tobj.current_user
  req.data.token = tobj.token
  const oldsuccess = req.success
  req.success = res => {
    const data = res.data
    if (data.success) {
      // Update token
      var tobj = token()
      tobj.token = data.token
      setToken(tobj)
      oldsuccess(data)
    } else {
      log.error(`Request to ${req.url} returns ${data.error_code}`)
      wx.showToast({
        title: 'Error:' + data.error_code,
        icon: 'error',
        duration: 2000,
        complete: () => {
          if (data.error_code == 201 ||
            data.error_code == 202) { // not logged in
            login((tobj)=>{
              // Retry
              req.data.current_user = tobj.current_user
              req.data.token = tobj.token
              wx.request(req)
            })
          } else {
            oldsuccess(data)
          }
=======
    req.url = endpoint() + req.url
    req.method = 'post'
    if (req.header === undefined) {
        req.header = {}
    }
    req.header['content-type'] = 'application/json'
    const tobj = token()
    req.data.current_user = tobj.current_user
    req.data.token = tobj.token
    const oldsuccess = req.success
    req.success = res => {
        const data = res.data
        if (data.success) {
            // Update token
            var tobj = token()
            tobj.token = data.token
            setToken(tobj)
        } else {
          wx.showToast({
            title: 'Error '+ data.error_code,
            icon: 'error',
            duration: 2000
          })
>>>>>>> b430cd45a1a33307a8c0f7b31bdde76e2758064a
        }
      })
    }
  }
  wx.request(req)
}

module.exports = {
  token,
  setToken,
  requestPublic,
  request,
  login
}