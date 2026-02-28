export interface UserSearchParams {
  real_name: string
  login_name: string
  dept_id: number | undefined
  state?: number | undefined
  pageIndex: number
  pageSize: number
}
