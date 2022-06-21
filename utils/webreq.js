const config = require('config.js');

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
          wx.showToast({
            title: 'Error '+ data.error_code,
            icon: 'error',
            duration: 2000
          })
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