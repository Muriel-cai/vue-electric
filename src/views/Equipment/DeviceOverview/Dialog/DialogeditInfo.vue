<template>
  <el-dialog v-model="editDialogShow" width="40em" title="操作记录">
    <div class="">
      <!--设备列表-->
      <div class="tableBox mb-12px bg-[var(--conteng-bg-color)]">
        <div class="bg-[var(--conteng-bg-color)] RadiusButtom">
          <ElTable
            style="width: 100%"
            rowKey="id"
            :data="pageInfo.dataList"
            element-loading-text="加载中"
            v-loading="loading"
            class="listTable"
            :header-cell-style="{
              background: '#292D37  !important'
            }"
            :cell-style="{
              background: '#1F2229 !important'
            }"
            ref="multipleTable"
          >
            <ElTableColumn
              prop="type"
              label="操作类型"
              header-align="center"
              align="center"
              minWidth="150"
              show-overflow-tooltip
            />
            <ElTableColumn
              prop="name"
              label="操作人"
              header-align="center"
              align="center"
              minWidth="80"
              show-overflow-tooltip
            />

            <ElTableColumn
              prop="time"
              label="操作时间"
              header-align="center"
              align="center"
              minWidth="100"
              show-overflow-tooltip
            />

            <template #empty>
              <div class="empty-text">
                <img src="@/assets/imgs/noData.png" />
                <p>暂无数据</p>
              </div>
            </template>
          </ElTable>
        </div>
      </div>
      <div class="mb-10px mt-15px flex justify-end paginationBox">
        <ElPagination
          v-model:current-page="pageInfo.page"
          v-model:page-size="pageInfo.page_size"
          :page-sizes="[10, 20, 100, 200, 500, 1000]"
          layout="total, sizes, prev, pager, next, jumper"
          :total="pageInfo.totalCount"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </div>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, nextTick, onUnmounted, defineExpose } from 'vue'
import {
  ElButton,
  ElTable,
  ElTag,
  ElTableColumn,
  ElMessage,
  ElPagination,
  ElDialog
} from 'element-plus'

const loading = ref(false)
const editDialogShow = ref(false)
const props = defineProps({})
const emit = defineEmits(['setview'])
const pageInfo = reactive({
  dataList: [
    {
      name: '占云',
      type: '开闸',
      time: '2024-08-10'
    },
    {
      name: '王可',
      type: '分闸',
      time: '2024-08-12'
    }
  ],
  totalCount: undefined,
  pageIndex: 1,
  pageSize: 20
})

const policeList = ref()
// const totalCount = ref<number>()

onMounted(() => {
  // console.log(props.deviceId, '==props.deviceId', props.paramData)
  // getlist()
})
const setDialog = async () => {
  editDialogShow.value = true

  // pageData.deviceId = props.deviceId
  // console.log(pageData, '===pageData--00000', props.paramData)
}
//
defineExpose({ setDialog })
const getlist = async () => {
  loading.value = true
  // await deviceoverLinedetaillApi(searchFilters)
  //   .then((res) => {

  //     loading.value = false
  //   })
  //   .catch((err) => {
  //     console.log(err, 'err')
  //   })
}
const closeDialog = () => {
  // 关闭弹窗
  editDialogShow.value = false
}
// const handleSizeChange = (val: number) => {
//   searchFilters.page_size = val
//   getlist()
// }
// const handleCurrentChange = (val: number) => {
//   searchFilters.page = val
//   getlist()
// }
onUnmounted(() => {})
// 查看详情
</script>

<style scoped lang="less">
.tableBox {
  min-height: 400px;
}
</style>
