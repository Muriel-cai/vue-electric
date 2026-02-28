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
