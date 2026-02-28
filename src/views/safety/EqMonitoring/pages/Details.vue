<template>
  <div>
    <div class="topBack relative bg-[var(--conteng-bg-color)]">
      <span @click="backList" class="cursor-pointer flex items-center">
        <el-icon class="mr-5px"><Back /></el-icon> 电箱详情</span
      >
    </div>
    <el-tabs class="demo-tabs" v-model="activeName" style="padding-top: 36px">
      <el-tab-pane label="设备详情" name="deviceDetail" lazy>
        <DeviceDetails ref="deviceDetail" :deviceId="props.deviceId" :boxCode="props.boxCode" />
      </el-tab-pane>
      <el-tab-pane label="线路列表" name="lineList" lazy>
        <LineList ref="lineList" :boxCode="props.boxCode" :gwCode="props.gwCode" />
      </el-tab-pane>
      <el-tab-pane label="运行趋势" name="trend" lazy>
        <Trend ref="trend" :boxCode="props.boxCode" />
      </el-tab-pane>
      <el-tab-pane label="线路参数" name="parameter" lazy>
        <Parameter ref="parameter" :boxCode="props.boxCode" :gwCode="props.gwCode" />
      </el-tab-pane>
      <el-tab-pane label="电箱定时任务" name="timeInfo" lazy>
        <TimeInfo ref="timeInfo" :gwCode="props.gwCode" :boxCode="props.boxCode" />
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, nextTick, defineEmits } from 'vue'
import { ElTabs, ElTabPane, ElIcon } from 'element-plus'
import { Back } from '@element-plus/icons-vue'
import DeviceDetails from './DeviceDetails.vue'
import LineList from './lineList.vue'
import Trend from './trend.vue'
import Parameter from './parameter.vue'
import TimeInfo from './TimeInfo.vue'
const props = defineProps({
  deviceId: {
    type: Number,
    default: () => 1
  },
  boxCode: {
    type: String,
    default: () => ''
  },
  gwCode: {
    type: String,
    default: () => ''
  }
})
//
const activeName = ref('deviceDetail')
// const deviceDetail = ref(null)
// const lines = ref(null)
const boxId = ref(props.boxCode)
const emit = defineEmits(['setview'])
onMounted(() => {
  // deviceId.value = props.deviceId
  console.log(props.boxCode, 'props.boxCode', boxId.value)
})
const backList = async () => {
  emit('setview')
}
// const refresh = () => {
//   // 新增页面保存后需刷新列表
//   getlist()
// }
//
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
