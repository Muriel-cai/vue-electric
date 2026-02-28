import request from '@/config/axios'

/**获取设备型号列表 */
export const getDeviceModelsListApi = (data: any) => {
  return request.post<deviceItemTypes>({ url: '/api/v1/admin/device-models/getlist', data })
}

/**添加设备型号信息 */
export const addDeviceModelsApi = (data: any) => {
  return request.post<deviceItemTypes>({ url: '/api/v1/admin/device-models/add', data })
}
/**修改设备型号信息 */
export const updateDeviceModelsApi = (data: any) => {
  return request.post<deviceItemTypes>({ url: '/api/v1/admin/device-models/update', data })
}
/**删除设备型号信息 */
export const deleteDeviceModelsApi = (data: any) => {
  return request.post<deviceItemTypes>({ url: '/api/v1/admin/device-models/delete', data })
}
/**获取设备型号信息 */
export const getDeviceModelsApi = (data: any) => {
  return request.post<deviceItemTypes>({ url: '/api/v1/admin/device-models/getmodel', data })
}
/**导入设备型号信息 */
export const importDeviceModelsApi = (data: any) => {
  return request.post<deviceItemTypes>({ url: '/api/v1/admin/device-models/import', data })
}
/**导出设备型号信息 */
export const exportDeviceModelsApi = (data: any) => {
  return request.post<deviceItemTypes>({ url: '/api/v1/admin/device-models/export', data })
}
