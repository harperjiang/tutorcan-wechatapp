const formatNumber = n => {
    n = n.toString()
    return n[1] ? n : `0${n}`
  }

const isodate = date => {
    const year = date.getFullYear()
    const month = date.getMonth() + 1
    const day = date.getDate()
    const hour = date.getHours()
    const minute = date.getMinutes()
    const second = date.getSeconds()

    return `${[year, month, day].map(formatNumber).join('-')}T${[hour, minute, second].map(formatNumber).join(':')}Z`
}

const dayend = (date) => {
    date.setHours(23)
    date.setMinutes(59)
    date.setSeconds(59)
    return date
}

const weekrange = () => {
    var date = new Date()
    var weeknext = new Date(date)
    weeknext.setDate(date.getDate() + 7)
    dayend(weeknext)
    return { "fromDate": isodate(date), "toDate": isodate(weeknext) }
}

const threemonthrange = () => {
  var date = new Date()
  var threemonthago = new Date(date)
  threemonthago.setMonth(date.getMonth()-3)
  dayend(date)
  return { "fromDate": isodate(threemonthago), "toDate": isodate(date) }
}

module.exports = {
    weekrange,
    threemonthrange
}