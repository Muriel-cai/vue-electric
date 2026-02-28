import router from './router'
import { useAppStoreWithOut } from '@/store/modules/app'
import { useStorage } from '@/hooks/web/useStorage'
import type { RouteRecordRaw } from 'vue-router'
import { useTitle } from '@/hooks/web/useTitle'
import { useNProgress } from '@/hooks/web/useNProgress'
import { usePermissionStoreWithOut } from '@/store/modules/permission'
import { usePageLoading } from '@/hooks/web/usePageLoading'
import { ElMessage } from 'element-plus'

const permissionStore = usePermissionStoreWithOut()
const appStore = useAppStoreWithOut()
const { getStorage } = useStorage()
const { start, done } = useNProgress()
const { loadStart, loadDone } = usePageLoading()
const whiteList = ['/login'] // 不重定向白名单

router.beforeEach(async (to, from, next) => {
  start()
  loadStart()
  if (getStorage(appStore.getUserInfo)) {
    if (to.path === '/login') {
      // // 用户已登录但访问登录页，重定向到首页
      // const nextPath = from.query.redirect || '/'
      // // // 设置显示VisualScreen和要跳转的路由
      // appStore.setShowVisualScreen(true) //动态路由需要设置为true，否则会跳转到登录页
      // appStore.setNextRoute(nextPath as string)
      next({ path: '/' })
    } else {
      // debugger
      // console.log(permissionStore.getIsAddRouters, '==permissionStore.getIsAddRouters')
      if (permissionStore.getIsAddRouters) {
        next()
        return
      }

      // 开发者可根据实际情况进行修改
      const roleRouters = getStorage('roleRouters') || []
      if (roleRouters.length === 0) {
        ElMessage('用户没有配置权限模块信息')
        location.href = '/login'
        return
      }
      // 是否使用动态路由
      if (appStore.getDynamicRouter) {
        appStore.serverDynamicRouter
          ? await permissionStore.generateRoutes('server', roleRouters as AppCustomRouteRecordRaw[])
          : await permissionStore.generateRoutes('frontEnd', roleRouters as string[])
      } else {
        await permissionStore.generateRoutes('static')
      }

      permissionStore.getAddRouters.forEach((route) => {
        router.addRoute(route as unknown as RouteRecordRaw) // 动态添加可访问路由表
      })
      const redirectPath = from.query.redirect || to.path
      const redirect = decodeURIComponent(redirectPath as string)

      const nextData = to.path === redirect ? { ...to, replace: true } : { path: redirect }
      permissionStore.setIsAddRouters(true)
      next(nextData)
    }
  } else {
    if (whiteList.indexOf(to.path) !== -1) {
      next()
    } else {
      next(`/login?redirect=${to.path}`) // 否则全部重定向到登录页
    }
  }
})

router.afterEach((to) => {
  useTitle(to?.meta?.title as string)
  done() // 结束Progress
  loadDone()
})
