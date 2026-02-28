<script setup lang="ts">
import { ref, reactive, onMounted, getCurrentInstance } from 'vue'

// 代理对象
import { ElRow, ElCol, ElButton, ElIcon, ElMessage, ElTree, ElInput } from 'element-plus'
import { Search } from '@element-plus/icons-vue'
const loading = ref(false)
const lineType = 1
const searchText = ref('')
const searchFilters = reactive({})

onMounted(() => {})
</script>

<template>
  <div class="relative"> </div>
</template>

<style lang="less" scoped></style>
