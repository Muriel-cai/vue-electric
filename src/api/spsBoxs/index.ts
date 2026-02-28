import request from '@/config/axios'
/**获取电箱列表 */
export const getSpsBoxsListApi = (data: any) => {
  return request.post({ url: '/api/v1/basedata/sps-boxes/getlist', data })
}

/**添加电箱 */
export const addSpsBoxsApi = (data: any) => {
  return request.post({ url: '/api/v1/basedata/sps-boxes/add', data })
}

/**修改电箱 */
export const updateSpsBoxsApi = (data: any) => {
  return request.post({ url: '/api/v1/basedata/sps-boxes/update', data })
}

/**删除电箱 */
export const delSpsBoxsApi = (data: any) => {
  return request.post({ url: '/api/v1/basedata/sps-boxes/delete', data })
}

/**获取电箱信息 */
export const getSpsBoxslApi = (data) => {
  return request.post({ url: '/api/v1/basedata/sps-boxes/getbox', data })
}
/**获取电箱线路信息 */
export const getSpsBoxsGetlinesApi = (data) => {
  return request.post({ url: '/api/v1/basedata/sps-boxes/getlines', data })
}
