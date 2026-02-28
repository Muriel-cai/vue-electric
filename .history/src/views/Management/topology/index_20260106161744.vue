<template>
  <div class="">
    <div class="relative pt-1px mb-12px bg-[var(--conteng-bg-color)]" style="border-radius: 2px">
      <div class="flex align-center justify-between">
        <div class="flex align-center">
          <p>线路电气拓扑图</p>
          <p>
            <el-select
              v-model="searchFilters.project_code"
              placeholder="请选择项目"
              style="width: 160px"
            >
              <el-option
                v-for="item in projectOptions"
                :key="item.code"
                :label="item.name"
                :value="item.code"
              />
            </el-select>
          </p>
        </div>
        <p>
          <el-button type="primary">拓扑配置</el-button>
          <el-button type="primary" :icon="Refresh" />
        </p>
      </div>
      <el-tree
        style="max-width: 600px"
        :props="props"
        :load="loadNode"
        lazy
        show-checkbox
        @check-change="handleCheckChange"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, nextTick, onUnmounted } from 'vue'
import {
  ElIcon,
  ElTree,
  ElInput,
  ElSelect,
  ElOption,
  ElButton,
  ElMessage,
  ElPopconfirm
} from 'element-plus'
import { getDeviceTopologyApi, saveDeviceTopologyApi } from '@/api/spsDevices'
import { Refresh } from '@element-plus/icons-vue'
import { cloneDeep } from 'lodash-es'
const loading = ref(false)
const listTable = ref()
const searchFilters
onMounted(() => {
  getlist()
  // totalCount.value = listTable.length
})
const getlist = async () => {
  loading.value = true
  let res = await getDeviceTopologyApi(searchFilters)
  if (res.code == 200) {
    listTable.value = res.data.data
    // totalCount.value = res.data.total
  }
  loading.value = false
}

onUnmounted(() => {})
// 查看详情
</script>

<style scoped lang="less"></style>
