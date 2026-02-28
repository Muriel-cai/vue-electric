<template>
  <div>测试</div>
</template>
<script setup lang="ts">
import { ref, reactive, onMounted, nextTick } from 'vue'
import {
  ElRow,
  ElCol,
  ElEmpty,
  ElTreeSelect,
  ElButton,
  ElTag,
  ElMessage,
  ElPagination
} from 'element-plus'
onMounted(() => {
  console.log('---测试onMounted')
})
</script>
<style scoped lang="less"></style>
