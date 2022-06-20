const StringUtil = require("StringUtil.js")

const serverDefault = {
    name: "TutorCan",
    webserver: "https://apitutorcan.kooreader.net/",
    webroot: "https://www.tutorcan.com/",
    logo: "/resources/logo/tutorcan.png"
};
const serverConfig = {
    "aiminuo": {
        name: "Aiminuo",
        webserver: "https://school.kooreader.net/",
        webroot: "https://school.kooreader.net/",
        logo:"/resources/logo/aiminuo.png"
    },
    "bsakoo": {
        name: "BSAKoo",
        webserver: "https://apibsakoo.kooreader.net/",
        webroot: "https://school.bsakoo.com/",
        logo:"/resources/logo/tutorcan.png"
    },
    "tutorcan": {
        name: "TutorCan",
        webserver: "https://apitutorcan.kooreader.net/",
        webroot: "https://www.tutorcan.com/",
        logo:"/resources/logo/tutorcan.png"
    }
}

function setSystem(system) {
    wx.setStorageSync('system', system);

    if (StringUtil.isEmpty(system)) {
        wx.removeStorageSync('system');
    }
}

function getSystem() {
    return wx.getStorageSync('system');
}

function getConfig() {
    let system = getSystem();
    if (StringUtil.isEmpty(system) || !system in serverConfig) {
        return serverDefault;
    }
    return serverConfig[system];
}

function webserver() {
    return getConfig().webserver;
}

function webroot() {
    return getConfig().webroot;
}

function name() {
    return getConfig().name;
}

function logo() {
    return getConfig().logo;
}

module.exports = {
    setSystem, getSystem, webserver, webroot, name, logo
}