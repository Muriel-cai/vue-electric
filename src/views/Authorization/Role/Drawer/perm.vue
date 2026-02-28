<template>
  <el-drawer v-model="editDialogShow" width="50em" title="角色权限配置" draggable>
    <el-tabs class="details-tabs" v-model="activeName">
      <el-tab-pane label="角色权限" name="rolePerm" lazy>
        <el-scrollbar :height="boxHei">
          <div>
            <el-tree
              class="filter-tree"
              ref="roleRightTreeRef"
              node-key="menu_id"
              :data="menuTreeData"
              show-checkbox
              :props="defaultProps"
              default-expand-all
              :default-checked-keys="roleMenus"
            />
          </div>
        </el-scrollbar>
      </el-tab-pane>
      <el-tab-pane label="操作权限" name="btnPerm" lazy>
        <el-scrollbar :height="boxHei">
          <el-tree
            :data="authTreeData"
            :props="btnProps"
            node-key="category_id"
            ref="btnTreeRef"
            show-checkbox
            default-expand-all
            :default-checked-keys="btnData"
          />
        </el-scrollbar>
      </el-tab-pane>
    </el-tabs>
    <template #footer>
      <span class="dialog-footer text-right">
        <el-button type="primary" @click="handleSaveInfo()"> 确定 </el-button>
        <el-button @click="closeDrawer">取消</el-button>
      </span>
    </template>
  </el-drawer>
</template>

<script setup lang="ts">
import { reactive, onMounted, PropType, ref, defineExpose } from 'vue'
import {
  ElForm,
  ElFormItem,
  ElTree,
  ElInput,
  ElInputNumber,
  ElButton,
  ElDrawer,
  ElMessage,
  FormRules,
  FormInstance,
  ElScrollbar,
  ElTag,
  ElTabs,
  ElTabPane
} from 'element-plus'
import {
  getRoleRightListApi,
  saveRoleRightApi,
  getRoleMenusApi,
  saveRoleMenusApi
} from '@/api/role'
import { getMenuTreeListApi } from '@/api/menu'
import { getAuthCategoriesTreeApi } from '@/api/role'
const Drawer = ref(false)
const ruleFormRef = ref<FormInstance>()
const props = defineProps({
  paramData: {
    type: Object as PropType<any>,
    default: () => {}
  },
  id: {
    type: Number,
    default: () => 0
  }
})
const authInfo = reactive({
  role_id: 0,
  menu_ids: [],
  auth_ids: []
})
const auth_ids = ref([])
const RefmapEdit = ref(null)
const activeName = ref('rolePerm')
const roleRightTreeRef = ref<InstanceType<typeof ElTree>>()
const btnTreeRef = ref<InstanceType<typeof ElTree>>()
const menuTreeData = ref([])
const roleMenus = ref([])
const authTreeData = ref([])
const btnData = ref([])
const editDialogShow = ref(false)
const emit = defineEmits(['save'])
const defaultProps = {
  children: 'children',
  label: 'title',
  value: 'menu_id'
}
const btnProps = {
  children: 'children',
  label: 'name',
  value: 'category_id'
}
const boxHei = ref('calc(100vh - 300px)')
onMounted(() => {})
const setDialog = async () => {
  editDialogShow.value = true
  authInfo.role_id = props.id
  // 顺序1：先加载菜单树和操作权限树（确保ElTree有数据）
  await Promise.all([getMenulist(), getAuthTree()])
  // 顺序2：再加载角色已选数据（此时树已渲染，ID匹配生效）
  await Promise.all([getRoleMenus(), getRoleRightList()])
}
// 获取菜单树
const getMenulist = async () => {
  await getMenuTreeListApi()
    .then((res) => {
      console.log('getSysMenuList', res.data)
      menuTreeData.value = res.data
    })
    .catch((err) => {
      console.log(err)
    })
}
// 获取操作权限树
const getAuthTree = () => {
  getAuthCategoriesTreeApi()
    .then((res) => {
      console.log('res', res.data)
      authTreeData.value = res.data
    })
    .catch((err) => {
      console.log(err)
    })
}
//
const getRoleRightList = async () => {
  console.log(authInfo.role_id, 'authInfo.role_id')
  let role = {
    role_id: authInfo.role_id
  }
  await getRoleMenusApi(role)
    .then((res) => {
      const originData = res.data.data || []
      // 2. 遍历数组，为每一项添加 children: []
      roleMenus.value = recursionExtractIds(res.data, 'menu_id')
      console.log(roleMenus.value, 'roleMenus.value')
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}
const getRoleMenus = async () => {
  let role = {
    role_id: authInfo.role_id
  }
  await getRoleRightListApi(role)
    .then((res) => {
      btnData.value = recursionExtractIds(res.data, 'id')
      console.log(btnData.value, 'btnData.value')
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}
const handleSaveInfo = async () => {
  if (activeName.value === 'rolePerm') {
    let menu_ids = roleRightTreeRef.value?.getCheckedKeys() || []
    await saveRoleMenusApi({
      role_id: authInfo.role_id,
      menu_ids: menu_ids
    })
      .then((res) => {})
      .catch((err) => {
        console.log(err, 'err')
      })
  } else {
    let auth_ids = btnTreeRef.value?.getCheckedKeys() || []
    await saveRoleRightApi({
      role_id: authInfo.role_id,
      auth_ids: auth_ids
    })
      .then((res) => {})
      .catch((err) => {
        console.log(err, 'err')
      })
  }
  ElMessage.success('保存成功')
  editDialogShow.value = false
}
defineExpose({ setDialog })
/**
 * 通用递归提取树形结构中的目标ID（支持menu_id/category_id等）
 * @param treeData 树形数据（接口返回的角色已选数据）
 * @param targetKey 目标ID字段名（如'menu_id'/'category_id'）
 * @returns 提取的ID数组（用于ElTree的default-checked-keys）
 */
const recursionExtractIds = (treeData: any[], targetKey: string): number[] => {
  let ids: number[] = []
  if (!Array.isArray(treeData)) return ids

  treeData.forEach((node) => {
    // 1. 提取当前节点的目标ID（确保ID为数字类型，避免字符串匹配问题）
    if (node[targetKey] !== undefined && node[targetKey] !== null) {
      ids.push(Number(node[targetKey]))
    }
    // 2. 递归处理子节点，合并子节点的ID
    if (node.children && node.children.length > 0) {
      ids = [...ids, ...recursionExtractIds(node.children, targetKey)]
    }
  })
  return ids
}
const closeDrawer = () => {
  // 关闭弹窗
  editDrawerShow.value = false
  // form表单Ref清空表单中的值
  ruleFormRef.value?.resetFields()
}
</script>
<style scoped lang="less">
:deep(.el-drawer__header) {
  margin-bottom: 0 !important;
}
</style>
