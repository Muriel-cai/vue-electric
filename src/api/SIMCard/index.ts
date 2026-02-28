import request from '@/config/axios'

/** SIM卡接口 */
/**获取SIM卡列表 */
export const getSimsListApi = (data: UserSearchParams): Promise<IResponse> => {
  return request.post({ url: '/api/v1/admin/sims/getlist', data })
}

/** 添加SIM卡 */
export const addSimsApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/sims/add', data })
}

/** 修改SIM卡 */
export const updateSimsApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/sims/update', data })
}

/** 删除SIM卡 */
export const delSimsApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/sims/delete', data })
}

/** 获取SIM卡信息 */
export const getSimsInfoApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/sims/getsim', data })
}

/** 导入SIM卡信息 */
export const importSimsApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/sims/import', data })
}
/** 导出SIM卡信息 */
export const exportSimsApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/sims/export', data })
}

/**sim卡绑定信息 */
/** 获取设备SIM卡绑定信息列表 */
export const getDeviceSimsListApi = (data: UserSearchParams): Promise<IResponse> => {
  return request.post({ url: '/api/v1/admin/device-sims/getlist', data })
}
/**删除绑定信息 */
export const delDeviceSimsApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/device-sims/delete', data })
}
/**获取绑定信息 */
export const getDeviceSimsBindApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/device-sims/getbind', data })
}
/**导出绑定信息 */
export const exportDeviceSimsApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/device-sims/export', data })
}
