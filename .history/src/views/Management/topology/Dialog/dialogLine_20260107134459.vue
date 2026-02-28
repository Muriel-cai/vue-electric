<template>
  <!--项目-->
  <el-dialog v-model="editDialogShow" width="50em" title="添加电气子节点" draggable>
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
          :header-cell-style="{
            background: '#292D37  !important'
          }"
          :cell-style="{
            background: '#1F2229 !important'
          }"
          @selection-change="handleSelectionChange"
          :span-method="objectSpanMethod"
          ref="multipleTable"
          v-setTableHei
        >
          <ElTableColumn type="selection" width="40" />
          <ElTableColumn
            prop="box_name"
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
            prop="first_addr"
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
            prop="line_name"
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
  </el-dialog>
</template>

<script setup lang="ts">
import { reactive, onMounted, PropType, ref } from 'vue'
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
  FormRules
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
  page: 1,
  page_size: 5
})
const projectOptions = ref()
const listTable = ref()
const RefmapEdit = ref(null)

const emit = defineEmits(['save'])
onMounted(() => {
  console.log(props.projectCode, 'props.projectCode')
  searchFilters.project_code = props.projectCode
  getProject()
  getlist()
})

const setDialog = async () => {
  editDialogShow.value = true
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
  getDeviceTopologyLineApi(searchFilters).then((res) => {
    // console.log(res.data.data, 'res---getlist')
    // listTable.value = res.data.data
    totalCount.value = res.data.total
     let data = []
      let result = [...res.data.line_list].map((item) => {
        //挑出父元素中你需要的属性，组成同一个新的对象，这里我去掉了dinnerStatistic
        let one = {
          box_code: item.box_code,
          channel_addr: item.channel_addr,
          channel_name: item.channel_name,
          channel_type: item.channel_type,
          line_id: item.line_id
        }
        //遍历每个子元素
        item.deviceList.map((info) => {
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
      if (data[i].customNo === data[i - 1].customNo) {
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
  if (columnIndex < 4) {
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
