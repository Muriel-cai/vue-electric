<template>
  <div>
    <div v-if="isList">
      <DeviceView ref="DeviceViews" @setview="setview" />
    </div>
    <div v-else>
      <Details
        ref="detail"
        @setview="setview"
        :deviceId="deviceId"
        :boxCode="boxCode"
        :gwCode="gwCode"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { ElTabs, ElTabPane } from 'element-plus'
import DeviceView from './pages/deviceView.vue'
import Details from './pages/Details.vue'
const isList = ref(true)
const DeviceViews = ref(null)
const detail = ref(null)
const deviceId = ref()
const boxCode = ref()
const gwCode = ref() //网关编码 线路开合闸以及阈值设置都是必须的
onMounted(() => {})
const setview = (data) => {
  // if (id) {
  //   deviceId.value = id
  // }
  isList.value = !isList.value
  // console.log('==22556', paramData)
  if (data) {
    console.log(data, '=setview')
    deviceId.value = data.id
    boxCode.value = data.code
    gwCode.value = data.gw_code
  }
}
</script>

<style lang="less" scoped></style>
