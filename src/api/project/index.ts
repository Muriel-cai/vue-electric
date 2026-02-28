import request from '@/config/axios'
/**获取项目信息 */
export const getProjectListApi = (data: any) => {
  return request.post({ url: '/api/v1/basedata/projects/getlist', data })
}

/**添加项目 */
export const addProjectApi = (data: any) => {
  return request.post({ url: '/api/v1/basedata/projects/add', data })
}

/**修改项目 */
export const updateProjectApi = (data: any) => {
  return request.post({ url: '/api/v1/basedata/projects/update', data })
}

/**删除项目 */
export const delProjectApi = (data: any) => {
  return request.post({ url: '/api/v1/basedata/projects/delete', data })
}

/**获取项目详情 */
export const getProdetailApi = (data) => {
  return request.post({ url: '/api/v1/basedata/projects/getproject', data })
}

/**项目组接口 */

/**获取项目组信息 */
export const getProjectGroupsListApi = (data: any) => {
  return request.post({ url: '/api/v1/basedata/project-groups/getlisttreebypage', data })
}
/**获取项目组子集信息 */
export const getProjectGroupsSubtreeApi = (data: any) => {
  return request.post({ url: '/api/v1/basedata/project-groups/subtree', data })
}

/**添加项目组信息 */
export const addProjectGroupsApi = (data: any) => {
  return request.post({ url: '/api/v1/basedata/project-groups/add', data })
}

/**修改项目组信息 */
export const updateProjectGroupsApi = (data: any) => {
  return request.post({ url: '/api/v1/basedata/project-groups/update', data })
}

/**删除项目组信息 */
export const delProjectGroupsApi = (data: any) => {
  return request.post({ url: '/api/v1/basedata/project-groups/delete', data })
}

/**获取项目组树 */
export const getProjectGroupsTreeApi = (data: any) => {
  return request.post({ url: '/api/v1/basedata/project-groups/tree', data })
}

/**获取项目组信息 */
export const getProjectGroupsInfoApi = (data: any) => {
  return request.post({ url: '/api/v1/basedata/project-groups/getgroup', data })
}

/**获取项目组项目列表 */
export const getProjectGroupsProjectsApi = (data: any) => {
  return request.post({ url: '/api/v1/basedata/project-groups/getgetprojects', data })
}

/**项目组项目列表 */
export const saveProjectGroupsProjectsApi = (data: any) => {
  return request.post({ url: '/api/v1/basedata/project-groups/saveprojects', data })
}
/**获取项目选择列表 */
export const getProjectSelectApi = (): Promise<IResponse> => {
  return request.post({ url: '/api/v1/basedata/projects/selectlist' })
}
/**获取项目电箱列表 */
export const getProBoxsListApi = (data: any) => {
  return request.post({ url: '/api/v1/basedata/projects/getboxlist', data })
}
