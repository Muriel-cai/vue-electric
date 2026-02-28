import request from '@/config/axios'
/**电量统计 */
/**电量统计 -- 电量按年统计 */
export const getPowerYearStatApi = (data: any) => {
  return request.post<DepartmentListResponse>({ url: '/api/v1/datastat/poweryearstat', data })
}
/**电量统计 -- 电量按月统计 */
export const getPowerMonthStatApi = (data: any) => {
  return request.post<DepartmentListResponse>({ url: '/api/v1/datastat/powermonthstat', data })
}
/**电量统计 -- 电量按日统计 */
export const getPowerDayStatApi = (data: any) => {
  return request.post<DepartmentListResponse>({ url: '/api/v1/datastat/powerdaystat', data })
}

/** 维护统计 */
/** 维护统计 -- 按年统计 */
export const getMaintainYearStatApi = (data: any) => {
  return request.post<DepartmentListResponse>({ url: '/api/v1/datastat/maintainyearstat', data })
}
/** 维护统计 -- 按月统计 */
export const getMaintainMonthStatApi = (data: any) => {
  return request.post<DepartmentListResponse>({ url: '/api/v1/datastat/maintainmonthstat', data })
}
/** 维护统计 -- 按日统计 */
export const getMaintainDayStatApi = (data: any) => {
  return request.post<DepartmentListResponse>({ url: '/api/v1/datastat/maintaindaystat', data })
}
