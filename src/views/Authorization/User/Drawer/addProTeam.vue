<template>
  <!--项目-->
  <el-drawer v-model="drawerShow" width="50em" title="新增项目组" draggable>
    <el-input placeholder="输入关键字进行过滤" v-model="filterText" clearable />
    <el-scrollbar :height="boxHei">
      <div>
        <el-tree
          class="filter-tree"
          ref="filterTree"
          node-key="id"
          :data="treeData"
          show-checkbox
          check-strictly="true"
          :props="defaultProps"
          :filter-node-method="filterNode"
          default-expand-all
          :default-checked-keys="codeIds"
        />
      </div>
    </el-scrollbar>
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
import { ElTree, ElInput, ElButton, ElDrawer, ElScrollbar, ElMessage } from 'element-plus'
import { addUserProjectGroupsApi } from '@/api/user'
import { getProjectGroupsTreeApi } from '@/api/project'
const drawerShow = ref(false)
const props = defineProps({
  userId: {
    type: Number,
    default: 1
  },
  codes: {
    type: Array,
    default: () => []
  }
})
const defaultProps = {
  children: 'children',
  label: 'name',
  value: 'id'
}
const filterTree = ref<InstanceType<typeof ElTree>>(null) // 补充树的类型
const treeData = ref([])
const filterText = ref('')
const checkedCodes = ref([...props.codes])
const codeIds = ref(props.codes)
const userId = ref(props.userId)
const emit = defineEmits(['save'])
const boxHei = ref('calc(100vh - 400px)')
watch(filterText, (newVal) => {
  if (filterTree.value) {
    filterTree.value.filter(newVal)
    filterTree.value.setCheckedKeys(checkedCodes.value)
  }
})

onMounted(() => {})

const setDialog = async () => {
  drawerShow.value = true
  userId.value = props.userId
  codeIds.value = props.codes
  checkedCodes.value = [...props.codes]
  console.log(codeIds.value, 'codeIds.value')
  getList()
}

function filterNode(value: string, data: any) {
  if (!value) return true
  const nodeName = data.name || '' // 防止name为undefined
  return nodeName.indexOf(value) !== -1
}

const getList = async () => {
  await getProjectGroupsTreeApi()
    .then((res) => {
      treeData.value = res.data
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}

defineExpose({ setDialog })

/**保存 */
const handleSaveInfo = async () => {
  const checkedNodes = filterTree.value?.getCheckedNodes() || []
  const checkedCodes = checkedNodes.map((node) => node.id)
  try {
    await addUserProjectGroupsApi({
      user_id: userId.value,
      group_ids: checkedCodes
    })
    ElMessage.success('新增成功')
    emit('save') // 通知父组件刷新
    drawerShow.value = false
    checkedCodes.value = checkedCodes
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
      filterTree.value.setCheckedKeys(checkedCodes.value)
    }
  })
}
</script>
