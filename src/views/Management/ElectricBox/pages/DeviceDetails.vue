<template>
  <div class="">
    <!--筛选条件-->
    <div class="topBack relative bg-[var(--conteng-bg-color)]">
      <span @click="backList" class="cursor-pointer flex items-center">
        <el-icon class="mr-5px"><Back /></el-icon> 设备列表</span
      >
    </div>
    <div class="mt-40px">
      <!--筛选条件-->
      <div class="relative pt-1px mb-12px bg-[var(--conteng-bg-color)]" style="border-radius: 2px">
        <div class="relative bg-[var(--conteng-bg-color)] mb-12px">
          <p class="boxTitle p-10px text-16px flex justify-between items-center"
            >基本信息
            <span
              class="text-14px pr-10px text-[var(--el-color-primary)] cursor-pointer"
              @click="handleDeviceEdit(2, eqInfoList)"
              >编辑</span
            ></p
          >
          <div class="p-20px bg-[var(--conteng-bg-color)] RadiusButtom">
            <el-row :gutter="20">
              <el-col :md="12" :lg="8">
                <p class="mb-16px"
                  ><span class="text-14px mr-5px text-[var(--el-color-white)]">设备名称：</span>
                  <span class="text-14px text-[var(--el-color-info)]">{{ eqInfoList.name }}</span>
                </p>
              </el-col>
              <el-col :md="12" :lg="8">
                <p class="mb-16px"
                  ><span class="text-14px mr-5px text-[var(--el-color-white)]">设备编码：</span>
                  <span class="text-14px text-[var(--el-color-info)]">{{ eqInfoList.code }}</span>
                </p>
              </el-col>
              <el-col :md="12" :lg="8">
                <p class="mb-16px"
                  ><span class="text-14px mr-5px text-[var(--el-color-white)]">设备类型:</span>
                  <span class="text-14px text-[var(--el-color-info)]">{{
                    eqInfoList.device_type
                  }}</span>
                </p>
              </el-col>
              <el-col :md="12" :lg="8">
                <p class="mb-16px"
                  ><span class="text-14px mr-5px text-[var(--el-color-white)]">型号名称：</span>
                  <span class="text-14px text-[var(--el-color-info)]">
                    {{ eqInfoList.model_name }}
                  </span>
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
                    {{ eqInfoList.project_code }}</span
                  >
                </p>
              </el-col>
              <el-col :md="12" :lg="8">
                <p class="mb-16px"
                  ><span class="text-14px mr-5px text-[var(--el-color-white)]">注册来源：</span>
                  <span class="text-14px text-[var(--el-color-info)]">
                    {{ eqInfoList.register_source }}</span
                  >
                </p>
              </el-col>
              <el-col :md="12" :lg="8">
                <p class="mb-16px"
                  ><span class="text-14px mr-5px text-[var(--el-color-white)]">安装时间：</span>
                  <span class="text-14px text-[var(--el-color-info)]">
                    {{ eqInfoList.create_time }}</span
                  >
                </p>
              </el-col>
              <el-col :md="12" :lg="8">
                <p class="mb-16px"
                  ><span class="text-14px mr-5px text-[var(--el-color-white)]">所属区域：</span>
                  <span class="text-14px text-[var(--el-color-info)]">
                    {{
                      eqInfoList.first_addr + eqInfoList.second_addr + eqInfoList.third_addr
                        ? eqInfoList.third_addr
                        : ''
                    }}
                  </span>
                </p>
              </el-col>
            </el-row>
          </div>
        </div>
      </div>
      <!--设备列表-->
      <!-- <div class="my-12px">
        <el-button type="primary" size="small" @click="handleEdit(1, null)">新增线路信息</el-button>
      </div> -->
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
              prop="name"
              label="线路名称"
              header-align="center"
              align="center"
              minWidth="180"
            >
              <template #default="scope">
                <div v-if="scope.row.isEditing === true" class="edit-row">
                  <el-input
                    v-model="scope.row.name"
                    ref="editInput"
                    size="small"
                    @keyup.enter="handleSave(scope.row)"
                    placeholder="请输入线路名称"
                  />
                  <!-- <el-button size="mini" @click="handleCancel(scope.row)">取消</el-button> -->
                </div>
                <!-- 非编辑状态：显示文本 + 编辑按钮 -->
                <div v-else class="view-row">{{ scope.row.name }}</div>
              </template>
            </ElTableColumn>
            <ElTableColumn
              prop="model_name"
              label="型号名称"
              header-align="center"
              align="center"
              minWidth="180"
              show-overflow-tooltip
            >
              <template #default="scope">
                <div v-if="scope.row.isEditing === true" class="edit-row">
                  <el-input
                    v-model="scope.row.model_name"
                    ref="editInput"
                    size="small"
                    @keyup.enter="handleSave(scope.row)"
                    placeholder="请输入型号名称"
                  />
                  <!-- <el-button size="mini" @click="handleCancel(scope.row)">取消</el-button> -->
                </div>
                <!-- 非编辑状态：显示文本 + 编辑按钮 -->
                <div v-else class="view-row">{{ scope.row.model_name }}</div>
              </template>
            </ElTableColumn>
            <ElTableColumn
              prop="model_name"
              label="型号"
              header-align="center"
              align="center"
              minWidth="80"
              show-overflow-tooltip
            />
            <ElTableColumn
              prop="channel_addr"
              label="线路地址"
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
                  size="small"
                  type="primary"
                  link
                  @click.stop="handleEdit(scope.row)"
                  perms="sys:menu:edit"
                  v-if="!scope.row.isEditing"
                  >编辑
                </el-button>
                <span class="editBtn" v-else>
                  <el-popconfirm title="确定修改并保存?">
                    <template #reference>
                      <el-tooltip
                        class="box-item"
                        effect="dark"
                        content="保存修改"
                        placement="top-start"
                      >
                        <i
                          class="iconfont icon-duigou text-[var(--el-color-primary)]"
                          @click="handleSave(scope.row)"
                        ></i>
                      </el-tooltip>
                    </template>
                  </el-popconfirm>
                  <el-tooltip
                    class="box-item"
                    effect="dark"
                    content="取消修改"
                    placement="top-start"
                  >
                    <i
                      class="iconfont icon-guanbi text-[var(--el-color-danger)]"
                      @click="handleCancel(scope.row)"
                    ></i>
                  </el-tooltip>
                </span>
                <!-- <el-button
                  type="primary"
                  link
                  perms="sys:menu:edit"
                  size="small"
                  @click="handleEdit(2, scope.row)"
                  class="editBtn"
                >
                  编辑
                </el-button> -->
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
      <DrawerEdit
        ref="RefEqEdit"
        :paramData="infoList"
        @save="refresh"
        :editType="editDeviceType"
      />
      <!-- <DialogDeviceEdit
        ref="RefDeviceEdit"
        :paramData="eqInfoList"
        :editType="editDeviceType"
        @save="getInfo"
      /> -->
      <!-- <DialogLineEdit
        ref="RefLineEdit"
        :deviceId="deviceId"
        :paramData="paramLineData"
        @save="getlist"
        :editType="editLineType"
      /> -->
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
  ElTooltip,
  ElInput,
  ElTableColumn,
  ElPopconfirm,
  ElPagination,
  ElIcon,
  ElMessage
} from 'element-plus'
import { Back } from '@element-plus/icons-vue'
import { getSpsBoxslApi, getSpsBoxsGetlinesApi } from '@/api/spsBoxs'
import { updateDeviceApi } from '@/api/spsDevices'
import DrawerEdit from '../Drawer/edit.vue'
import DialogDeviceEdit from '../Dialog/dialogDeviceEdit.vue'
// import DialogLineEdit from '../Dialog/dialogLineEdit.vue'
import { boxInfo } from '../type'
import { extend, pick, cloneDeep } from 'lodash-es'
const loading = ref(false)

// const RefEqInfo = ref(null)
const props = defineProps({
  id: {
    type: Number,
    default: () => 1
  },
  boxCode: {
    type: String,
    default: () => ''
  }
})
const emit = defineEmits(['setview'])
const eqInfoList = ref({})
const RefEqEdit = ref(null)
const editInput = ref()
const searchFilters = reactive({
  id: '',
  box_code: '',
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
const infoList = reactive<boxInfo>({
  id: undefined,
  code: '',
  contact_man: '',
  contact_tel: '',
  create_name: '',
  create_time: '',
  device_type: '',
  first_addr: '',
  img_url: '',
  model: '',
  name: '',
  project_code: '',
  register_source: '',
  second_addr: ''
})
onMounted(() => {
  searchFilters.id = props.id
  searchFilters.box_code = props.boxCode
  getInfo()
  getlist()
})
const getInfo = async () => {
  let data = {
    id: searchFilters.id
  }
  await getSpsBoxslApi(data)
    .then((res) => {
      eqInfoList.value = res.data
      // Object.assign(eqInfoList, res.data.deviceInfo)
      // totalCount.value = res.data.totalCount
      // policeList.value = res.data.lineListInfo
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}
const getlist = async () => {
  loading.value = true
  await getSpsBoxsGetlinesApi(searchFilters)
    .then((res) => {
      // console.log('res', res)
      // totalCount.value = res.data.totalCount
      eqInfoList.value.lineCount = res.data.length > 0 ? res.data.total : 0
      policeList.value = res.data
      policeList.value = res.data.map((item) => ({
        ...item, // 解构保留原有字段
        isEditing: false, // 初始化编辑状态为false
        oldModelName: item.model_name || '', // 缓存原始的model_name值
        oldName: item.name || ''
      }))
      // console.log(policeList.value, '===policeList')
      loading.value = false
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}
// 编辑
const handleEdit = (row) => {
  row.isEditing = true
  nextTick(() => {
    editInput.value?.focus()
  })
}
// 取消编辑
const handleCancel = (row) => {
  // row.channel_name = row.channel_name
  // row.model_name = row.oldModelName
  row.isEditing = false
}
// 保存修改
const handleSave = async (row) => {
  console.log(row, 'row')
  await updateDeviceApi({
    id: row.id,
    name: row.channel_name,
    model_name: row.model_name
  })
    .then((res) => {
      ElMessage.success('修改成功')
      // getlist()
      row.isEditing = false
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}
// 删除线路
const handleDelete = async (id) => {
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
const backList = async () => {
  console.log('点击返回')
  emit('setview')
}
// // 编辑项目信息
const handleDeviceEdit = (type, row) => {
  editDeviceType.value = type
  console.log(row)
  Object.assign(infoList, cloneDeep(row))
  console.log(infoList, '====INFO了')
  nextTick(() => {
    RefEqEdit.value.setDialog()
  })
}
// 编辑线路信息
// const handleEdit = (type, row) => {
//   editLineType.value = type
//   console.log(row)
//   // 重置表单数据
//   // Object.keys(infoList).forEach((key) => {
//   //   if (key !== 'id') {
//   //     infoList[key as keyof boxInfo] = '' as any
//   //   }
//   // })
//   if (type == 2) {
//     Object.assign(infoList, cloneDeep(row))
//   } else {
//     infoList.status = 1
//   }
//   nextTick(() => {
//     RefEqEdit.value.setDialog()
//   })
// }
const handleSizeChange = (val: number) => {
  searchFilters.page_size = val
  getlist()
}
const handleCurrentChange = (val: number) => {
  searchFilters.page = val
  getlist()
}
// defineExpose({})
</script>

<style scoped lang="less">
.topBack {
  position: absolute;
  background-color: #1f2229;
  height: 20px;
  line-height: 20px;
  padding: 16px 20px;
  margin-bottom: 20px;
  left: 0;
  right: 0;
  top: 0;
  z-index: 100;
}
.editBtn {
  display: inline-block;
  position: relative;
  i {
    display: inline-block;
    margin: 0 3px;
    cursor: pointer;
  }
}
</style>
