<template>
  <div>
    <div class="topBack relative bg-[var(--conteng-bg-color)]">
      <span @click="backList" class="cursor-pointer">
        <el-icon><Back /></el-icon> 监控详情</span
      >
    </div>

    <el-tabs class="demo-tabs" v-model="activeName" style="padding-top: 36px">
      <el-tab-pane label="配电箱" name="monitoring">
        <MonitoringDetails ref="monitoring" />
      </el-tab-pane>
      <el-tab-pane label="线路" name="lines">
        <LinesDetails ref="lines" @refresh="refresh" />
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, nextTick, defineEmits } from 'vue'
import { ElTabs, ElTabPane, ElIcon } from 'element-plus'
import { Back } from '@element-plus/icons-vue'
import MonitoringDetails from './monitoringDetails.vue'
import LinesDetails from './linesDetails.vue'
const activeName = ref('monitoring')
const monitoring = ref(null)
const lines = ref(null)
const emit = defineEmits(['setview'])
onMounted(() => {})
const backList = async () => {
  // console.log('===111')
  emit('setview')
}
const refresh = () => {
  // 新增页面保存后需刷新列表
}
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
