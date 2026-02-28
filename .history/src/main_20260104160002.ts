// 引入windi css
import '@/plugins/unocss'

// 导入全局的svg图标
import '@/plugins/svgIcon'
import '@/assets/icon/iconfont.css'
import '@/assets/icon/iconfont.js'
// 引入全局字体
import '@/assets/style/font.css'

// 初始化多语言
import { setupI18n } from '@/plugins/vueI18n'

// 引入状态管理
import { setupStore, useAppStore } from '@/store'
// const appStore = useAppStore()
// 全局组件
import { setupGlobCom } from '@/components'

// 引入element-plus
import { setupElementPlus } from '@/plugins/elementPlus'

// 引入全局样式
import '@/styles/index.less'

import 'element-plus/theme-chalk/dark/css-vars.css'
import './styles/dark/css-vars.css'
// 引入动画
import '@/plugins/animate.css'

// 路由
import { setupRouter } from './router'

// 权限 以及Table 自适应高度
import { setupPermission, setTableHeis } from './directives'

import { createApp } from 'vue'

import App from './App.vue'
import './permission'
// 自定义 table 自适应高度
// 引入websocket
import { globalWs, wsKey } from "@/utils/websocket";

//引入地图组件vue-amap
// import App from './App.vue'
// Vue.use(VueAMap)
import VueAMap, { initAMapApiLoader } from '@vuemap/vue-amap'
// import VueAMapLoca from '@vuemap/vue-amap-loca';
// import VueAMapExtra from '@vuemap/vue-amap-extra';
import '@vuemap/vue-amap/dist/style.css'
initAMapApiLoader({
  key: 'fe7518412f1cccc4d297baadb0069c2f',
  securityJsCode: 'de8bf48c3167e57fd2c4aac932549c08', // 新版key需要配合安全密钥使用
  version: '2.0', //版本
  plugins: [
    // "AMap.Autocomplete", //输入提示插件
    'AMap.Scale', //右下角缩略图插件 比例尺
    'AMap.Marker', //
    'AMap.OverView', //地图鹰眼插件
    'AMap.ToolBar', //地图工具条
    'AMap.MapType', //类别切换控件，实现默认图层与卫星图、实施交通图层之间切换的控制
    'AMap.PolyEditor', //编辑 折线多，边形
    'AMap.CircleEditor', //圆形编辑器插件
    'AMap.Geocoder',
    'AMap.MouseTool',
    'AMap.Geolocation' //定位控件，用来获取和展示用户主机所在的经纬度位置
  ]
  //Loca:{
  //  version: '2.0.0'
  //} // 如果需要使用loca组件库，需要加载Loca
})
// 创建实例
const setupAll = async () => {
  const app = createApp(App)

  await setupI18n(app)

  setupStore(app)

  setupGlobCom(app)

  setupElementPlus(app)

  setupRouter(app)

  setupPermission(app)
  setTableHeis(app)
  // VueAMap
  app.use(VueAMap)
  // Vue3 推荐：provide 实现全局注入
  app.provide(wsKey, globalWs);
  // 初始化 WS 连接
  globalWs.connect();
  // 配置并初始化WebSocket
  // setupWebSocket(app, import.meta.env.VITE_WS_URL, {
  //   onOpen: (event) => {
  //     console.log('WebSocket连接已建立', event)
  //   },
  //   onMessage: (event) => {
  //     console.log('收到消息:', event.data)
  //   },
  //   onError: (event) => {
  //     console.error('WebSocket错误:', event)
  //   },
  //   onClose: (event) => {
  //     console.log('WebSocket连接已关闭', event)
  //   }
  // })
  
  app.mount('#app')
}

setupAll()
