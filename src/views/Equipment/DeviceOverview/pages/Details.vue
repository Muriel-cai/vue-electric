<template>
  <div>
    <div class="topBack relative bg-[var(--conteng-bg-color)]">
      <span @click="backList" class="cursor-pointer flex items-center">
        <el-icon class="mr-5px"><Back /></el-icon> 设备列表</span
      >
    </div>
    <el-tabs class="details-tabs" v-model="activeName" style="padding-top: 36px">
      <el-tab-pane label="设备详情" name="deviceDetail" lazy>
        <DeviceDetails
          ref="deviceDetailRef"
          :deviceId="props.deviceId"
          :paramData="props.paramData"
        />
      </el-tab-pane>
      <el-tab-pane label="线路24小时信息" name="gettrend" lazy>
        <Gettrends ref="gettrendRef" :deviceId="props.deviceId" :paramData="props.paramData" />
      </el-tab-pane>
      <el-tab-pane label="阈值设置" name="threshold" lazy>
        <Threshold ref="thresholdRef" @refresh="refreshThreshold" :deviceId="props.deviceId" />
      </el-tab-pane>
      <el-tab-pane label="定时配置" name="timing" lazy>
        <Timing ref="timingRef" :deviceId="props.deviceId" />
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, nextTick, defineEmits } from 'vue'
import { ElTabs, ElTabPane, ElIcon } from 'element-plus'
import { Back } from '@element-plus/icons-vue'
import DeviceDetails from './DeviceDetails.vue'
import Gettrends from './Gettrend.vue'
import Threshold from './Threshold.vue'
import Timing from './Timing.vue'
const props = defineProps({
  deviceId: {
    type: Number,
    default: () => 1
  },
  paramData: {
    type: Object,
    default: () => {}
  }
})
const activeName = ref('deviceDetail')
const detailTabs = reactive([])
// const deviceDetail = ref(null)
// const lines = ref(null)
const emit = defineEmits(['setview'])
onMounted(() => {
  // deviceId.value = props.deviceId
})
const backList = async () => {
  emit('setview')
}
const handleClick = (tab, event) => {
  // console.log(tab.name);
  nextTick(() => {})
  // this.$nextTick(() => {
  //   this.$refs[tab.name].resize()
  // })
}
const refreshThreshold = () => {}
</script>

<style lang="less" scoped>
.topBack {
  position: absolute;
  background-color: #1f2229;
  height: 20px;
  line-height: 20px;
  padding: 16px 20px;
  margin-bottom: 20px;
  left: 0;
  right: 0;
  top: 0;
  z-index: 100;
}
</style>
