<script lang="ts" setup>
import { ElPagination } from 'element-plus'
import { propTypes } from '@/utils/propTypes'
const emit = defineEmits(['getList'])
defineProps({
  searchFilters: propTypes.objectOf(propTypes.number).def({
    pageIndex: 1,
    pageSize: 10
  }),
  totalCount: propTypes.number.def(0)
})

const handleSizeChange = (val: number) => {
  searchFilters.pageSize = val
  emit('getList')
}

const handleCurrentChange = (val: number) => {
  searchFilters.pageIndex = val
  emit('getList')
}
</script>

<template>
  <div class="mb-10px mt-15px flex justify-end paginationBox">
    <ElPagination
      v-model:current-page="searchFilters.pageIndex"
      v-model:page-size="searchFilters.pageSize"
      :page-sizes="[10, 20, 100, 200, 500, 1000]"
      layout="total, sizes, prev, pager, next, jumper"
      :total="totalCount"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
    />
  </div>
</template>
