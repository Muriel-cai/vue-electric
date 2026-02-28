import request from '@/config/axios'
import {
  DepartmentListResponse,
  DepartmentUserParams,
  DepartmentUserResponse,
  UserSearchParams
} from './types'
/**获取组织机构 */
export const getDeptListApi = (data: any) => {
  return request.post<DepartmentListResponse>({ url: '/api/v1/admin/depts/getlist', data })
}
/**添加组织机构 */
export const addDeptApi = (data: DeptType): Promise<IResponse> => {
  return request.post({ url: '/api/v1/admin/depts/add', data })
}
/**删除组织机构 */
export const delDeptApi = (data: DeptType): Promise<IResponse> => {
  return request.post({ url: '/api/v1/admin/depts/delete', data })
}
/**更新修改组织机构 */
export const updateDeptApi = (data: DeptType): Promise<IResponse> => {
  return request.post({ url: '/api/v1/admin/depts/update', data })
}
/**获可选择组织机构 */
export const getDeptTreeApi = (): Promise<IResponse> => {
  return request.post({ url: '/api/v1/admin/depts/tree' })
}

/**用户信息接口 */
/**获取用户信息 */
export const getUserListApi = (data: UserSearchParams): Promise<IResponse> => {
  return request.post({ url: '/api/v1/admin/users/getlist', data })
}

/** 添加用户 */
export const addUserApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/users/add', data })
}

/** 修改用户 */
export const updateUserApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/users/update', data })
}

/** 删除用户 */
export const delUserApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/users/delete', data })
}
/**获取用户 */
export const getUserApi = (data: any): Promise<IResponse> => {
  return request.post({ url: '/api/v1/admin/users/getuser', data })
}

/**重置用户密码 */
export const resetUserPasswordApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/user/reset-password', data })
}

/**获取用户角色 */
export const getRolesApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/users/getroles', data })
}

/**添加用户角色 */
export const addRolesApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/users/addroles', data })
}

/**删除用户角色 */
export const deleteRolesApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/users/deleteroles', data })
}

/**获取用户项目 */
export const getUserProjectsApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/users/getprojects', data })
}

/**添加用户项目 */
export const addUserProjectsApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/users/addprojects', data })
}

/**删除用户项目 */
export const deleteUserProjectsApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/users/deleteprojects', data })
}

/**获取用户电箱 */
export const getUserBoxsApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/users/getboxes', data })
}

/**添加用户电箱 */
export const addUserBoxesApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/users/addboxes', data })
}

/**删除用户电箱 */
export const deleteUserBoxesApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/users/deleteboxes', data })
}

/**获取用户项目组列表 */
export const getUserProjectGroupsApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/users/getgroups', data })
}

/**添加用户项目组 */
export const addUserProjectGroupsApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/users/addgroups', data })
}

/**删除用户项目组 */
export const deleteUserProjectGroupsApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/users/deletegroups', data })
}

/**修改用户会话密码 */
export const updatePasswordApi = (data: any) => {
  return request.post({ url: '/api/v1/user/updatepassword', data })
}

/**禁止或恢复用户 */
export const enablestatusApi = (data: any) => {
  return request.post({ url: '/api/v1/user/enablestatus', data })
}

export const getUserByIdApi = (params: DepartmentUserParams) => {
  return request.get({ url: '/department/users', params })
}

export const deleteUserByIdApi = (ids: string[] | number[]) => {
  return request.post({ url: '/department/user/delete', data: { ids } })
}

export const saveUserApi = (data: any) => {
  return request.post({ url: '/department/user/save', data })
}

export const saveDepartmentApi = (data: any) => {
  return request.post({ url: '/department/save', data })
}

export const deleteDepartmentApi = (ids: string[] | number[]) => {
  return request.post({ url: '/department/delete', data: { ids } })
}

export const getDepartmentTableApi = (params: any) => {
  return request.get({ url: '/department/table/list', params })
}
/**获取部门简单列表 */
export const getDeptSimpleLisApi = (): Promise<IResponse> => {
  return request.post({ url: '/api/v1/admin/depts/simplelist' })
}
