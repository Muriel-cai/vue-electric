<template>
  <!--项目-->
  <el-drawer v-model="editDialogShow" width="50em" title="添加电气子节点" draggable>
    <el-form
      ref="ruleFormRef"
      :model="searchFilters"
      label-width="100px"
      class="demo-ruleForm px-10px pt-20px"
      size="default"
      status-icon
    >
      <el-form-item label="项目名称" prop="project_code">
        <el-select
          v-model="searchFilters.project_code"
          placeholder="请选择项目"
          style="width: 160px"
        >
          <el-option
            v-for="item in projectOptions"
            :key="item.code"
            :label="item.name"
            :value="item.code"
            @change="getlist"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="电箱名称" prop="box_name">
        <el-input v-model="searchFilters.box_name" style="width: 100%" />
      </el-form-item>
      <el-form-item class="mr-12px">
        <el-button type="primary" @click="search">查询</el-button>
        <el-button @click="reset">重置 </el-button>
      </el-form-item>
    </el-form>
    <div class="tableBox mb-12px bg-[var(--conteng-bg-color)]">
      <div class="bg-[var(--conteng-bg-color)] RadiusButtom">
        <ElTable
          style="width: 100%"
          rowKey="id"
          :data="listTable"
          element-loading-text="加载中"
          v-loading="loading"
          class="listTable"
          :span-method="objectSpanMethod"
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
            label="设备信息"
            header-align="center"
            align="center"
            minWidth="80"
            show-overflow-tooltip
          >
            <template #default="scope">
              <p>{{ scope.row.box_name }}({{ scope.row.box_code }})</p>
            </template>
          </ElTableColumn>
          <ElTableColumn
            label="位置"
            header-align="center"
            align="center"
            minWidth="80"
            show-overflow-tooltip
          >
            <template #default="scope">
              <p
                >{{ scope.row.first_addr }}
                {{ scope.row.second_addr ? ' ' + scope.row.second_addr : '' }}
                {{ scope.row.third_addr ? ' ' + scope.row.third_addr : '' }}
              </p>
            </template>
          </ElTableColumn>
          <ElTableColumn
            label="线路信息"
            header-align="center"
            align="center"
            minWidth="80"
            show-overflow-tooltip
          >
            <template #default="scope">
              <p>{{ scope.row.line_name }}</p>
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
    <template #footer>
      <span class="dialog-footer text-right">
        <el-button type="primary" @click="handleSaveInfo(ruleFormRef)"> 确定 </el-button>
        <el-button @click="closeDialog">取消</el-button>
      </span>
    </template>
  </el-drawer>
</template>

<script setup lang="ts">
import { reactive, onMounted, PropType, ref } from 'vue'
import {
  ElForm,
  ElFormItem,
  ElInput,
  ElInputNumber,
  ElButton,
  ElDrawer,
  ElMessage,
  FormRules,
  FormInstance
} from 'element-plus'

import { getDeviceTopologyLineApi } from '@/api/spsDevices'
import { getProjectListApi } from '@/api/project'
const editDialogShow = ref(false)
const ruleFormRef = ref<FormInstance>()
const props = defineProps({
  projectCode: {
    type: String,
    default: () => ''
  }
})
const searchFilters = reactive({
  project_code: '',
  box_name: '',
  page: '',
  page_size: 10
})
const projectOptions = ref()
const pageData = reactive({
  deviceId: 0,
  deviceCode: '',
  nodeNo: undefined,
  lineName: '',
  deviceModel: '',
  deviceInfo: '',
  lineId: undefined,
  remark: ''
})
const RefmapEdit = ref(null)

const emit = defineEmits(['save'])
onMounted(() => {
  searchFilters.project_code = props.projectCode
  getProject()
})

const setDialog = async () => {
  editDialogShow.value = true
  if (props.editType == 2) {
    Object.assign(pageData, props.paramData)
  } else {
    console.log(props.paramData)
    let data = {
      deviceCode: props.paramData.deviceCode,
      nodeNo: undefined,
      lineName: '',
      deviceModel: props.paramData.deviceCode,
      deviceInfo: '',
      remark: ''
    }
    Object.assign(pageData, data)
  }
  pageData.deviceId = props.deviceId
  // console.log(pageData, '===pageData--00000', props.paramData)
}
// 获取项目信息
const getProject = () => {
  getProjectListApi({}).then((res) => {
    // console.log(res.data.data, 'res---getProject')
    projectOptions.value = res.data.data
    if (res.data.data && res.data.data.length) {
      project_code.value = res.data.data[0].code
      getlist()
    }
  })
}
//
defineExpose({ setDialog })
/**保存 */
const handleSaveInfo = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate((valid, fields) => {
    if (valid) {
      pageData.nodeNo = parseInt(pageData.nodeNo)
      ;(props.editType == 1
        ? addlineApi(pageData as lineItemTypes)
        : updatelineApi(pageData as lineItemTypes)
      )
        .then((res) => {
          emit('save')
          ElMessage({
            message: props.editType == 1 ? '新增成功' : '修改成功',
            type: 'success'
          })
          editDialogShow.value = false
        })
        .catch((err) => {
          console.log(err)
        })
    } else {
      console.log('error submit!', fields)
    }
  })
  formEl.resetFields()
}
const closeDialog = () => {
  // 关闭弹窗
  editDialogShow.value = false
  // form表单Ref清空表单中的值
  ruleFormRef.value?.resetFields()
}
</script>
