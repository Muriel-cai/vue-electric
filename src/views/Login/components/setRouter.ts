import { Layout } from '@/utils/routerHelper' // 复用项目已有的 Layout 导入
/**
 * 通用路由生成方法：生成与 /safety 格式一致的路由配置
 * @param config - 路由核心配置（传入必要参数即可自动生成标准路由）
 * @returns 标准格式的 AppRouteRecordRaw 路由
 * 备注: 子菜单的path 不能添加 / 前缀
 */
export function transformToStandardRoute(config: {
  // 父路由基础配置
  path: string // 父路由路径（如 '/safety'、'/authorization'）
  menu_name: string // 父路由名称（如 'Safety'、'Authorization'）
  title: string | (() => string) // 父菜单标题（支持国际化函数，如 t('router.safety')）
  icon: string // 父菜单图标（如 'ant-design:appstore-outlined'）
  meta: string
  component_url: string
  // 父路由默认重定向（默认重定向到第一个子路由的完整路径）
  redirect_url?: string
  // 子路由列表（核心配置，每个子路由对齐 /safety 的子路由格式）
  children: Array<{
    path: string // 子路由相对路径（如 'eqMonitoring'）
    menu_name: string // 子路由名称（如 'EqMonitoring'，首字母大写规范）
    component_url: string // 子组件路径（如 '@/views/safety/EqMonitoring/index.vue'）
    title: string | (() => string)
    meta: string
  }>
}) {
  // 1. 处理父路由默认重定向：默认指向第一个子路由（如 '/safety/EqMonitoring'）
  // console.log(config.redirect_url, '===jjkjkl')
  const defaultRedirect =
    config.redirect_url.trim().length != 0
      ? config.redirect_url
      : `${config.path}${config.component_url}${config.children[0]?.path}`
  // console.log(defaultRedirect, '===defaultRedirect')
  // 2. 处理子路由：统一格式（对齐 /safety 的子路由结构）
  const standardChildren = []
  config.children.forEach((child) => {
    const standardChild = {
      path: child.path.includes('/') ? child.path.replace(/\//g, '') : child.path, // 子路由相对路径（如 'user'，最终完整路径：父路由path + '/' + 此path）
      name: child.menu_name.charAt(0).toUpperCase() + child.menu_name.slice(1), // 子路由名称（建议首字母大写，如 'User'，保持统一规范）
      // 5. 动态导入组件（加 /* @vite-ignore */ 仅在路径无法静态分析时用，此处无需）
      component: child.component_url, //import(`@/${child.component_url}` /* @vite-ignore */),  //
      meta: {
        // 5.1 处理标题：支持国际化函数（如 () => t('router.user')）或普通字符串
        title: typeof child.title === 'function' ? child.title() : child.title || child.name,
        // 5.2 默认配置：noCache=true（同 /safety 子路由，避免页面缓存）
        noCache: child.meta?.noCache ?? false,
        affix: false,
        // 5.3 合并原始 meta（如 icon、hidden 等，用户自定义优先）
        ...child.meta
      }
    }
    // 7. 将标准子路由添加到数组（避免覆盖变量，实现“收集所有子路由”）
    standardChildren.push(standardChild)
  })
  // console.log(standardChildren, '==standardChildren')
  // 3. 构建标准父路由（完全对齐 /safety 的结构）
  return {
    path: config.path, // 父路由路径（如 '/safety'）
    component: config.component_url, //`${config.children[0]?.component_url}`, // 绑定 Layout 组件（同 /safety 的 component: Layout）
    redirect: defaultRedirect, // 父路由重定向（同 /safety 的 '/safety/EqMonitoring/index'）
    name: config.menu_name.charAt(0).toUpperCase() + config.menu_name.slice(1), // 父路由名称（如 'Safety'）
    meta: {
      // 父路由 meta 默认值：alwaysShow=true（同 /safety 的 meta 配置）
      alwaysShow: true,
      // 处理标题国际化
      title: typeof config.title === 'function' ? config.title() : config.title,
      icon: config.icon, // 父菜单图标（同 /safety 的 'ant-design:appstore-outlined'）
      ...config.meta // 合并用户自定义父路由 meta 字段
    },
    children: standardChildren // 注入标准子路由
  }
}
