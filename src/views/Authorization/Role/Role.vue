<template>
  <div>
    <!--工具栏-->
    <div class="relative pt-1px mb-12px bg-[var(--conteng-bg-color)]">
      <div>
        <ElForm ref="from" :model="searchFilters">
          <dl class="flex justify-between items-center">
            <dd class="flex flex-wrap" style="margin: 0 12px">
              <ElFormItem class="mr-12px">
                <ElInput
                  v-model="searchFilters.role_name"
                  clearable
                  placeholder="名称"
                  @keyup.enter="getRoleList"
                />
              </ElFormItem>
              <ElFormItem class="mr-12px">
                <ElButton label="查询" perms="sys:menu:view" type="primary" @click="getRoleList">
                  <ElIcon><Search /></ElIcon>查询
                </ElButton>
              </ElFormItem>
              <ElFormItem class="mr-12px"> <el-button @click="reset">重置 </el-button> </ElFormItem>
            </dd>
          </dl>
        </ElForm>
      </div>
    </div>
    <div class="my-12px">
      <ElButton type="primary" @click="handleEdit(1, '')">新增</ElButton>
    </div>
    <!--表格树内容栏-->
    <div class="tableBox mb-12px">
      <div class="RadiusButtom">
        <ElTable
          :data="tableRoleDataList"
          style="width: 100%"
          rowKey="role_id"
          element-loading-text="加载中"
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
            prop="role_id"
            label="角色编码"
            minWidth="120"
            show-overflow-tooltip
            header-align="center"
            align="center"
          />
          <ElTableColumn
            prop="role_name"
            width="150"
            label="角色名称"
            minWidth="150"
            show-overflow-tooltip
            header-align="center"
            align="center"
          />
          <ElTableColumn
            prop="visible"
            header-align="center"
            align="center"
            width="150"
            label="状态"
          >
            <template #default="scope">
              <ElTag :type="scope.row.visible === 1 ? 'success' : 'warning'" size="small">{{
                scope.row.visible === 1 ? '正常' : '停用'
              }}</ElTag>
            </template>
          </ElTableColumn>
          <ElTableColumn
            prop="can_modify"
            header-align="center"
            align="center"
            width="150"
            label="状态"
          >
            <template #default="scope">
              <ElTag :type="scope.row.can_modify === 1 ? 'success' : 'warning'" size="small">{{
                scope.row.can_modify === 1 ? '可修改' : '不可修改'
              }}</ElTag>
            </template>
          </ElTableColumn>
          <ElTableColumn
            prop="create_time"
            label="创建时间"
            minWidth="120"
            show-overflow-tooltip
            header-align="center"
            align="center"
          />
          <ElTableColumn
            prop="role_desc"
            label="角色描述"
            minWidth="120"
            show-overflow-tooltip
            header-align="center"
            align="center"
          />
          <ElTableColumn
            prop="sort_no"
            width="150"
            label="排序"
            minWidth="150"
            show-overflow-tooltip
            header-align="center"
            align="center"
          />
          <ElTableColumn
            fixed="right"
            header-align="center"
            align="center"
            width="285"
            label="操作"
          >
            <template #default="scope">
              <ElButton
                link
                size="small"
                perms="sys:menu:edit"
                type="primary"
                @click="handleRoleRight(scope.row.role_id)"
                >角色权限</ElButton
              >
              <ElButton
                link
                size="small"
                label="编辑"
                type="primary"
                perms="sys:menu:edit"
                @click="handleEdit(2, scope.row)"
                >编辑</ElButton
              >
              <el-popconfirm
                width="200"
                title="删除此角色，是否继续？"
                @confirm="handleDelete(scope.row.role_id)"
              >
                <template #reference>
                  <el-button type="primary" link @click.stop="" perms="sys:menu:delete"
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

      <div class="mb-10px mt-5px flex justify-end paginationBox">
        <ElPagination
          v-model:current-page="searchFilters.page"
          v-model:page-size="searchFilters.page_size"
          :page-sizes="[20, 100, 200, 500, 1000]"
          layout="total, sizes, prev, pager, next, jumper"
          :total="totalCount"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </div>
    <DrawerEdit
      ref="RefRoleEdit"
      :id="roleId"
      :paramData="paramRoleData"
      @save="getRoleList"
      :editType="editRoleType"
    />
    <DrawerPerm ref="RefPremEdit" :id="roleId" @save="getPremlist" />
  </div>
</template>
<script setup lang="ts">
import { reactive, ref, watch, onMounted, nextTick } from 'vue'
import {
  ElForm,
  ElFormItem,
  ElInput,
  ElTable,
  ElTableColumn,
  ElButton,
  ElDialog,
  ElTag,
  ElTree,
  ElSelect,
  ElOption,
  ElIcon,
  ElPagination,
  ElMessage,
  ElMessageBox,
  ElPopconfirm
} from 'element-plus'
import { Search, Plus } from '@element-plus/icons-vue'
import {
  getRoleListApi,
  getRoleRightListApi,
  addRoleApi,
  updateRoleApi,
  delRoleApi,
  saveRoleRightApi,
  getRoleMenusApi,
  saveRoleMenusApi,
  getRoleApi
} from '@/api/role'
import { SearchRoleType, RoleRightType, RightType } from '@/api/systemman/roleman/types'
import { TreeKey } from 'element-plus/es/components/tree/src/tree.type'
import { extend, pick } from 'lodash-es'
import DrawerEdit from './Drawer/edit.vue'
import DrawerPerm from './Drawer/perm.vue'
const searchFilters = reactive({
  role_name: '',
  page: 1,
  page_size: 20
})

const roleInfo = reactive({
  role_id: 0,
  role_name: '',
  can_modify: undefined,
  role_desc: 0,
  sort_no: undefined,
  visible: undefined
})
const tableRoleDataList = ref()
const totalCount = ref(0)
const roleInfoDialogShow = ref(false)
const roleRightListDialogShow = ref(false)
let roleInfoDialogMode = 1 // 1-新增 2-修改

const roleRightTreeRef = ref<InstanceType<typeof ElTree>>()
const roleRightTreeData = ref()
const roleRightFilter = ref('')
const RefRoleEdit = ref(null)
const roleId = ref(null)
const paramRoleData = reactive({
  role_id: 0,
  role_name: '',
  can_modify: undefined,
  role_desc: '',
  sort_no: undefined,
  visible: undefined
})
const RefPremEdit = ref(null)
// const defaultProps = {
//   children: 'children',
//   label: 'menuName',
//   id: 'menuId'
// }

interface RoleTree {
  menuId: number
  menuName: string
  children?: RoleTree[]
}
const editRoleType = ref<null | number>()
onMounted(() => {
  searchFilters.pageIndex = 1
  getRoleList()
})

watch(roleRightFilter, (val) => {
  roleRightTreeRef.value!.filter(val)
})

function AddAction() {
  console.log('add')
  roleInfo.role_id = 0
  roleInfo.role_name = ''
  roleInfo.can_modify = 0
  roleInfo.role_desc = ''
  roleInfoDialogMode = 1
  roleInfoDialogShow.value = true
}
function handleDelete(roleId) {
  // extend(roleInfo, pick(row, 'role_id', 'role_name', 'can_modify', 'role_desc', 'sort_no', 'visible'))
  delRoleApi({ role_id: roleId })
    .then(() => {
      ElMessage.success('删除成功！')
      getRoleList()
    })
    .catch((err) => {
      console.log(err)
    })
}
function handleRoleRight(id) {
  roleId.value = id
  // roleInfo.roleId = row.roleId
  // roleInfo.role_name = row.role_name
  // roleInfo.status = row.status
  // roleInfo.remark = row.remark
  // getRoleRightList(row.roleId)
  // roleRightListDialogShow.value = true
  // console.log(row)

  nextTick(() => {
    RefPremEdit.value.setDialog()
  })
}

function hangldeSaveRoleRightList() {
  let rightlist = roleRightTreeRef.value!.getHalfCheckedKeys()
  let rightlist2 = roleRightTreeRef.value!.getCheckedKeys(false)
  rightlist.push(...rightlist2)
  console.log(rightlist)
  saveRoleRightList(roleInfo.roleId, rightlist)
}
const getRoleList = async () => {
  await getRoleListApi(searchFilters as SearchRoleType)
    .then((res) => {
      console.log('res', res.data)
      totalCount.value = res.data.total
      tableRoleDataList.value = res.data.data
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}
const handleEdit = (type, row) => {
  roleId.value = row.role_id
  editRoleType.value = type
  if (type == 2) {
    extend(
      paramRoleData,
      pick(row, 'role_id', 'role_name', 'can_modify', 'role_desc', 'sort_no', 'visible')
    )
    console.log(paramRoleData, '==paramRoleData')
  } else {
    Object.assign(paramRoleData, {
      role_id: 0,
      role_name: '',
      can_modify: undefined,
      role_desc: '',
      sort_no: undefined,
      visible: undefined
    })
  }
  nextTick(() => {
    RefRoleEdit.value.setDialog()
  })
}
const getRoleRightList = async (roleId: number) => {
  let role = {
    roleId: roleId
  }
  await getRoleRightListApi(role)
    .then((res) => {
      console.log('res', res.data)
      roleRightTreeData.value = res.data.sysList
      roleRightTreeRef.value!.setCheckedKeys(res.data.rightList, true)
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}

const roleRightTreefilterNode = (value: string, data: RoleTree) => {
  if (!value) return true
  console.log('roleRightTreefilterNode', value, data)
  return data.menuName.includes(value)
}

const handleSizeChange = (val: number) => {
  console.log(`${val} items per page`)
  searchFilters.page = val
  getRoleList()
}
const handleCurrentChange = (val: number) => {
  console.log(`current page: ${val}`)
  searchFilters.page = val
  getRoleList()
}

/**重置*/
function reset() {
  searchFilters.role_name = ''
}
</script>
<style lang="less" scoped></style>
