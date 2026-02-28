<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted, watch, provide } from 'vue'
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

// 1. 状态计算（保持不变）
const currentSize = computed(() => appStore.getCurrentSize)
const greyMode = computed(() => appStore.getGreyMode)
const { getStorage, setStorage } = useStorage() // 补充 setStorage（如需修改 token）
const projectCode = computed(() => appStore.getProjectCode)
const token = computed(() => appStore.getLoginToken)
// 2. 修复：将 token 改为响应式 ref（确保 watch 能监听到变化）

// 3. 监听 localStorage 中 token 的变化（应对其他页面修改 token 的场景，如登录/登出）
const handleStorageChange = (e: StorageEvent) => {
  if (e.key === 'token') {
    token.value = e.newValue || ''
  }
}
window.addEventListener('storage', handleStorageChange)
const getWsFullUrl = () => {
  if (!token.value) return ''
  const baseUrl = import.meta.env.DEV ? `/ws-proxy/api/v1/ws/alarms` : import.meta.env.VITE_WS_URL
  // 拼接两个关键参数（后端需支持接收这两个参数鉴权/筛选）
  return `${baseUrl}?token=${token.value}`
}

// 5. 初始化 WS 实例（非 ref，直接创建）
const wsInstance = new GlobalWebSocket('') // 初始空地址，后续动态更新

// 6. 修复：封装 WS 重连方法（避免重复代码）
const reconnectWs = () => {
  const validUrl = getWsFullUrl()
  if (!validUrl) {
    console.warn('WS 连接跳过：token 缺失')
    // 若地址无效，关闭现有连接（避免空连接占用资源）
    if (wsInstance.readyState !== WebSocket.CLOSED) {
      wsInstance.close()
    }
    return
  }

  // 先关闭旧连接（避免重复连接）
  if (wsInstance.readyState === WebSocket.OPEN || wsInstance.readyState === WebSocket.CONNECTING) {
    wsInstance.close()
  }
  wsInstance.offMessage(handleWsMessage)
  // 更新地址并重新连接
  wsInstance.updateUrl(validUrl) // 需确保 GlobalWebSocket 有 updateUrl 方法
  wsInstance.connect()
  // 重新绑定消息监听
  wsInstance.onMessage(handleWsMessage)
  console.log('WS 连接启动/重启，地址：', validUrl)
}
// 3. 核心：WebSocket 消息处理函数
const handleWsMessage = (data) => {
  console.log('收到原始消息：', data)
  try {
    // 解析后端推送的消息（根据实际格式调整）
    const alarmData = JSON.parse(data)
    console.log('收到告警消息：', alarmData)
    // 触发告警弹窗显示（需确保AlarmDialog组件暴露了open方法）
    if (alarmDialogRef.value) {
      // 传递告警数据给弹窗，格式根据弹窗组件需求调整
      nextTick(() => {
        alarmDialogRef.value.setDialog()
      })
      // alarmDialogRef.value.open(alarmData)
    }
  } catch (error) {
    console.error('解析告警消息失败：', error)
  }
}

// 7. 修复：watch 监听 token 变化，调用 reconnectWs 重连
watch(
  () => token.value,
  (newToken, oldToken) => {
    console.log('token 发生变化:', oldToken, '→', newToken)
    if (newToken) {
      const newUrl = getWsFullUrl()
      console.log('newUrl-----------', newUrl)
      // wsInstance.updateUrl(newUrl) // 关键：变化后调用重连
      reconnectWs()
    } else if (!newToken) {
      wsInstance.close()
      wsInstance.offMessage(handleWsMessage)
    }
  },
  { immediate: true, deep: true } // immediate：初始化立即执行；deep：确保对象变化能被监听
)

// 8. 全局注入 WS 实例（保持不变）
provide(wsKey, wsInstance)

// 原有：设置默认主题（保持不变）
const setDefaultTheme = () => {
  if (getStorage('isDark') !== null) {
    appStore.setIsDark(getStorage('isDark'))
    return
  }
  const isDarkTheme = isDark()
  appStore.setIsDark(isDarkTheme)
}
setDefaultTheme()

// 告警弹窗 ref（保持不变）
const alarmDialogRef = ref<any>(null)

onMounted(() => {
  console.log('初始 token：', token.value)
  reconnectWs()
})

onUnmounted(() => {
  // 9. 修复：移除 storage 监听 + 关闭 WS 连接（无 value 属性）
  window.removeEventListener('storage', handleStorageChange)
  wsInstance.offMessage(handleWsMessage) // 移除消息监听
  if (wsInstance.readyState !== WebSocket.CLOSED) {
    wsInstance.close()
    console.log('WS 连接已关闭（组件卸载）')
  }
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
