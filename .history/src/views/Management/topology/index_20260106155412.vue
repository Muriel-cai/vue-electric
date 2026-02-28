<template>
  <div class="">
    <div class="relative pt-1px mb-12px bg-[var(--conteng-bg-color)]" style="border-radius: 2px">
      <div>
        <p>线路电气拓扑图</p>
        <p>
          <el-button type="primary" size="mini">拓扑配置</el-button>
          <el-button type="primary" size="mini" :icon="Refresh"></el-button>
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
  ElTree,
  ElInput,
  ElSelect,
  ElOption,
  ElButton,
  ElMessage,
  ElPopconfirm
} from 'element-plus'
// import {} from '@/api/SIMCard'
import { Refresh } from '@element-plus/icons-vue'
import { cloneDeep } from 'lodash-es'
const loading = ref(false)
const listTable = ref()

onMounted(() => {
  getlist()
  // totalCount.value = listTable.length
})
const getlist = async () => {
  // loading.value = true
  // let res = await getSimsListApi(searchFilters)
  // if (res.code == 200) {
  //   listTable.value = res.data.data
  //   totalCount.value = res.data.total
  // }
  // loading.value = false
}

onUnmounted(() => {})
// 查看详情
</script>

<style scoped lang="less"></style>
