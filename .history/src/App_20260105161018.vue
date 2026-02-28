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
const token = computed(() => appStore.getLoginToken)
const { getStorage } = useStorage()
const projectCode = computed(() => appStore.getProjectCode)
const isVisible = computed(() => appStore.getIsVisible)
// 从localStorage获取token（响应式，token变化时能触发监听）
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
// 3. 监听 localStorage 中 token 的变化（应对其他页面修改 token 的场景，如登录/登出）
const handleStorageChange = (e: StorageEvent) => {
  if (e.key === 'token') {
    token.value = e.newValue || ''
  }
}
window.addEventListener('storage', handleStorageChange)
const getWsFullUrl = () => {
  if (!token.value) return '' // 缺少任一值，返回空地址
  const baseUrl = import.meta.env.DEV ? `/ws-proxy/api/v1/ws/alarms` : import.meta.env.VITE_WS_URL
  console.log(token.value, 'baseUrl-----------', `${baseUrl}?token=${token.value}`)
  return token.value ? `ws://116.62.111.149:15080/api/v1/ws/alarms?token=${token.value}` : baseUrl
  
  // return token.value ? `${baseUrl}?token=${token.value}` : baseUrl
}
const wsInstance = new GlobalWebSocket(getWsFullUrl())
watch(
  [() => token.value, () => isVisible.value],
  ([newToken, newisVisible], [oldToken, oldisVisible]) => {
    console.log('触发 WS 重连原因：', {
      token: `${oldToken} → ${newToken}`,
      isVisible: `${oldisVisible} → ${newisVisible}`
    })
    const newUrl = getWsFullUrl()
    console.log('newUrl-----------', newUrl)
    wsInstance.updateUrl(newUrl) // 关键：变化后调用重连
  },
  // () => token.value,
  // (newToken, oldToken) => {
  //   console.log('token 发生变化:', oldToken, '→', newToken)
  //   const newUrl = getWsFullUrl()
  //   console.log('newUrl-----------', newUrl)
  //   wsInstance.updateUrl(newUrl) // 关键：变化后调用重连
  // },
  // 配置：深度监听（因为 localStorage 是对象）
  { immediate: true, deep: true }
)
provide(wsKey, wsInstance)
onMounted(() => {
  // if (alarmDialogRef.value) {
  //   alarmService.registerAlarmDialog(alarmDialogRef.value)
  // }
  // 启动 WS 连接
  console.log('token.value-----------app==============', token)
  wsInstance.connect()
  console.log('projectCode-----------', projectCode.value, isVisible.value)
})

onUnmounted(() => {
  // 应用卸载时销毁 WS 连接
  window.removeEventListener('storage', handleStorageChange)
  wsInstance.close()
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
