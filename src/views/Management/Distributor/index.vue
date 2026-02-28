<template>
  <div>
    <div v-if="isList">
      <Distributor ref="Distributors" @setview="setview" />
    </div>
    <div v-else>
      <DistributorDetails ref="DistributorDetail" @setview="setview" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, nextTick } from 'vue'
// import { ElTabs, ElTabPane } from 'element-plus'
import Distributor from './distributor.vue'
import DistributorDetails from './distributorDetails.vue'
const isList = ref(true)
const Distributors = ref(null)
const DistributorDetail = ref(null)

onMounted(() => {})
const setview = () => {
  console.log('==22556')
  isList.value = !isList.value
}
const refresh = () => {
  // 新增页面保存后需刷新列表
}
</script>

<style lang="less" scoped></style>
