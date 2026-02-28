<template>
  <!--项目-->
  <el-drawer
    v-model="editDialogShow"
    size="500px"
    :title="`${editType.value === 'add' ? '新增定时器' : '修改定时器'}`"
    draggable
  >
    <p v-if="editType.value === 'edit'"
      >{{ props.paramData.box_name }}{{ props.paramData.box_code }}</p
    >
    <el-form
      ref="ruleFormRef"
      :rules="formRules"
      :model="pageData"
      label-width="80px"
      class="demo-ruleForm px-10px pt-20px"
      size="default"
    >
      <el-form-item label="运行日:" prop="selectedIndexes">
        <el-checkbox-group v-model="pageData.selectedIndexes" @change="handleChange">
          <el-checkbox v-for="item in weeksList" :key="item.id" :label="item.id">
            {{ item.name }}
          </el-checkbox>
        </el-checkbox-group>
      </el-form-item>
      <el-form-item label="运行时间" prop="exe_time">
        <el-time-picker
          v-model="pageData.exe_time"
          placeholder="请选择运行时间"
          format="HH:mm"
          value-format="HH:mm"
        />
      </el-form-item>
      <el-form-item label="运行操作" prop="op_code">
        <el-switch
          v-model="pageData.op_code"
          inline-prompt
          :active-value="1"
          :inactive-value="0"
          style="--el-switch-on-color: #14b0bc"
          active-text="合闸"
          inactive-text="分闸"
        />
      </el-form-item>
      <el-form-item label="线路" prop="node_list">
        <el-table
          style="width: 100%"
          max-height="320px"
          overflow-y="auto"
          row-key="channel_addr"
          :data="lineList"
          element-loading-text="加载中"
          v-loading="loading"
          class="listTable"
          @selection-change="handleSelectionChange"
          :header-cell-style="{
            background: '#1F2220  !important'
          }"
          :cell-style="{
            background: '#1F2229 !important'
          }"
          ref="multipleTable"
          v-setTableHei
        >
          <ElTableColumn type="selection" width="40" />
          <ElTableColumn
            prop="channel_name"
            label="线路名称"
            header-align="center"
            align="center"
            minWidth="180"
            show-overflow-tooltip
          />
        </el-table>
      </el-form-item>
    </el-form>
    <template #footer>
      <span class="dialog-footer text-right">
        <el-button type="primary" @click="handleSaveInfo(ruleFormRef)"> 确定 </el-button>
        <el-button @click="closeDialog">取消</el-button>
      </span>
    </template>
  </el-drawer>
</template>
<script setup lang="ts">
import { reactive, onMounted, PropType, ref, defineExpose, nextTick } from 'vue'
import { addTimerApi, updateTimerApi } from '@/api/safety/device'
import {
  ElForm,
  ElFormItem,
  ElInput,
  ElSwitch,
  ElCheckbox,
  ElCheckboxGroup,
  ElCheckboxButton,
  ElInputNumber,
  ElTimePicker,
  ElButton,
  ElDrawer,
  ElMessage,
  FormRules,
  FormInstance,
  ElTag,
  ElTable,
  ElTableColumn
} from 'element-plus'
import { getLinelistApi } from '@/api/safety/device.ts'
import { formatDate } from '@/utils/date'
// import { regionData } from 'element-china-area-data'
// import { string } from 'vue-types'
const multipleTable = ref<InstanceType<typeof ElTable>>()
const editDialogShow = ref(false)
const loading = ref(false)
const lineList = ref([])
const weeksList = [
  { id: 0, name: '周日' },
  { id: 1, name: '周一' },
  { id: 2, name: '周二' },
  { id: 3, name: '周三' },
  { id: 4, name: '周四' },
  { id: 5, name: '周五' },
  { id: 6, name: '周六' }
]
const ruleFormRef = ref<FormInstance>()
const props = defineProps({
  paramData: {
    type: Object,
    default: () => {}
  },
  editType: {
    type: String,
    default: () => 'add'
  }
})
const weekMarkArray = ref(Array(7).fill(0))
const pageData = reactive({
  box_code: '',
  gw_code: '',
  selectedIndexes: [],
  node_list: [],
  repeat: '',
  exe_time: '',
  op_code: 1
})
const RefmapEdit = ref(null)
const driverRules = reactive<FormRules>({
  // nodeNo: [{ required: true, message: '请输入设备节点号(1~32)', trigger: 'blur' }],
  // lineName: [{ required: true, message: '请输入线路名称', trigger: 'blur' }]
})
// 核心修改：添加表单验证规则
const formRules = reactive<FormRules>({
  // 运行日验证：至少选择一个
  selectedIndexes: [
    {
      required: true,
      type: 'array',
      min: 1,
      message: '请至少选择一个运行日',
      trigger: 'change'
    }
  ],
  // 运行时间验证：不能为空
  exe_time: [
    {
      required: true,
      message: '请选择运行时间',
      trigger: 'blur'
    }
  ],
  // 线路验证：至少选择一个
  node_list: [
    {
      required: true,
      type: 'array',
      min: 1,
      message: '请至少选择一个线路',
      trigger: 'change'
    }
  ]
})

const emit = defineEmits(['save'])
onMounted(() => {})
const setDialog = async () => {
  editDialogShow.value = true
  console.log(props.paramData, 'props.paramData')
  // 编辑模式下回显数据时处理运行日
  if (props.editType === 'edit') {
    pageData.selectedIndexes = generateIndexArray(props.paramData.repeatNum)
    pageData.exe_time = props.paramData.exe_time || ''
    pageData.op_code = props.paramData.op_code ?? 1
    pageData.cid = props.paramData.cid
    pageData.node_list = props.paramData.nodeList
    pageData.repeat = generateMarkArray(pageData.selectedIndexes)
  }
  getlist()
}
// 获取线路信息
const getlist = async () => {
  loading.value = true
  try {
    const res = await getLinelistApi({ box_code: props.paramData.box_code })
    lineList.value = res.data
    loading.value = false
    if (props.editType === 'edit' && pageData.node_list.length) {
      multipleTable.value?.clearSelection()
      await nextTick()
      if (!multipleTable.value) return
      const plainNodeList = [...pageData.node_list]
      // 遍历匹配已选线路
      lineList.value.forEach((row) => {
        if (!row || row.channel_addr === undefined) return
        const isMatch = plainNodeList.some((id) => {
          const nodeIdNum = Number(id) // node_list 元素转数字
          const channelAddrNum = Number(row.channel_addr) // 表格行地址转数字
          return nodeIdNum === channelAddrNum // 数字类型严格匹配
        })
        // console.log(plainNodeList, 'row.channel_addr', row.channel_addr)
        if (isMatch) {
          multipleTable.value?.toggleRowSelection(row, true)
        }
      })
    }
  } catch (err) {
    console.error('获取线路列表失败:', err)
    loading.value = false
  }
}
function handleChange(val) {
  console.log(val, 'repeat')
  pageData.repeat = generateMarkArray(val)
}
function handleSelectionChange(val) {
  // console.log(val, '多选结果')
  let arr: Array<number> = []
  val.forEach((item) => {
    arr.push(item.channel_addr)
  })
  arr = Array.from(new Set(arr))
  pageData.node_list = [...arr]
  // console.log(arr, '---', gateObj)
}
// 将星期转化为对应的数值 1 和0
const generateMarkArray = (selected) => {
  const arr = Array(7).fill(0)
  selected.forEach((index) => {
    if (index >= 0 && index <= 6) {
      // 边界校验，防止下标越界
      arr[index] = 1
    }
  })
  let reArr = arr.join('')
  console.log(reArr, 'arr')
  return reArr
}
// 将对应的数值转化为星期
const generateIndexArray = (markNum) => {
  if (!markNum) return [] // 空值处理
  const markArray = markNum.split('').reverse()
  // 边界校验：确保输入是数组且长度为7
  if (!Array.isArray(markArray) || markArray.length !== 7) {
    console.warn('输入必须是长度为7的数组')
    return []
  }
  // 遍历数组，收集值为1的下标
  const indexArray: number[] = []
  markArray.forEach((val, idx) => {
    if (val === '1') {
      indexArray.push(idx)
    }
  })
  return indexArray
}
//
defineExpose({ setDialog })
/**保存 */
const handleSaveInfo = async () => {
  // await ruleFormRef.value?.validate()
  if (!pageData.node_list.length) {
    ElMessage.error('请选择线路')
    return
  }
  console.log(pageData, 'pageData---保存')
  try {
    const valid = await ruleFormRef.value?.validate()
    if (!valid) return // 验证失败则返回

    // 补充必要的参数
    pageData.box_code = props.paramData.box_code || ''
    pageData.gw_code = props.paramData.gw_code || ''
    //  pageData.repeat =
    console.log(pageData, 'pageData---保存')

    // 根据新增/修改调用不同接口
    const api = props.editType === 'add' ? addTimerApi : updateTimerApi
    const res = await api(pageData)

    if (res.code === 200) {
      ElMessage.success(
        props.editType === 'add' ? '新增成功,请1分钟后刷新列表' : '修改成功,请1分钟后刷新列表'
      )
      emit('save')
      closeDialog()
    } else {
      ElMessage.error(res.msg || '操作失败')
    }
  } catch (error) {
    console.error('表单验证失败:', error)
    ElMessage.error('请完成必填项的填写')
  }
}

const closeDialog = () => {
  // 关闭弹窗

  editDialogShow.value = false
  // form表单Ref清空表单中的值
  ruleFormRef.value?.resetFields()
  // 2. 强制清空 node_list
  pageData.node_list = []
  // 3. 清空表格选中状态
  multipleTable.value?.clearSelection()
  // 4. 清空其他临时数据（可选）
  pageData.selectedIndexes = []
  pageData.exe_time = ''
}
</script>
