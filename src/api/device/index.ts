import type { deviceItemTypes, deviceEditItemTypes, lineItemTypes } from './types'

import request from '@/config/axios'
/**获取设备信息 */
export const getDeviceListApi = (data: any) => {
  return request.post<deviceItemTypes>({ url: '/api/v1/device/getlist', data })
}

/**添加设备 */
export const addDeviceApi = (data: any) => {
  return request.post<deviceEditItemTypes>({ url: '/api/v1/device/add', data })
}

/**修改设备 */
export const updateDeviceApi = (data: any) => {
  return request.post<deviceEditItemTypes>({ url: '/api/v1/device/update', data })
}

/***删除设备 */

export const delDeviceApi = (data: any) => {
  return request.post({ url: '/api/v1/device/delete', data })
}

/**.获取设备线路列表 */
export const getlinelistApi = (data: any) => {
  return request.post<lineItemTypes>({ url: '/api/v1/device/getlinelist', data })
}

/**添加设备线路 */

export const addlineApi = (data: lineItemTypes): Promise<IResponse<lineItemTypes>> => {
  return request.post({ url: '/api/v1/device/addline', data })
}

/**修改设备线路 */
export const updatelineApi = (data: any) => {
  return request.post<lineItemTypes>({ url: '/api/v1/device/updateline', data })
}

/**删除设备线路 */
export const deletelineApi = (data: any) => {
  return request.post<lineItemTypes>({ url: '/api/v1/device/deleteline', data })
}

/**获取设备详情 */
export const getDevicedetailApi = (data) => {
  return request.post({ url: '/api/v1/device/getdetail', data })
}

/**获取设备概况 */
export const deviceoverListlApi = (data) => {
  return request.post({ url: '/api/v1/deviceoverview/getlist', data })
}

/**获取设备线路概况 */
export const deviceoverLinedetaillApi = (data) => {
  return request.post({ url: '/api/v1/deviceoverview/linedetail', data })
}

/** 获取线路24小时信息*/
export const deviceoverGettrendApi = (data) => {
  return request.post({ url: '/api/v1/deviceoverview/gettrend', data })
}

/**设备合闸 */
export const deviceoverSwitchonApi = (data) => {
  return request.post({ url: '/api/v1/deviceoverview/switchon', data })
}

/**设备分闸 */
export const deviceoverSwitchoffApi = (data) => {
  return request.post({ url: '/api/v1/deviceoverview/switchoff', data })
}
