<template>
  <!-- <el-dialog
    v-model="dialogVisible"
    title="新告警通知"
    :close-on-click-modal="false"
    :show-close="true"
    :destroy-on-close="true"
    width="461px"
    @close="handleClose"
    class="alarmDialog"
    draggable
  > -->
  <!-- 音频播放标签：隐藏 DOM，自动播放 -->
  <!-- <audio ref="audioRef" :src="audioSrc" preload="auto" loop="false"> -->
  <div class="alarmBox" v-if="visible">
    <div class="alarmBox-con-top">
      <span class="alarmBox-con-top-close" @click="visible = false"></span>
    </div>
    <div class="alarmBox-con-closeBtn">稍后处理</div>
    <div class="alarmBox-con-title flex items-center justify-between">
      <p>开工大楼项目</p>
      <p class="color-f2">ID: 1221215645</p>
    </div>
    <div class="alarmBox-con-details">
      <div><span class="color-f8">某某设备</span> <span class="color-danger">异常分闸</span></div>
      <!-- <p><span class="label">位置：</span>{{ alarmInfo.location }}</p> -->
      <!-- <p v-if="alarmInfo?.time">
        <span class="label">时间：</span>
         {{ formatTime(alarmInfo.time, 'yyyy-MM-dd HH:mm:ss') }} 
      </p> -->
    </div>
  </div>
  <!-- </el-dialog> -->
</template>

<script setup lang="ts">
import { ref, defineProps, computed, watch, inject, onMounted, onUnmounted } from 'vue'
import { ElMessage, ElDialog } from 'element-plus'
import { wsKey } from '@/utils/websocket'
import { formatTime } from '@/utils' // 假设存在日期格式化工具
import audioSrc from '@/assets/video/alarm.mp3'
import alarmBg from '@/assets/imgs/alarmBg.png'
import alarmBtn from '@/assets/imgs/alarmBtn.png'
import alarmTitle from '@/assets/imgs/alarmTitle.png'
// 注入全局 WS 实例
// const globalWs = inject<GlobalWebSocket>(wsKey)
const globalWs = inject<Ref<GlobalWebSocket | null>>(wsKey)
// 响应式数据
const dialogVisible = ref(false)
const messageData = ref<any>({})
const audioRef = ref<HTMLAudioElement | null>(null) // 音频 DOM 引用
// 内部状态
const visible = ref(false)
const alarmInfo = ref<any | null>(null)
// const audio = ref<HTMLAudioElement | null>(null)
// 监听弹窗显示状态，自动播放/停止音频
watch(
  () => dialogVisible.value,
  (isVisible) => {
    if (isVisible && audioRef.value) {
      // 弹窗打开时播放警告声
      audioRef.value.play().catch((err) => {
        console.warn('音频播放失败（浏览器自动播放策略限制）:', err)
        ElMessage.warning('请手动点击页面以触发告警音效')
      })
    } else if (audioRef.value) {
      // 弹窗关闭时停止播放
      audioRef.value.pause()
      audioRef.value.currentTime = 0 // 重置播放进度
    }
  }
)
// 消息处理函数：收到 WS 消息时打开弹窗
const handleWsMessage = (data: any) => {
  // 可过滤仅告警类型消息才弹窗播放音效
  const alertTypes = ['DISINFECT_ALERT', 'DEVICE_ERROR']
  if (alertTypes.includes(data.type)) {
    messageData.value = data
    dialogVisible.value = true
    ElMessage.warning('收到消杀系统告警消息')
  }
}

// 关闭弹窗时清空数据
const handleClose = () => {
  messageData.value = {}
}

// 生命周期钩子
onMounted(() => {
  globalWs.value?.onMessage(handleWsMessage)
})

onUnmounted(() => {
  globalWs.value?.offMessage(handleWsMessage)
  // 组件卸载时停止音频
  if (audioRef.value) {
    audioRef.value.pause()
  }
})
const setDialog = async () => {
  visible.value = true
  console.log(props.paramData, '--props.paramData')
  extend(pageData, props.paramData)
  pageData.imgList = pageData.fault_imglist.split(',')
  // srcList.value = pageData.imgList.split(',')
}

defineExpose({ setDialog })
</script>

<style scoped lang="less">
.alarmBox {
  position: absolute;
  width: 461px;
  height: 335px;
  background: url('@/assets/imgs/alarmBg.png') no-repeat center center;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  &-con {
    position: relative;
    padding: 0px;
    width: 100%;
    height: 100%;
    &-top {
      position: relative;
      width: 100%;
      height: 50px;
      &-close {
        position: absolute;
        top: 20px;
        right: 10px;
        width: 20px;
        height: 20px;
        background: pink;
        cursor: pointer;
      }
    }
    &-closeBtn {
      position: absolute;
      width: 102px;
      height: 30px;
      background: url('@/assets/imgs/alarmBtn.png') no-repeat center center;
      text-align: center;
      bottom: 30px;
      right: 50%;
      transform: translateX(50%);
      cursor: pointer;
      line-height: 30px;
    }
    &-title {
      height: 33px;
      line-height: 33px;
      font-size: 16px;
      background: url('@/assets/imgs/alarmTitle.png') no-repeat center center;
      padding: 0px 30px;
      margin-top: 10px;
    }
    &-details {
      position: relative;
      height: auto;
      padding: 10px 30px;
    }
  }
}
.alarm-details {
  padding: 0 4px;
}
/* 隐藏音频标签 */
:deep(audio) {
  display: none;
}
.label {
  color: #606266;
}
.color-f2 {
  color: #ffc2c2;
}
.color-f8 {
  color: #ffac08;
}
.color-danger {
  color: #f00;
}
</style>
