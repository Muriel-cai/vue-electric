import request from '@/config/axios'
/**安全监控--全部告警 */
/**告警统计按月每日 */
export const getAllAlarmDailyApi = (data: any) => {
  return request.post({ url: '/api/v1/busidata/alarm-stats/month-daily-total', data })
}
/** 告警统计按日每小时 */
export const getAllAlarmHourlyApi = (data: any) => {
  return request.post({ url: '/api/v1/busidata/alarm-stats/daily-hourly', data })
}
/** 告警统计按日分类 */
export const getAllAlarmDayCategoryApi = (data: any) => {
  return request.post({ url: '/api/v1/busidata/alarm-stats/day-categories', data })
}
/**告警统计按月类型 */
export const getAllAlarmMonthCategoryApi = (data: any) => {
  return request.post({ url: '/api/v1/busidata/alarm-stats/month-categories', data })
}
/**告警统计按月每天总数 */
export const getAllAlarmMonthlyApi = (data: any) => {
  return request.post({ url: '/api/v1/busidata/alarm-stats/month-daily-total', data })
}
/**所有类型告警记录 */
export const getAllTypeAlarmApi = (data: any) => {
  return request.post({ url: '/api/v1/busidata/alarm-stats/alarm-alltype', data })
}

/**过欠压告警 */
/**过压告警统计按月每日 */
export const getOvervoltageAlarmDailyApi = (data: any) => {
  return request.post({ url: '/api/v1/busidata/alarm-stats/monthly-daily-overunder-voltage', data })
}
/** 过压告警统计按日每小时*/
export const getOvervoltageAlarmHourlyApi = (data: any) => {
  return request.post({ url: '/api/v1/busidata/alarm-stats/daily-hourly-overunder-voltage', data })
}

/**过欠压告警记录 */
export const getUndervoltageAlarmRecordApi = (data: any) => {
  return request.post({ url: '/api/v1/busidata/alarm-stats/alarm-over-under-voltage', data })
}

/**安全监控--电流告警 */
/**过流告警记录 */
export const getOverAlarmApi = (data: any) => {
  return request.post({ url: '/api/v1/busidata/alarm-stats/alarm-over-current', data })
}
/**电流告警统计按月每日 */
export const getOverAlarmDailyApi = (data: any) => {
  return request.post({ url: '/api/v1/busidata/alarm-stats/monthly-daily-current', data })
}
/**电流告警统计按日每小时 */
export const getOverAlarmHourlyApi = (data: any) => {
  return request.post({ url: '/api/v1/busidata/alarm-stats/daily-hourly-current', data })
}

/**安全监控--温度报警 */
/**温度告警记录 */
export const getOverTempAlarmApi = (data: any) => {
  return request.post({ url: '/api/v1/busidata/alarm-stats/alarm-temperature', data })
}
/**温度告警统计按月每日 */
export const getOverTemAlarmDailyApi = (data: any) => {
  return request.post({ url: '/api/v1/busidata/alarm-stats/monthly-daily-tempreture', data })
}
/**温度告警统计按日每小时 */
export const getOverTemAlarmHourlyApi = (data: any) => {
  return request.post({ url: '/api/v1/busidata/alarm-stats/daily-hourly-tempreture', data })
}

/**安全监控--功率告警 */
/**漏电流告警记录 */
export const getOverLeakAlarmApi = (data: any) => {
  return request.post({ url: '/api/v1/busidata/alarm-stats/alarm-leak-current', data })
}
/**漏电流告警统计按月每日 */
export const getOverLeakAlarmDailyApi = (data: any) => {
  return request.post({ url: '/api/v1/busidata/alarm-stats/monthly-daily-leakagecurrent', data })
}
/**漏电流告警统计按日每小时 */
export const getOverLeakAlarmHourlyApi = (data: any) => {
  return request.post({ url: '/api/v1/busidata/alarm-stats/daily-hourly-leakagecurrent', data })
}

/** 安全监控--短路告警*/
/**短路告警记录 */
export const getOverShortAlarmApi = (data: any) => {
  return request.post({ url: '/api/v1/busidata/alarm-stats/alarm-short-circuit', data })
}
/**短路告警统计按月每日 */
export const getOverShortAlarmDailyApi = (data: any) => {
  return request.post({ url: '/api/v1/busidata/alarm-stats/monthly-daily-shortcurrent', data })
}
/**短路告警统计按日每小时 */
export const getOverShortAlarmHourlyApi = (data: any) => {
  return request.post({ url: '/api/v1/busidata/alarm-stats/daily-hourly-shortcurrent', data })
}

/**安全监控--三相告警 */
/**三相告警记录 */
export const getTriPhaseAlarmApi = (data: any) => {
  return request.post({ url: '/api/v1/busidata/alarm-stats/alarm-triphase', data })
}
/**三相告警统计按月每日 */
export const getTriPhaseAlarmDailyApi = (data: any) => {
  return request.post({ url: '/api/v1/busidata/alarm-stats/monthly-daily-triphase', data })
}
/**三相告警统计按日每小时 */
export const getTriPhaseAlarmHourlyApi = (data: any) => {
  return request.post({ url: '/api/v1/busidata/alarm-stats/daily-hourly-triphase', data })
}

/** 安全监控--分合闸警示*/
/**分合闸警示记录 */
export const getOpenCloseAlarmApi = (data: any) => {
  return request.post({ url: 'api/v1/busidata/alarm-stats/alarm-open-close', data })
}
