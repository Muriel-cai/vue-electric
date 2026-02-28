<template>
  <!--项目-->
  <el-drawer v-model="drawerShow" width="50em" title="新增项目信息" draggable>
    <el-input placeholder="输入关键字进行过滤" v-model="filterText" clearable />
    <el-tree
      class="filter-tree"
      ref="filterTree"
      node-key="code"
      :data="projectData"
      show-checkbox
      :props="defaultProps"
      :filter-node-method="filterNode"
      default-expand-all
      :default-checked-keys="projectCodes"
    />
    <template #footer>
      <span class="dialog-footer text-right">
        <el-button type="primary" @click="handleSaveInfo()"> 确定 </el-button>
        <el-button @click="closeDialog">取消</el-button>
      </span>
    </template>
  </el-drawer>
</template>

<script setup lang="ts">
import { reactive, onMounted, watch, ref, defineExpose } from 'vue'
import { ElTree, ElInput, ElButton, ElDrawer, ElMessage } from 'element-plus'
import { addUserProjectsApi } from '@/api/user'
import { getProjectListApi } from '@/api/project'
const drawerShow = ref(false)
const props = defineProps({
  userId: {
    type: Number,
    default: 1
  },
  projectCodes: {
    type: Array,
    default: () => []
  }
})
const defaultProps = {
  children: 'children',
  label: 'name',
  value: 'code'
}
const filterTree = ref<InstanceType<typeof ElTree>>(null) // 补充树的类型
const projectData = ref([])
const filterText = ref('')
const checkedProjectCodes = ref([...props.projectCodes])
const projectCodes = ref(props.projectCodes)
const userId = ref(props.userId)
const emit = defineEmits(['save'])

watch(filterText, (newVal) => {
  if (filterTree.value) {
    filterTree.value.filter(newVal)
    filterTree.value.setCheckedKeys(checkedProjectCodes.value)
  }
})

onMounted(() => {})

const setDialog = async () => {
  drawerShow.value = true
  userId.value = props.userId
  projectCodes.value = props.projectCodes
  checkedProjectCodes.value = [...props.projectCodes]
  console.log(projectCodes.value, 'projectCodes.value')
  getProjectList()
}

function filterNode(value: string, data: any) {
  if (!value) return true
  const nodeName = data.name || '' // 防止name为undefined
  return nodeName.indexOf(value) !== -1
}

const getProjectList = async () => {
  await getProjectListApi({
    page: 1,
    page_size: 1000
  })
    .then((res) => {
      projectData.value = res.data.data
      nextTick(() => {
        if (filterTree.value) {
          filterTree.value.setCheckedKeys(checkedProjectCodes.value)
        }
      })
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}

defineExpose({ setDialog })

/**保存 */
const handleSaveInfo = async () => {
  const checkedNodes = filterTree.value?.getCheckedNodes() || []
  const checkedCodes = checkedNodes.map((node) => node.code)
  try {
    await addUserProjectsApi({
      user_id: userId.value,
      project_codes: checkedCodes
    })
    ElMessage.success('新增成功')
    emit('save') // 通知父组件刷新
    drawerShow.value = false
    checkedProjectCodes.value = checkedCodes
  } catch (err) {
    console.log(err, 'err')
    ElMessage.error('新增失败')
  }
}

const closeDialog = () => {
  drawerShow.value = false
  filterText.value = '' // 关闭弹窗清空筛选
  nextTick(() => {
    if (filterTree.value) {
      filterTree.value.setCheckedKeys(checkedProjectCodes.value)
    }
  })
}
</script>
