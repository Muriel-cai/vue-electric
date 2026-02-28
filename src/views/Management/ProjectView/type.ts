// 类型定义 - 新增：强类型约束
interface ProjectInfo {
  id?: number
  name: string
  status: number
  prj_manager: string
  prj_tel: string
  province_code: number
  province_name: string
  city_code: number
  city_name: string
  district_code: number
  district_name: string
  address: string
  remark: string
}

interface SearchParams {
  name: string
  page: number
  page_size: number
}
