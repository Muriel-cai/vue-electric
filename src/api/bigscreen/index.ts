import request from '@/config/axios'
/**获取当年维护工单统计 */
export const getOrderStatisticsApi = (data: any) => {
  return request.post<any>({
    url: '/api/v1/bigscreen/maintainorderstatistics',
    data
  })
}
/**获取报警统计 */
export const getAlarmTypeStatisticsApi = (data: any) => {
  return request.post<any>({
    url: '/api/v1/bigscreen/alarmtypestatistics',
    data
  })
}
/**获取近12个月报警趋势 */
export const getAlarmMonthStatisticsApi = (data: any) => {
  return request.post<any>({
    url: '/api/v1/bigscreen/alarmmonthstatistics',
    data
  })
}
/**获取7天报警趋势 */
export const getAlarmDayStatisticsApi = (data: any) => {
  return request.post<any>({
    url: '/api/v1/bigscreen/alarmdaystatistics',
    data
  })
}
/**获取项目用电排行当月 */
export const getProMonthPowerRankApi = (data: any) => {
  return request.post<any>({
    url: '/api/v1/bigscreen/projectmonthpowerrank',
    data
  })
}
/**获取项目用电排行当年 */
export const getProYearPowerRankApi = (data: any) => {
  return request.post<any>({
    url: '/api/v1/bigscreen/projectyearpowerrank',
    data
  })
}
/**用电统计坏比信息 */
export const getPowerStatinfoApi = (data: any) => {
  return request.post<any>({
    url: '/api/v1/bigscreen/powerstatinfo',
    data
  })
}
/**用电近12个月统计趋势 */
export const getPowerMonthStatisticsApi = (data: any) => {
  return request.post<any>({
    url: '/api/v1/bigscreen/powermonthstatistics',
    data
  })
}
/**项目设备基础统计数据 */
export const getProjectDeviceCountApi = (data: any) => {
  return request.post<any>({
    url: '/api/v1/bigscreen/projectdevicecount',
    data
  })
}
