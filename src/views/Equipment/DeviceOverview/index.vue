<template>
  <div>
    <div v-if="isList">
      <DeviceView ref="DeviceViews" @setview="setview" />
    </div>
    <div v-else>
      <Details ref="detail" @setview="setview" :deviceId="deviceId" :paramData="paramData" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
// import { ElTabs, ElTabPane } from 'element-plus'
import DeviceView from './pages/DeviceView.vue'
import Details from './pages/Details.vue'
const isList = ref(true)
const DeviceViews = ref(null)
const detail = ref(null)
const deviceId = ref()
const paramData = ref()
onMounted(() => {})
const setview = (obj) => {
  if (obj) {
    deviceId.value = obj.deviceId
    paramData.value = obj
  }
  isList.value = !isList.value
}
</script>

<style lang="less" scoped></style>
