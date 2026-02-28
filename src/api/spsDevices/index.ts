// import type { deviceItemTypes, deviceEditItemTypes, lineItemTypes } from './types'

import request from '@/config/axios'
/**获取设备列表 */
export const getDeviceListApi = (data: any) => {
  return request.post<deviceItemTypes>({ url: '/api/v1/basedata/sps-devices/getlist', data })
}

/**添加设备 */
export const addDeviceApi = (data: any) => {
  return request.post<deviceEditItemTypes>({ url: '/api/v1/basedata/sps-devices/add', data })
}

/**修改设备 */
export const updateDeviceApi = (data: any) => {
  return request.post<deviceEditItemTypes>({ url: '/api/v1/basedata/sps-devices/update', data })
}

/***删除设备 */
export const delDeviceApi = (data: any) => {
  return request.post({ url: '/api/v1/basedata/sps-devices/delete', data })
}
/***获取设备信息 */
export const getDeviceInfoApi = (data: any) => {
  return request.post({ url: '/api/v1/basedata/sps-devices/getdevice', data })
}

/***获取设备拓扑图 */
export const getDeviceTopologyApi = (data: any) => {
  return request.post({ url: '/api/v1/basedata/sps-device-topology/getlist', data })
}

/***保存设备拓扑图 */
export const saveDeviceTopologyApi = (data: any) => {
  return request.post({ url: '/api/v1/basedata/sps-device-topology/savelist', data })
}
/***获取设备拓扑图（线） */
export const getDeviceTopologyLineApi = (data: any) => {
  return request.post({ url: '/api/v1/basedata/sps-device-topology/getboxline', data })
}
