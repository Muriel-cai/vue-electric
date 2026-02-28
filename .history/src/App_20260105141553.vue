<script setup lang="ts">
import { computed, ref, onMounted, nextTick, onUnmounted, watch, provide } from 'vue'
import { useAppStore } from '@/store/modules/app'
import { ConfigGlobal } from '@/components/ConfigGlobal'
import { isDark } from '@/utils/is'
import { useDesign } from '@/hooks/web/useDesign'
import { useStorage } from '@/hooks/web/useStorage'
import { ElButton } from 'element-plus'
import AlarmDialog from '@/views/components/AlarmDialog.vue'
import { GlobalWebSocket, wsKey } from '@/utils/websocket'
const { getPrefixCls } = useDesign()

const prefixCls = getPrefixCls('app')

const appStore = useAppStore()

const currentSize = computed(() => appStore.getCurrentSize)

const greyMode = computed(() => appStore.getGreyMode)

const { getStorage } = useStorage()
const projectCode = computed(() => appStore.getProjectCode)
const isVisible = computed(() => appStore.getIsVisible)
// 从localStorage获取token（响应式，token变化时能触发监听）
const token = ref(localStorage.getItem('token') || '')
// 根据浏览器当前主题设置系统主题色
const setDefaultTheme = () => {
  if (getStorage('isDark') !== null) {
    appStore.setIsDark(getStorage('isDark'))
    return
  }
  const isDarkTheme = isDark()
  appStore.setIsDark(isDarkTheme)
}

setDefaultTheme()
const alarmDialogRef = ref<any>(null)
// 1. 监听localStorage中token的变化（比如登录/登出后token更新）
const handleStorageChange = (e: StorageEvent) => {
  if (e.key === 'token') {
    token.value = e.newValue || ''
  }
}
window.addEventListener('storage', handleStorageChange)
const wsInstance = ref<GlobalWebSocket | null>(null)
// 初始化WS实例（先创建实例，后续按需连接）
wsInstance.value = new GlobalWebSocket('') // 临时空地址，连接前会重新拼接

const getWsFullUrl = () => {
  if (!token.value || !projectCode.value) return '' // 缺少任一值，返回空地址
  // 基础地址：开发环境用 Vite 代理，生产环境用正式地址
  const baseUrl = import.meta.env.DEV ? `/ws-proxy/api/v1/ws/alarms` : import.meta.env.VITE_WS_URL
  return token.value ? `${baseUrl}?token=${token.value}` : baseUrl
}
// 3. 全局注册：通过 provide 暴露实例，任意组件可 inject 获取
provide(wsKey, wsInstance)
onMounted(() => {
  // if (alarmDialogRef.value) {
  //   alarmService.registerAlarmDialog(alarmDialogRef.value)
  // }
  // 启动 WS 连接
  console.log('token.value-----------app==============', token.value)
  if (token.value) {
    debugger
    wsInstance.value.connect()
  }
  console.log('projectCode-----------', projectCode.value, isVisible.value)
})

onUnmounted(() => {
  // 应用卸载时销毁 WS 连接
  window.removeEventListener('storage', handleStorageChange)
  wsInstance.value.close()
})
</script>

<template>
  <ConfigGlobal :size="currentSize">
    <RouterView :class="greyMode ? `${prefixCls}-grey-mode` : ''" />
  </ConfigGlobal>
  <AlarmDialog ref="alarmDialogRef" />
</template>
<style lang="less">
@prefix-cls: ~'@{namespace}-app';

.size {
  width: 100%;
  height: 100%;
}

html,
body {
  padding: 0 !important;
  margin: 0;
  overflow: hidden;
  .size;

  #app {
    .size;
  }
}

.@{prefix-cls}-grey-mode {
  filter: grayscale(100%);
}
.dialogPolice {
  position: absolute;
  z-index: 5;
  background-image: url(assets/imgs/alarm_beg.png);
  width: 785px;
  height: 421px;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  .policeBox {
    position: relative;
    width: 100%;
    height: 100%;
    .iconClose {
      position: absolute;
      display: inline-block;
      width: 20px;
      height: 20px;
      right: 17px;
      top: 17px;
      cursor: pointer;
    }
  }
}
</style>
