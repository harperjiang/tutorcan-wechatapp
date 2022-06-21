const config = require('config.js');
const log = require('log.js');

function endpoint() {
    const base = config.webserver()
    return base + "api/v1/";
}

const token = () => {
    return JSON.parse(wx.getStorageSync('token'))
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
          if(data.error_code == 202) { // not logged in
            wx.redirectTo({
              url: '/pages/login/login',
            })
            return
          } else {
            log.error(`Request to ${req.url} returns ${data.error_code}`)
          }
        }
        
        oldsuccess(data)
    }
    wx.request(req)
}

module.exports = {
    token,
    setToken,
    requestPublic,
    request
}