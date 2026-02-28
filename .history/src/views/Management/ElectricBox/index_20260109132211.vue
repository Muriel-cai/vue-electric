<template>
  <div>
    <div v-if="isList">
      <DeviceView ref="DeviceViews" @setview="setview" />
    </div>
    <div v-else>
      <DeviceDetails ref="deviceDetail" :id="deviceId" :boxCode="boxCode" @setview="setview" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { ElTabs, ElTabPane } from 'element-plus'
import DeviceView from './pages/deviceView.vue'
// import Details from './pages/Details.vue'
import DeviceDetails from './pages/deviceDetails.vue'
const isList = ref(true)
const DeviceViews = ref(null)
const deviceDetail = ref(null)
const deviceId = ref()
const boxCode = ref('')
onMounted(() => {})
const setview = (data) => {
  console.log(data, '===iii', data.code)
  if (data.id) {
    deviceId.value = data.id
    boxCode.value = data.code
  }
  isList.value = !isList.value
  // console.log('==22556', paramData)
}
</script>
<style scoped lang="less"></style>
