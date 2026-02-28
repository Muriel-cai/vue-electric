<template>
  <div class="">
    <div class="relative pt-1px mb-12px bg-[var(--conteng-bg-color)]" style="border-radius: 2px">
      <div>
        <el-form ref="form" :model="searchFilters">
          <dl class="flex justify-between items-center">
            <dd class="flex flex-wrap" style="margin: 0 12px">
              <el-form-item class="mr-12px" style="min-width: 160px">
                <el-input
                  size="small"
                  v-model="searchFilters.deviceName"
                  clearable
                  @keyup.enter="search"
                  placeholder="请输入"
                  style="width: 160px"
                />
              </el-form-item>
              <el-form-item class="mr-12px" style="min-width: 160px">
                <el-input
                  v-model="searchFilters.deviceName"
                  clearable
                  @keyup.enter="search"
                  placeholder="请输入"
                  style="width: 160px"
                />
              </el-form-item>
              <el-form-item class="mr-12px">
                <el-button type="primary" @click="search">查询</el-button>
                <el-button @click="reset">重置 </el-button>
              </el-form-item>
            </dd>
          </dl>
        </el-form>
      </div>
    </div>
    <!--设备列表-->
    <div class="my-12px">
      <el-button type="primary" @click="handleEdit(1, null)">新增</el-button>
    </div>
    <div class="tableBox mb-12px bg-[var(--conteng-bg-color)]">
      <div class="bg-[var(--conteng-bg-color)] RadiusButtom">
        <ElTable
          style="width: 100%"
          rowKey="id"
          :data="listTable"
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
          v-setTableHei
        >
          <ElTableColumn
            prop="box_code"
            label="设备网关编码"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="channel_addr"
            label="线路开关地址"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="name"
            label="线路名称"
            header-align="center"
            align="center"
            minWidth="80"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="code"
            label="设备编码"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="device_type"
            label="设备类型"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="model"
            label="设备型号"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="device_config"
            label="设备配置信息"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="remark"
            label="备注"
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
                title="删除此SIM卡，是否继续？"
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
      ref="RefEdit"
      :deviceId="deviceId"
      :paramData="infoList"
      @save="getlist"
      :editType="editLineType"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, nextTick, onUnmounted } from 'vue'
import DrawerEdit from './Drawer/edit.vue'
import {
  ElForm,
  ElFormItem,
  ElInput,
  ElSelect,
  ElOption,
  ElButton,
  ElTable,
  ElTableColumn,
  ElDatePicker,
  ElPagination,
  ElMessage,
  ElPopconfirm
} from 'element-plus'
import { getDeviceListApi, delDeviceApi, getDeviceInfoApi } from '@/api/spsDevices'
import { cloneDeep, extend, pick } from 'lodash-es'
const loading = ref(false)
const editLineType = ref<null | number>()
// const props = defineProps({})
const RefEdit = ref(null)
const emit = defineEmits(['setview'])
const searchFilters = reactive({
  page: 1,
  page_size: 20
})
const listTable = ref()
const totalCount = ref()
const infoList = reactive({})
onMounted(() => {
  getlist()
  // totalCount.value = listTable.length
})
const getlist = async () => {
  loading.value = true
  let res = await getDeviceListApi(searchFilters)
  if (res.code == 200) {
    listTable.value = res.data.data
    totalCount.value = res.data.total
  }
  loading.value = false
}
// 编辑信息
const handleEdit = (type, row) => {
  editLineType.value = type
  if (type == 2) {
    extend(
      infoList,
      pick(row, 'id', 'name', 'channel_addr', 'box_code', 'device_type', 'model', 'remark')
    )
    // Object.assign(infoList, cloneDeep(row))
  } else {
  }
  nextTick(() => {
    RefEdit.value.setDialog()
  })
}
function handleDelete(Id) {
  delDeviceApi({ id: Id })
    .then(() => {
      ElMessage.success('删除成功！')
      getlist()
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
