<template>
  <div>
    <div v-if="isList">
      <DeviceView ref="DeviceViews" @setview="setview" />
    </div>
    <div v-else>
      <Details ref="detail" @setview="setview" :deviceId="deviceId" />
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
onMounted(() => {})
const setview = (id) => {
  if (id) {
    deviceId.value = id
  }
  isList.value = !isList.value
  // console.log('==22556', paramData)
}
</script>

<style lang="less" scoped></style>
