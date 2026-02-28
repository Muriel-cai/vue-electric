<template>
  <el-dialog
    v-model="dialogVisible"
    title="新告警通知"
    :close-on-click-modal="false"
    :show-close="true"
    :destroy-on-close="true"
    width="461px"
    @close="handleClose"
    class="alarmDialog"
    draggable
  >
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
        <p><span class="label">位置：</span>{{ alarmInfo.location }}</p>
        <p v-if="alarmInfo?.time">
          <span class="label">时间：</span>
          {{ formatTime(alarmInfo.time, 'yyyy-MM-dd HH:mm:ss') }}
        </p>
      </div>
    </div>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, defineProps, computed, watch, inject, onMounted, onUnmounted } from 'vue'
import { ElMessage, ElDialog } from 'element-plus'
import { wsKey, GlobalWebSocket } from '@/utils/websocket'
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
// const visible = ref(true)
// const alarmInfo = ref<any | null>(null)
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

// // 显示告警
// const showAlarm = (info) => {
//   alarmInfo.value = info
//   visible.value = true
//   playAlarmSound() // 播放提示音
// }

// // 播放告警声音
// const playAlarmSound = () => {
//   if (!audio.value) initAudio()
//   audio.value?.play().catch((err) => {
//     console.warn('告警提示音播放失败:', err)
//   })
// }

// // // 获取级别文本
// // const getLevelText = (level: AlarmLevel) => {
// //   const levelMap = {
// //     1: '紧急',
// //     2: '重要',
// //     3: '一般'
// //   }
// //   return levelMap[level] || '未知'
// // }

// // 获取级别颜色
// const getLevelColor = computed(() => {
//   const colorMap = {
//     1: '#f56c6c', // 紧急-红色
//     2: '#e6a23c', // 重要-橙色
//     3: '#67c23a' // 一般-绿色
//   }
//   return colorMap[alarmInfo.value?.level as AlarmLevel] || '#409eff'
// })
// // 确认按钮处理
// const handleConfirm = () => {
//   visible.value = false
//   alarmInfo.value = null
// }

// // 处理按钮处理
// const handleProcess = () => {
//   if (alarmInfo.value && props.onProcess) {
//     props.onProcess(alarmInfo.value)
//   }
//   handleConfirm()
// }

// // 监听可见性变化
// watch(visible, (newVal) => {
//   if (!newVal) {
//     console.log('visible.value---newVal', visible.value, newVal)
//     // audio.value?.pause()
//     // audio.value?.currentTime = 0
//   }
// })

// // 暴露方法
// defineExpose({
//   showAlarm
// })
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
