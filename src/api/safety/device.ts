import request from '@/config/axios'
/**安全监控--设备监控 */
/**获取电箱列表 */
export const getBoxListApi = (data: any) => {
  return request.post({ url: '/api/v1/busidata/realtime/getboxlist', data })
}
/**获取线路实时列表 */
export const getLinelistApi = (data: any) => {
  return request.post({ url: '/api/v1/busidata/realtime/getlinelist', data })
}
/**修改电箱名称 */
export const updateBoxNameApi = (data: any) => {
  return request.post({ url: '/api/v1/busidata/realtime/updateboxname', data })
}
/**修改电箱地址信息 */
export const updateBoxAddressApi = (data: any) => {
  return request.post({ url: '/api/v1/busidata/realtime/updateboxaddress', data })
}
/**修改实时线路名称和型号名称 */
export const updateLineNameAndModelApi = (data: any) => {
  return request.post({ url: '/api/v1/busidata/realtime/updatelinenameanddevicemodel', data })
}
/**获取线路阈值信息 */
export const getLinethresholdApi = (data: any) => {
  return request.post({ url: '/api/v1/busidata/realtime/getthresholdinfo', data })
}
/**设置线路电压上限阈值 */
export const setLinevoltageApi = (data: any) => {
  return request.post({ url: '/api/v1/busidata/realtime/setlinevoltage', data })
}
/**设置线路电压下限阈值 */
export const setLinevoltagedownApi = (data: any) => {
  return request.post({ url: '/api/v1/busidata/realtime/setlinevoltagedown', data })
}
/**设置线路电流阈值 */
export const setLinecurrentThresholdApi = (data: any) => {
  return request.post({ url: '/api/v1/busidata/realtime/setlinecurrentthreshold', data })
}
/**设置线路漏电流阈值 */
export const setLineLeakagecurrentApi = (data: any) => {
  return request.post({ url: '/api/v1/busidata/realtime/setlineleakagecurrent', data })
}
/**设置线路温度阈值 */
export const setLineTemperatureApi = (data: any) => {
  return request.post({ url: '/api/v1/busidata/realtime/setlinetemperature', data })
}
/**设置线路功率阈值 */
export const setlinepowerApi = (data: any) => {
  return request.post({ url: '/api/v1/busidata/realtime/setlinepower', data })
}
/**设置线路阈值信息 */
export const setLineThresholdApi = (data: any) => {
  return request.post({ url: '/api/v1/busidata/realtime/setthresholdinfo', data })
}
/**设置线路开合闸 */
export const setLineOpenOrCloseApi = (data: any) => {
  return request.post({ url: '/api/v1/busidata/realtime/circuitbreakeropenorclose', data })
}
/**获取电箱定时任务列表 */
export const getTimerListApi = (data: any) => {
  return request.post({ url: '/api/v1/busidata/realtime/gettimerlist', data })
}
/**添加电箱定时任务 */
export const addTimerApi = (data: any) => {
  return request.post({ url: '/api/v1/busidata/realtime/addtimer', data })
}
/**修改电箱定时任务 */
export const updateTimerApi = (data: any) => {
  return request.post({ url: '/api/v1/busidata/realtime/updatetimer', data })
}
/**更新电箱定时任务-- 触发电箱定时任务上次（防遗漏）*/
export const replaceTimerApi = (data: any) => {
  return request.post({ url: '/api/v1/busidata/realtime/querytimer', data })
}
/**删除电箱定时任务 */
export const deleteTimerApi = (data: any) => {
  return request.post({ url: '/api/v1/busidata/realtime/deletetimer', data })
}
/**运行趋势--获取实时线路信息数据 */
export const getTrendApi = (data: any) => {
  return request.post({ url: '/api/v1/busidata/realtime/getlinedata', data })
}
/**运行趋势--获取线路运行数据 */
export const getLineTrendApi = (data: any) => {
  return request.post({ url: '/api/v1/busidata/realtime/getlinerundata', data })
}
