const FormatUtil = require('FormatUtil.js')

const weekday = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

const formatWeekday = function (idx) {
    switch (typeof idx) {
        case 'object':
            return idx.toLocaleString('en-US', { "weekday": "long", "timeZone": "UTC" });
        case 'number':
            return weekday[idx];
    }
}

const formatDate = function (date) {
    if (date == undefined) {
        return "";
    }
    return date.toLocaleDateString('en-US', {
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
    return date.toLocaleDateString('en-US', {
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

module.exports = {
    formatDate,
    formatDatetime,
    formatTime,
    formatTimeRange,
    formatWeekday
}