const endpoint = "http://192.168.0.110:8080/api/v1/"

const token = () => {
    return JSON.parse(wx.getStorageSync('token'))
}

const setToken = token => {
    wx.setStorageSync('token', JSON.stringify(token))
}

const requestPublic = req => {
    req.url = endpoint + req.url
    req.method = 'post'
    if (req.header === undefined) {
        req.header = {}
    }
    req.header['content-type'] = 'application/json'
    const oldsuccess = req.success
    req.success = res => {
        const data = res.data
        if (data.success) {
            // Update token
            var tobj = token()
            tobj.token = data.token
            setToken(tobj)
        }
        oldsuccess(data)
    }
    wx.request(req)
}

const request = req => {
    req.url = endpoint + req.url
    req.method = 'post'
    if (req.header === undefined) {
        req.header = {}
    }
    req.header['content-type'] = 'application/json'
    const token = token()
    req.data.currentUser = token.currentUser
    req.data.token = token.token
    const oldsuccess = req.success
    req.success = res => {
        const data = res.data
        if (data.success) {
            // Update token
            var tobj = token()
            tobj.token = data.token
            setToken(tobj)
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