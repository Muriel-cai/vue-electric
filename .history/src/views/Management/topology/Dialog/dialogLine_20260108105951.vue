<template>
  <!--项目-->
  <el-dialog
    v-model="editDialogShow"
    width="80%"
    :title="`添加电气子节点--当前父节点：${parentNode}`"
    draggable
    class="dialogCon"
  >
    <div class="relative">
      <el-form
        ref="ruleFormRef"
        :model="searchFilters"
        class="demo-ruleForm px-10px"
        size="default"
        status-icon
      >
        <dl class="flex justify-between items-center">
          <dd class="flex flex-wrap" style="margin: 0 0px">
            <el-form-item label="" prop="project_code" style="min-width: 160px" class="mr-12px">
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
            <el-form-item label="" prop="box_name" style="min-width: 160px" class="mr-12px">
              <el-input v-model="searchFilters.box_name" placeholder="请输入电箱名称" />
            </el-form-item>
            <el-form-item class="mr-12px">
              <el-button type="primary" @click="getlist">查询</el-button>
              <el-button @click="reset">重置 </el-button>
            </el-form-item>
          </dd>
        </dl>
      </el-form>
    </div>
    <p class="mb-10px"></p>
    <div class="tableBox mb-12px bg-[var(--conteng-bg-color)]">
      <el-scrollbar height="400px">
        <div class="bg-[var(--conteng-bg-color)] RadiusButtom">
          <ElTable
            style="width: 100%"
            :rowKey="(row) => `${row.box_code}-${row.channel_addr}`"
            border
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
            @selection-change="handleSelectionChange"
            :span-method="objectSpanMethod"
            v-setTableHei
            ref="multipleTable"
          >
            <!-- <ElTableColumn type="selection" width="40" /> -->
            <ElTableColumn
              prop="box_name"
              label="设备信息"
              header-align="center"
              align="center"
              minWidth="100"
              show-overflow-tooltip
            >
              <template #default="scope">
                <p>{{ scope.row.box_name }}({{ scope.row.box_code }})</p>
              </template>
            </ElTableColumn>
            <ElTableColumn
              prop="first_addr"
              label="位置"
              header-align="center"
              align="center"
              minWidth="100"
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
            <ElTableColumn type="selection" width="40" :selectable="isRowSelectable" />
            <ElTableColumn
              prop="line_name"
              label="线路信息"
              header-align="center"
              align="center"
              minWidth="100"
              show-overflow-tooltip
            >
              <template #default="scope">
                <p
                  >{{ scope.row.channel_name }}({{ scope.row.box_code }}-{{
                    scope.row.channel_addr
                  }})</p
                >
              </template>
            </ElTableColumn>
            <ElTableColumn
              prop="parent_name"
              label="父节点"
              header-align="center"
              align="center"
              minWidth="100"
              show-overflow-tooltip
            >
              <template #default="scope">
                <p>{{ scope.row.parent_id != 0 ? scope.row.parent_name : '--' }}</p>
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
      </el-scrollbar>
      <div class="mb-10px mt-15px flex justify-end">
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
    </div>
    <template #footer>
      <span class="dialog-footer text-right">
        <el-button type="primary" @click="handleSaveInfo(ruleFormRef)"> 确定 </el-button>
        <el-button @click="closeDialog">取消</el-button>
      </span>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { reactive, onMounted, PropType, ref, defineExpose } from 'vue'
import {
  ElForm,
  ElFormItem,
  ElSelect,
  ElOption,
  ElInput,
  ElButton,
  ElDialog,
  ElTable,
  ElTableColumn,
  ElPagination,
  ElMessage,
  FormInstance,
  FormRules
} from 'element-plus'

import { getDeviceTopologyLineApi, saveDeviceTopologyApi } from '@/api/spsDevices'
import { getProjectListApi } from '@/api/project'
const editDialogShow = ref(false)
const loading = ref(false)
const ruleFormRef = ref<FormInstance>()
const props = defineProps({
  projectCode: {
    type: String,
    default: () => ''
  },
  currentParentNode: {
    type: Object,
    default: () => ({})
  }
})
const searchFilters = reactive({
  project_code: '',
  box_name: '',
  page: 1,
  page_size: 5
})
const projectOptions = ref()
const listTable = ref()
const totalCount = ref(0)
const parentNode = ref('')
const RefmapEdit = ref(null)
const saveData = reactive({
  project_code: '',
  device_list: []
})
const emit = defineEmits(['save'])
onMounted(() => {
  getProject()
})
const setDialog = async () => {
  editDialogShow.value = true
  searchFilters.project_code = props.projectCode
  saveData.project_code = props.projectCode
  parentNode.value = `${props.currentParentNode.channel_name || ''}(${
    props.currentParentNode.box_code || ''
  }-${props.currentParentNode.channel_addr || ''})/${props.currentParentNode.box_name || ''}(${
    props.currentParentNode.box_code || ''
  })`
  getlist()
}
// 获取项目信息
const getProject = () => {
  getProjectListApi({}).then((res) => {
    // console.log(res.data.data, 'res---getProject')
    projectOptions.value = res.data.data
  })
}
// 获取线路信息
const getlist = () => {
  loading.value = true // 加载状态开启
  getDeviceTopologyLineApi(searchFilters).then((res) => {
    loading.value = false // 加载状态关闭
    // console.log(res.data.data, 'res---getlist')
    // listTable.value = res.data.data
    totalCount.value = res.data.total
    let data = []
    let result = [...res.data.data].map((item) => {
      //挑出父元素中你需要的属性，组成同一个新的对象，这里我去掉了dinnerStatistic
      let one = {
        project_code: item.project_code,
        box_id: item.box_id,
        box_name: item.box_name,
        first_addr: item.first_addr,
        second_addr: item.second_addr,
        third_addr: item.third_addr
      }
      //遍历每个子元素
      item.line_list.map((info) => {
        //这里用到了对象合并的方法：Object.assign(target, ...sources);
        //让子元素与父元素合并成一个新对象
        let entire = Object.assign({}, one, info)
        //将新对象加进data中
        data.push(entire)
      })
    })
    listTable.value = data
    console.log(data, '===4445')
    getSpanArr(data)
  })
}
// 重置方法
const reset = () => {
  searchFilters.box_name = ''
  searchFilters.page = 1
  getlist()
}
const handleSizeChange = (val) => {
  searchFilters.page_size = val
  getlist()
}
const handleCurrentChange = (val) => {
  searchFilters.page = val
  getlist()
}
function handleSelectionChange(val) {
  // batchData = []
  console.log(val, '===val')
  saveData.device_list = val.map((item) => ({
    parent_id: props.currentParentNode.id,
    id: item.line_id
  }))
  console.log(saveData, '===saveData')
}
//
defineExpose({ setDialog })
/**保存 */
const handleSaveInfo = async () => {
  saveDeviceTopologyApi(saveData).then((res) => {
    console.log(res, 'res---saveDeviceTopologyApi')
    if (res.code == 200) {
      ElMessage.success(res.message)
      emit('save')
      closeDialog()
    }
  })
}
const closeDialog = () => {
  // 关闭弹窗
  editDialogShow.value = false
  // form表单Ref清空表单中的值
  ruleFormRef.value?.resetFields()
}
const isRowSelectable = (row: any) => {
  let checkId = row.box_code + '-' + row.channel_addr
  let paramRolenode = props.currentParentNode.box_code + '-' + props.currentParentNode.channel_addr
  return checkId !== paramRolenode
}
const pos = ref(0)
const spanArr = ref([])
// 合并小分类
const getSpanArr = (data) => {
  pos.value = 0
  spanArr.value = []
  for (var i = 0; i < data.length; i++) {
    if (i === 0) {
      spanArr.value.push(1)
      pos.value = 0
    } else {
      // 判断当前元素与上一个元素是否相同
      if (data[i].box_code === data[i - 1].box_code) {
        spanArr.value[pos.value] += 1
        spanArr.value.push(0)
      } else {
        spanArr.value.push(1)
        pos.value = i
      }
    }
  }
}
const objectSpanMethod = ({ row, column, rowIndex, columnIndex }) => {
  if (columnIndex < 2) {
    // console.log('column: ', column)
    // console.log('columnIndex ', this.spanArr);
    const _row = spanArr.value[rowIndex]
    const _col = _row > 0 ? 1 : 0
    return {
      rowspan: _row, // 合并的行数
      colspan: _col // 合并的列数, 设为０则直接不显示
    }
  }
}
</script>
<style scoped lang="less">
.dialogCon {
  padding: 20px 0;
}
.tableBox {
  position: relative;
  height: calc(80vh - 100px);
  overflow: hidden;
}
</style>
