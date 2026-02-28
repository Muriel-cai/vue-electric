<template>
  <div class="">
    <!--筛选条件-->
    <div class="">
      <!--筛选条件-->
      <div class="relative pt-1px mb-12px bg-[var(--conteng-bg-color)]" style="border-radius: 2px">
        <div class="relative bg-[var(--conteng-bg-color)] mb-12px">
          <p class="boxTitle p-10px text-16px flex justify-between items-center"
            >基本信息
            <span
              class="text-14px pr-10px text-[var(--el-color-primary)] cursor-pointer"
              @click="handleDeviceEdit(2)"
              >编辑</span
            ></p
          >
          <div class="p-20px bg-[var(--conteng-bg-color)] RadiusButtom">
            <el-row :gutter="20">
              <el-col :md="12" :lg="8">
                <p class="mb-16px"
                  ><span class="text-14px mr-5px text-[var(--el-color-white)]">设备名称：</span>
                  <span class="text-14px text-[var(--el-color-info)]">
                    {{ eqInfoList.deviceName }}</span
                  >
                </p>
              </el-col>
              <el-col :md="12" :lg="8">
                <p class="mb-16px"
                  ><span class="text-14px mr-5px text-[var(--el-color-white)]">设备编码：</span>
                  <span class="text-14px text-[var(--el-color-info)]">
                    {{ eqInfoList.deviceCode }}</span
                  >
                </p>
              </el-col>
              <el-col :md="12" :lg="8">
                <p class="mb-16px"
                  ><span class="text-14px mr-5px text-[var(--el-color-white)]">设备型号：</span>
                  <span class="text-14px text-[var(--el-color-info)]">
                    {{ eqInfoList.deviceModel }}</span
                  >
                </p>
              </el-col>
              <el-col :md="12" :lg="8">
                <p class="mb-16px"
                  ><span class="text-14px mr-5px text-[var(--el-color-white)]">SIM 号：</span>
                  <span class="text-14px text-[var(--el-color-info)]">{{ eqInfoList.simNo }}</span>
                </p>
              </el-col>
              <el-col :md="12" :lg="8">
                <p class="mb-16px"
                  ><span class="text-14px mr-5px text-[var(--el-color-white)]">线路数：</span>
                  <span class="text-14px text-[var(--el-color-info)]">{{
                    eqInfoList.lineCount
                  }}</span>
                </p>
              </el-col>

              <el-col :md="12" :lg="8">
                <p class="mb-16px"
                  ><span class="text-14px mr-5px text-[var(--el-color-white)]">所属项目：</span>
                  <span class="text-14px text-[var(--el-color-info)]">
                    {{ eqInfoList.projectName }}</span
                  >
                </p>
              </el-col>
              <el-col :md="12" :lg="8">
                <p class="mb-16px"
                  ><span class="text-14px mr-5px text-[var(--el-color-white)]">所属机构：</span>
                  <span class="text-14px text-[var(--el-color-info)]">
                    {{ eqInfoList.deptName }}</span
                  >
                </p>
              </el-col>
              <el-col :md="12" :lg="8">
                <p class="mb-16px"
                  ><span class="text-14px mr-5px text-[var(--el-color-white)]">安装时间：</span>
                  <span class="text-14px text-[var(--el-color-info)]">
                    {{ eqInfoList.installTime }}</span
                  >
                </p>
              </el-col>

              <el-col :md="12" :lg="8">
                <p class="mb-16px"
                  ><span class="text-14px mr-5px text-[var(--el-color-white)]">所属区域：</span>
                  <span class="text-14px text-[var(--el-color-info)]">{{
                    eqInfoList.provinceName + eqInfoList.cityName + eqInfoList.districtName
                  }}</span>
                </p>
              </el-col>
              <el-col :md="12" :lg="8">
                <p class="mb-16px"
                  ><span class="text-14px mr-5px text-[var(--el-color-white)]">设备详细地址：</span>
                  <span class="text-14px text-[var(--el-color-info)]"
                    >{{ eqInfoList.addr1 }}{{ eqInfoList.addr2 }}{{ eqInfoList.addr3 }}</span
                  >
                </p>
              </el-col>
              <el-col :md="12" :lg="8">
                <p class="mb-16px"
                  ><span class="text-14px mr-5px text-[var(--el-color-white)]">项目GPS坐标：</span>
                  <span class="text-14px text-[var(--el-color-info)]"
                    >[{{ eqInfoList.gpsAddr }}]</span
                  >
                </p>
              </el-col>
              <el-col :md="12" :lg="8">
                <p class="mb-16px"
                  ><span class="text-14px mr-5px text-[var(--el-color-white)]">备注：</span>
                  <span class="text-14px text-[var(--el-color-info)]">{{ eqInfoList.remark }}</span>
                </p>
              </el-col>
            </el-row>
          </div>
        </div>
      </div>
      <!--设备列表-->
      <div class="my-12px">
        <el-button type="primary" size="small" @click="handleEdit(1, null)">新增线路信息</el-button>
      </div>
      <div class="tableBox mb-12px bg-[var(--conteng-bg-color)]">
        <div class="bg-[var(--conteng-bg-color)] RadiusButtom">
          <ElTable
            style="width: 100%"
            rowKey="id"
            :data="policeList"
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
              prop="lineName"
              label="线路名称"
              header-align="center"
              align="center"
              minWidth="150"
              show-overflow-tooltip
            />
            <ElTableColumn
              prop="nodeNo"
              label="节点号"
              header-align="center"
              align="center"
              minWidth="150"
              show-overflow-tooltip
            />
            <ElTableColumn
              prop="deviceInfo"
              label="设备描述"
              header-align="center"
              align="center"
              minWidth="150"
              show-overflow-tooltip
            />
            <ElTableColumn
              prop="createTime"
              label="创建时间"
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
              width="125"
              label="操作"
            >
              <template #default="scope">
                <el-button
                  type="primary"
                  link
                  perms="sys:menu:edit"
                  size="small"
                  @click="handleEdit(2, scope.row)"
                  class="editBtn"
                >
                  编辑
                </el-button>
                <el-popconfirm
                  width="200"
                  title="删除此线路，是否继续？"
                  @confirm="handleDelete(scope.row.lineId)"
                >
                  <template #reference>
                    <el-button
                      type="primary"
                      size="small"
                      link
                      @click.stop=""
                      perms="sys:menu:delete"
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

      <DialogDeviceEdit
        ref="RefDeviceEdit"
        :paramData="eqInfoList"
        :editType="editDeviceType"
        @save="getInfo"
      />
      <DialogLineEdit
        ref="RefLineEdit"
        :deviceId="deviceId"
        :paramData="paramLineData"
        @save="getlist"
        :editType="editLineType"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, nextTick } from 'vue'
import {
  ElButton,
  ElRow,
  ElCol,
  ElTable,
  ElTableColumn,
  ElPopconfirm,
  ElPagination
} from 'element-plus'
// import { Back } from '@element-plus/icons-vue'
import { getlinelistApi, deletelineApi, getDevicedetailApi } from '@/api/device'
import DialogDeviceEdit from '../Dialog/dialogDeviceEdit.vue'
import DialogLineEdit from '../Dialog/dialogLineEdit.vue'
import { extend, pick } from 'lodash-es'
const loading = ref(false)

// const RefEqInfo = ref(null)
const props = defineProps({
  deviceId: {
    type: Number,
    default: () => 1
  }
})
const emit = defineEmits(['setview'])
const eqInfoList = reactive({
  deviceId: undefined,
  deviceCode: '',
  projectId: undefined,
  projectName: '',
  deptId: undefined,
  deptName: '',
  deviceName: '',
  deviceModel: '',
  simNo: '',
  addr1: '',
  addr2: '',
  addr3: '',
  gpsAddr: '',
  lineCount: undefined,
  installTime: '',
  remark: '',
  createTime: '',
  provinceName: '',
  cityName: '',
  districtName: ''
})
const searchFilters = reactive({
  deviceId: '',
  pageIndex: 1,
  pageSize: 20
})
const policeList = ref()
const totalCount = ref<number>()
const RefLineEdit = ref(null)
// const editType = ref()
const RefDeviceEdit = ref(null)
const editLineType = ref<null | number>()
const editDeviceType = ref()
const paramLineData = reactive({
  deviceId: undefined,
  nodeNo: undefined,
  lineName: '',
  deviceModel: '',
  deviceInfo: '',
  remark: ''
})
onMounted(() => {
  // console.log(props.deviceId, '==props.deviceId')
  searchFilters.deviceId = props.deviceId
  getInfo()
  // getlist()
})
const getInfo = async () => {
  let data = {
    deviceId: searchFilters.deviceId
  }
  await getDevicedetailApi(data)
    .then((res) => {
      Object.assign(eqInfoList, res.data.deviceInfo)
      // totalCount.value = res.data.totalCount
      policeList.value = res.data.lineListInfo
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}
const getlist = async () => {
  loading.value = true
  await getlinelistApi(searchFilters)
    .then((res) => {
      // console.log('res', res)
      // totalCount.value = res.data.totalCount
      policeList.value = res.data
      // console.log(policeList.value, '===policeList')
      loading.value = false
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}

// 删除线路
const handleDelete = async (id) => {
  // deviceId
  let data = {
    lineId: id
  }
  await deletelineApi(data)
    .then((res) => {
      // console.log('res', res.data)
      ElMessage({
        message: '删除成功',
        type: 'success'
      })
      getDeviceList()
    })
    .catch((err) => {
      console.log(err)
    })
}

// // 编辑项目信息
const handleDeviceEdit = (type) => {
  editDeviceType.value = type
  nextTick(() => {
    RefDeviceEdit.value.setDialog()
  })
}
// 编辑线路信息
const handleEdit = (type, row) => {
  editLineType.value = type
  if (type == 2) {
    extend(
      paramLineData,
      pick(
        row,
        'deviceId',
        'deviceCode',
        'nodeNo',
        'lineId',
        'lineName',
        'deviceModel',
        'deviceInfo',
        'remark'
      )
    )
  } else {
    extend(paramLineData, pick(eqInfoList, 'deviceId', 'deviceCode', 'deviceModel'))
  }

  nextTick(() => {
    RefLineEdit.value.setDialog()
  })
}
const handleSizeChange = (val: number) => {
  searchFilters.pageSize = val
  // getList()
}
const handleCurrentChange = (val: number) => {
  searchFilters.pageIndex = val
  // getList()
}
// defineExpose({})
</script>

<style scoped lang="less"></style>
