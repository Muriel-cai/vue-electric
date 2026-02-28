<template>
  <div class="">
    <!--设备列表-->
    <div class="my-12px">
      <el-button type="primary" @click="handleEdit(1, null)">新增</el-button>
    </div>
    <div class="tableBox mb-12px bg-[var(--conteng-bg-color)]">
      <div class="bg-[var(--conteng-bg-color)] RadiusButtom">
        <ElTable
          style="width: 100%"
          rowKey="id"
          :data="listData"
          element-loading-text="加载中"
          v-loading="loading"
          class="listTable"
          :header-cell-style="{
            background: '#292D37  !important'
          }"
          :cell-style="{
            background: '#1F2229 !important'
          }"
          @selection-change="handleSelectionChange"
          ref="multipleTable"
          v-setTableHei
        >
          <ElTableColumn type="selection" width="40" />
          <ElTableColumn
            prop="code"
            label="ID"
            header-align="center"
            align="center"
            minWidth="50"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="name"
            label="网关名称"
            header-align="center"
            align="center"
            minWidth="80"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="lineNo"
            label="网关地址"
            header-align="center"
            align="center"
            minWidth="80"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="status"
            header-align="center"
            align="center"
            width="150"
            label="网关状态"
          >
            <template #default="scope">
              <ElTag v-if="scope.row.status === 0" type="success" size="small">正常</ElTag>
              <ElTag v-else-if="scope.row.status === 1" size="small" type="warning">异常</ElTag>
            </template>
          </ElTableColumn>
          <ElTableColumn
            prop="time"
            label="异常时间"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            fixed="right"
            header-align="center"
            align="center"
            width="185"
            label="操作"
          >
            <template #default="scope">
              <ElButton
                link
                label="编辑"
                perms="sys:menu:edit"
                @click="handleEdit(2, scope.row)"
                type="primary"
                >编辑</ElButton
              >
              <el-popconfirm
                width="200"
                title="删除此网关，是否继续？"
                @confirm="handleDelete(scope.row.id)"
              >
                <template #reference>
                  <el-button type="primary" size="small" link @click.stop="" perms="sys:menu:delete"
                    >删除
                  </el-button>
                </template>
              </el-popconfirm>
            </template>
          </ElTableColumn>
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
        v-model:current-page="searchFilters.page"
        v-model:page-size="searchFilters.page_size"
        :page-sizes="[10, 20, 100, 200, 500, 1000]"
        layout="total, sizes, prev, pager, next, jumper"
        :total="totalCount"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      />
    </div>
    <DrawerEdit
      ref="RefLineEdit"
      :deviceId="deviceId"
      :paramData="paramLineData"
      @save="getlist"
      :editType="editLineType"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, nextTick, onUnmounted } from 'vue'
import DrawerEdit from './Drawer/edit.vue'
import { getGatewaysListApi, deleteGatewaysApi } from '@/api/gateways'
import {
  ElForm,
  ElFormItem,
  ElInput,
  ElButton,
  ElTable,
  ElTableColumn,
  ElDatePicker,
  ElPagination
} from 'element-plus'
const searchFilters = reactive({
  page: 1,
  page_size: 10
})
const loading = ref(false)
const editLineType = ref<null | number>()
// const props = defineProps({})
const RefLineEdit = ref(null)
const emit = defineEmits(['setview'])
const listTable = ref()
const totalCount = ref()

onMounted(() => {
  getlist()
  // totalCount.value = listTable.length
})
// 编辑线路信息
const handleEdit = (type, row) => {
  editLineType.value = type
  // if (type == 2) {
  //   extend(
  //     paramLineData,
  //     pick(
  //       row,
  //       'deviceId',
  //       'deviceCode',
  //       'nodeNo',
  //       'lineId',
  //       'lineName',
  //       'deviceModel',
  //       'deviceInfo',
  //       'remark'
  //     )
  //   )
  // } else {
  //   extend(paramLineData, pick(eqInfoList, 'deviceId', 'deviceCode', 'deviceModel'))
  // }

  nextTick(() => {
    RefLineEdit.value.setDialog()
  })
}
const getlist = async () => {
  loading.value = true
  await getGatewaysListApi(searchFilters)
    .then((res) => {
      loading.value = false
      console.log('res', res.data)
      totalCount.value = res.data.total
      listData.value = res.data.data
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}
function handleDelete(Id) {
  deleteGatewaysApi({ id: Id })
    .then(() => {
      ElMessage.success('删除成功！')
      getList()
    })
    .catch((err) => {
      // console.log(err, '--err', err.response.data)
      ElMessage.error(err.response.data.message)
    })
}
onUnmounted(() => {})
// 查看详情
</script>

<style scoped lang="less"></style>
