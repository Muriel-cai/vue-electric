<template>
  <div>
    <div v-if="isList">
      <Distribution ref="Distributions" @setview="setview" />
    </div>
    <div v-else>
      <Details ref="detail" @setview="setview" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, nextTick } from 'vue'
// import { ElTabs, ElTabPane } from 'element-plus'
import Distribution from './page/distribution.vue'
import Details from './page/details.vue'
const isList = ref(true)
const Distributions = ref(null)
const detail = ref(null)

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
