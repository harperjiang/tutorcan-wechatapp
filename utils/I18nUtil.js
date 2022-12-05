const FormatUtil = require('FormatUtil.js')
const StringUtil = require('StringUtil.js')

const formatWeekday = function (idx) {
    switch (typeof idx) {
        case 'object':
            return idx.toLocaleString(currentLang(), { "weekday": "long", "timeZone": "UTC" });
        case 'number':
            return resbundle[currentLang()]["common"]["weekday"][idx];
    }
}

const formatDate = function (date) {
    if (date == undefined) {
        return "";
    }
    if (typeof date == 'number') {
      date = new Date(date)
    }
    return date.toLocaleDateString(currentLang(), {
        "year": "numeric",
        "month": "short",
        "day": "numeric",
        'weekday': 'long',
        'timeZone':'UTC'
    });
}

const formatDatetime = function (date) {
    if (date == undefined) {
        return "";
    }    
    if (typeof date == 'number') {
      date = new Date(date)
    }
    return date.toLocaleDateString(currentLang(), {
        "year": "numeric",
        "month": "short",
        "day": "numeric",
        'weekday': 'long',
        "timestyle": "short",
        "timeZone": "UTC"
    });
}

const formatTime = function (time) {
    if (time == undefined) {
        return "";
    }
    var timeStrs = ["AM", "PM", "", ":{0}"]
    var timeFormat = "{0}{1}";
    var hour = 0;
    var min = 0;
    switch (typeof (time)) {
        case "number":
            hour = Math.floor(time / 60);
            min = time % 60;
            break;
        case "object":
            if (Object.prototype.toString.call(time) === '[object Date]') {
                hour = time.getHours();
                min = time.getMinutes();
            } else {
                hour = time.hour;
                min = time.minute;
            }
            break;
        default:
            break;
    }

    var pm = 0;
    if (hour >= 12) {
        pm = 1;
    }
    var apmStr = timeStrs[pm];
    if (hour > 12) {
        hour -= 12;
    }
    if (hour == 0) {
        hour = 12;
    }
    var minstr = FormatUtil.format(timeStrs[3], FormatUtil.padding(min,
        "0", 2));
    var timestr = hour + timeStrs[2] + minstr;
    return FormatUtil.format(timeFormat, timestr, apmStr);
}

const formatTimeRange = function (fromTime, toTime) {
    var timestr = "{0} to {1}";
    var timeFrom = formatTime(fromTime);
    var timeTo = formatTime(toTime);
    return FormatUtil.format(timestr, timeFrom, timeTo);
}

const resbundle = {
  "zh-CN" : {
    "common": {
      "weekday": ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六']
    },
    "index": {
      "login":"登录",
      "course":"课程信息",
      "tutor":"外教信息"
    },
    "dashboard": {
      "title": "概览",
      "summary": "概览",
      "welcome": "欢迎,",
      "weekly_lesson_progress": "本周课程进度",
      "balance": "课时费余额",
      "upcoming_lesson": "即将上课",
      "no_upcoming_lesson": "您没有将要上课的课程",
      "class_recap": "课后复习",
      "no_class_recap": "您没有需要复习的课程"
    },
    "lesson": {
      "title": "课程信息",
      "enrolled_lesson": "您的课程",
      "no_enrolled_lesson": "您现在没有进行中的课程",
      "status_done":"已上课",
      "status_suspend":"已暂停",
      "status_valid":"待上课",
      "status_cancel":"已取消",
      "progress":"课程进度: ",
      "balance":"课时费余额: "
    },
    "lessondetail": {
      "title":"课节列表",
      "status_done":"已上课",
      "status_suspend":"已暂停",
      "status_valid":"待上课",
      "status_cancel":"已取消",
      "progress":"课程进度",
      "balance":"课时费余额",
      "view_detail":"查看详情",
      "recap":"课程总结",
      "feedback":"老师评价"
    },
    "profile": {
      "title": "用户信息",
      "user_id": "用户名",
      "name": "显示姓名",
      "email": "电子邮件",
      "timezone": "时区",
      "sign_out": "退出登录"
    },
    "login": {
      "title": "登录系统",
      "prompt": "登录以查看和管理您的课程",
      "username": "用户名",
      "password": "密码",
      "login":"登录"
    },
    "loginswitch": {
      "title": "选择用户登录",
    },
    "order": {
      "title": "付款订单",
      "pay":"支付",
      "paid_orders": "您的订单",
      "no_paid_orders": "您没有三个月内已付款的订单",
      "total": "付款金额",
      "remain":"未排课金额"
    }
  },
  "en-US" : {
    "common": {
      "weekday": ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
    },
    "index": {
      "login":"登录",
      "course":"课程信息",
      "tutor":"外教信息"
    },
    "dashboard": {
      "title": "概览",
      "summary": "概览",
      "welcome": "欢迎,",
      "weekly_lesson_progress": "本周课程进度",
      "balance": "课时费余额",
      "upcoming_lesson": "即将上课",
      "no_upcoming_lesson": "您没有将要上课的课程",
      "class_recap": "课后复习",
      "no_class_recap": "您没有需要复习的课程"
    },
    "lesson": {
      "title": "课程信息",
      "enrolled_lesson": "您的课程",
      "no_enrolled_lesson": "您现在没有进行中的课程",
      "status_done":"已上课",
      "status_suspend":"已暂停",
      "status_valid":"待上课",
      "status_cancel":"已取消",
      "progress":"课程进度: ",
      "balance":"课时费余额: "
    },
    "lessondetail": {
      "title":"课节列表",
      "status_done":"已上课",
      "status_suspend":"已暂停",
      "status_valid":"待上课",
      "status_cancel":"已取消",
      "progress":"课程进度",
      "balance":"课时费余额",
      "view_detail":"查看详情",
      "recap":"课程总结",
      "feedback":"老师评价"
    },
    "profile": {
      "title": "用户信息",
      "user_id": "用户名",
      "name": "显示姓名",
      "email": "电子邮件",
      "timezone": "时区",
      "sign_out": "退出登录"
    },
    "login": {
      "title": "登录系统",
      "prompt": "登录以查看和管理您的课程",
      "username": "用户名",
      "password": "密码",
      "login":"登录"
    },
    "loginswitch": {
      "title":"选择用户登录"
    },
    "order": {
      "title": "付款订单",
      "pay":"支付",
      "paid_orders": "您的订单",
      "no_paid_orders": "您没有三个月内已付款的订单"
    }
  }
}

const currentLang = function() {
    let lang = wx.getStorageSync('lang')
    if(StringUtil.isEmpty(lang)) {
      lang = 'zh-CN'
    }
    return lang
}

const getResBundle = function(page) {
    return resbundle[currentLang()][page]
}

module.exports = {
    formatDate,
    formatDatetime,
    formatTime,
    formatTimeRange,
    formatWeekday,
    getResBundle
}