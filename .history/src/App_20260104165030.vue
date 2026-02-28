<script setup lang="ts">
import { computed, ref, onMounted, nextTick } from 'vue'
import { useAppStore } from '@/store/modules/app'
import { ConfigGlobal } from '@/components/ConfigGlobal'
import { isDark } from '@/utils/is'
import { useDesign } from '@/hooks/web/useDesign'
import { useStorage } from '@/hooks/web/useStorage'
import { ElButton } from 'element-plus'
import AlarmDialog from '@/views/components/AlarmDialog.vue'
import { GlobalWebSocket, wsKey } from "@/utils/websocket";
const { getPrefixCls } = useDesign()

const prefixCls = getPrefixCls('app')

const appStore = useAppStore()

const currentSize = computed(() => appStore.getCurrentSize)

const greyMode = computed(() => appStore.getGreyMode)

const { getStorage } = useStorage()
const projectCode = computed(() => appStore.getProjectCode)
const isVisible = computed(() => appStore.getIsVisible)
// 根据浏览器当前主题设置系统主题色
const setDefaultTheme = () => {
  if (getStorage('isDark') !== null) {
    appStore.setIsDark(getStorage('isDark'))
    return
  }
  const isDarkTheme = isDark()
  appStore.setIsDark(isDarkTheme)
}
const alarmDialogRef = ref<any>(null)
setDefaultTheme()
const getWsFullUrl = () => {
  // 基础地址：开发环境用 Vite 代理，生产环境用正式地址
  const baseUrl = import.meta.env.DEV
    ? `ws://${window.location.host}${import.meta.env.VITE_WS_PROXY_PREFIX}`
    : import.meta.env.VITE_WS_PROD_URL;

  // 从 localStorage 获取 Token（登录后存储）
  const token = localStorage.getItem("token");
  
  // 拼接 Token 参数：无 Token 则返回基础地址
  return token ? `${baseUrl}?token=${encodeURIComponent(token)}` : baseUrl;
};
onMounted(() => {
  // if (alarmDialogRef.value) {
  //   alarmService.registerAlarmDialog(alarmDialogRef.value)
  // }
  console.log('projectCode-----------', projectCode.value, isVisible.value)
})
// 模拟触发告警
const handleSimulateAlarm = () => {
  alarmService.simulateAlarm()
}

// 处理告警
const handleAlarmProcess = (info: any) => {
  console.log('处理告警:', info)
  // 这里可以添加处理告警的逻辑，如发送处理请求到后端等
  ElMessage.success(`已处理【${info.content}】告警`)
}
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
