// 工具函数：平级菜单数组 -> 嵌套路由数组（支持两级，可扩展多级）
export const flattenToNestedRoutes = (flatRoutes) => {
  // 1. 先将平级数组转为 “menu_id -> 路由对象” 的映射表，方便快速查找
  console.log(flatRoutes, '==flatRoutes')
  const routeMap = flatRoutes.reduce((map, route) => {
    map[route.menu_id] = { ...route, children: [] } // 初始化 Children 为空数组
    return map
  }, {})

  // 2. 筛选一级菜单（parent_id:0），并为其匹配二级菜单
  const nestedRoutes = []
  for (const route of flatRoutes) {
    if (route.parent_id == 0) {
      // 一级菜单：查找所有 parent_id = 当前 menu_id 的二级菜单
      const children = flatRoutes.filter((child) => child.parent_id === route.menu_id)
      // 将二级菜单添加到一级菜单的 Children 中
      routeMap[route.menu_id].children = children.map((child) => routeMap[child.menu_id])
      // 将一级菜单加入嵌套数组
      nestedRoutes.push(routeMap[route.menu_id])
    }
  }
  console.log(nestedRoutes, '==nestedRoutes')
  return nestedRoutes
}
