<script setup lang="ts">
import { computed, ref, onMounted, nextTick } from 'vue'
import { useAppStore } from '@/store/modules/app'
import { ConfigGlobal } from '@/components/ConfigGlobal'
import { isDark } from '@/utils/is'
import { useDesign } from '@/hooks/web/useDesign'
import { useStorage } from '@/hooks/web/useStorage'
import { ElButton } from 'element-plus'
// import { Close } from '@element-plus/icons-vue'
import audioSrc from './assets/video/pelic.f8266447.mp3'
const { getPrefixCls } = useDesign()

const prefixCls = getPrefixCls('app')

const appStore = useAppStore()

const currentSize = computed(() => appStore.getCurrentSize)

const greyMode = computed(() => appStore.getGreyMode)

const { getStorage } = useStorage()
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

const dialogShow = ref(false)
// let musicSrc = ref('') //当前选中音频文件的路径
// let isPlay = ref(false) //当前音频是否在播放
// const audio = ref(null)
onMounted(() => {
  // handlePlayMusic()
  // console.log(audio.value, '=--=', audio)
  // if (audio.value) {
  //   // 模拟用户点击事件
  //   nextTick(() => {
  //     audio.value.play()
  //   })
  // }
})
// const handlePlayMusic = () => {
//   // path是列表中某项的音频路径
//   let platout = setTimeout(() => {
//     let dom = audio.value
//     console.log(dom, '=--=', audio)
//     nextTick(() => {
//       audio.value.play()
//     })
//     isPlay.value = true
//     clearTimeout(platout)
//   }, 300)
// }
// // 关闭音频
// const handleCloseMusic = () => {
//   let dom = audio.value
//   dom.pause()
//   isPlay.value = false
//   musicSrc.value = ''
// }
</script>

<template>
  <ConfigGlobal :size="currentSize">
    <RouterView :class="greyMode ? `${prefixCls}-grey-mode` : ''" />
  </ConfigGlobal>
  <div v-if="dialogShow" class="dialogPolice">
    <div class="policeBox">
      <audio ref="audio" id="audio" :src="audioSrc" autoplay muted style="display: none"> </audio>
    </div>
  </div>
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
