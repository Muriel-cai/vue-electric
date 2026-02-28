<template>
  <div>
    <div v-if="isList">
      <ProjectView ref="viewRef" @setview="setview" />
    </div>
    <div v-else>
      <Details ref="detailRef" @setview="setview" :projectId="projectId" :paramData="paramData" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
// import { ElTabs, ElTabPane } from 'element-plus'
import ProjectView from './pages/ProjectView.vue'
import Details from './pages/Details.vue'
const isList = ref(true)
const viewRef = ref(null)
const detailRef = ref(null)
const projectId = ref()
const paramData = ref()
onMounted(() => {})
const setview = (obj) => {
  // console.log(obj, '=---sddjkk')
  if (obj) {
    projectId.value = obj.projectId
    paramData.value = obj
  }
  // isList.value = !isList.value
  // console.log('==22556', paramData)
}
</script>

<style lang="less" scoped></style>
