const endpoint = "https://tschool.bsakoo.com/api/v1/"

const token = () => {
    return JSON.parse(wx.getStorageSync('token'))
}

const setToken = token => {
    wx.setStorageSync('token', JSON.stringify(token))
}

const requestPublic = req => {
    req.url = endpoint + req.url
    if(request.header === undefined) {
        request.header = {}
    }
    req.header['content-type'] = 'application/json'
    wx.request(req)
}

const request = req => {
    req.url = endpoint + req.url
    if(request.header === undefined) {
        request.header = {}
    }
    req.header['content-type'] = 'application/json'
    const token = token()
    req.data.currentUser = token.currentUser
    req.data.token = token.token
    wx.request(req)
}

module.exports = {
    token,
    setToken,
    requestPublic,
    request
}