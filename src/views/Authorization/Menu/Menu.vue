<script setup lang="ts">
import { reactive, ref } from 'vue'
import {
  ElForm,
  ElFormItem,
  FormRules,
  FormInstance,
  ElInput,
  ElTable,
  ElTableColumn,
  ElTreeSelect,
  ElRadioGroup,
  ElInputNumber,
  ElRadio,
  ElButton,
  ElTag,
  ElDrawer,
  ElMessage,
  ElPopconfirm
} from 'element-plus'
import { Search, Plus } from '@element-plus/icons-vue'
import { getMenuTreeListApi, addMenuApi, updateMenuApi, delMenuApi } from '@/api/menu'
import { getMenuApi } from '@/api/login'
import { SearchMenuType } from '@/api/systemman/menuman/types'
import { onMounted } from 'vue'
import { number } from 'vue-types'
import { extend, pick } from 'lodash-es'
import { flattenToNestedRoutes } from '@/store/flattenToNestedRoutes'
import { transformToStandardRoute } from '@/views/Login/components/setRouter'
const filters = reactive({
  name: ''
})
const DrawerShow = ref(false)
const searchFilters = reactive<userSearchType>({
  // real_name: '',
  // login_name: '',
  // dept_id: undefined,
  // state: undefined,
  // page: 1,
  // page_size: 20
  menu_name: '',
  title: '',
  status: undefined,
  parent_id: undefined,
  page: 1,
  page_size: 100
})
const loading = ref(false)
const tableTreeDdata = ref()
const menuTreeData = ref()
const editType = ref(1)
// 路由配置参考https://element-plus-admin-doc.cn/guide/router.html
let menuInfo = reactive({
  // menuName: '', // 菜单中文名称
  menu_name: '',
  parent_id: undefined, //parentId父菜单ID，一级菜单为0
  title: '', // 标题名称
  menu_id: undefined, // menuId编号
  level: undefined, // 层级-0 顶层
  redirect_url: '',
  route_url: '', //菜单URL,类型：1.普通页面（如用户管理， /sys/user） 2.嵌套完整外部页面，以http(s)开头的链接 3.嵌套服务器页面，使用iframe:前缀+目标URL(如SQL监控， iframe:/druid/login.html, iframe:前缀会替换成服务器地址)
  component_url: '', // component组件路由地址
  status: undefined, // 状态 0-使用 1-禁用
  icon: '', //菜单图标
  sort_no: undefined // //菜单排序 升序
  // type: undefined, //类型   0：目录   1：菜单   2：按钮
  // perm: '', //授权(多个用逗号分隔，如：sys:user:add,sys:user:edit)
  //
  // affix: false, //如果设置为true，则会一直固定在tag项中(默认 false)
  // alwaysShow: true, //是否显示 默认false (子级children数量大于1时显示根目录)
  // noCache: false, //是否缓存
  // activeMenu: '', // 激活菜单名称
  // noTagView: false, //是否显示标签
  // hidden: false, //当设置 true 的时候该路由不会再侧边栏出现 如404，login等页面(默认 false)
  // breadcrumb: true, // 如果设置为false，则不会在breadcrumb面包屑中显示
  // noTagsView: true //如果设置为true，则不会出现在tag中(默认 false)
  // isOutlink: 0 // 是否外链
  // orderNum: undefined, // //菜单排序 升序
})

const defaultProps = {
  children: 'children',
  label: 'title',
  value: 'menu_id'
}
const ruleFormRef = ref<FormInstance>()
const menuRules = reactive<FormRules>({
  // level: { required: true, message: '请输入层级', trigger: 'blur' },
  // parentId: { required: true, message: '请选择所属层级', trigger: 'blur' },
  // parentId: { required: true, message: '请选择所属层级', trigger: 'blur' },
  // menuName: { required: true, message: '请输入菜单名称', trigger: 'blur' },
  // title: { required: true, message: '请输入标题名称', trigger: 'blur' }
  // level: [
  //   { required: true, message: '请输入层级', trigger: 'blur' },
  //   { min: 1, max: 30, message: '账号长度1到30', trigger: 'blur' }
  // ]
})
onMounted(() => {
  console.log(`the component is now mounted.`)
  getMenulist()
})
const getMenulist = async () => {
  await getMenuTreeListApi(searchFilters)
    .then((res) => {
      console.log('getSysMenuList', res.data)
      // const treeData = flattenToNestedRoutes(res.data.data)
      let datalist = [
        {
          menu_id: 0,
          title: '根部',
          children: []
        }
      ]
      datalist.push(...res.data)
      menuTreeData.value = datalist
      tableTreeDdata.value = res.data
    })
    .catch((err) => {
      console.log(err)
    })
}
//删除
const handleDelete = async (menuId) => {
  let data = {
    menu_id: menuId
  }
  await delMenuApi(data)
    .then((res) => {
      ElMessage({
        message: '删除成功',
        type: 'success'
      })
      getMenulist()
    })
    .catch((err) => {
      console.log(err)
    })
}
// function handleEdit(type, datarow) {
//   console.log('编辑', datarow)
// }
function handleEdit(type, row) {
  editType.value = type
  console.log(editType, '====row', row)
  if (type == 2) {
    ;(menuInfo.menu_name = row.menu_name), // 菜单名称
      (menuInfo.parent_id = row.parent_id), //父菜单ID，一级菜单为0
      (menuInfo.title = row.title), // 标题名称
      (menuInfo.menu_id = row.menu_id), // 编号
      (menuInfo.sort_no = row.sort_no), // //菜单排序 升序
      (menuInfo.redirect_url = row.redirect_url),
      (menuInfo.route_url = row.path), //菜单URL,类型：1.普通页面（如用户管理， /sys/user） 2.嵌套完整外部页面，以http(s)开头的链接 3.嵌套服务器页面，使用iframe:前缀+目标URL(如SQL监控， iframe:/druid/login.html, iframe:前缀会替换成服务器地址)
      (menuInfo.component_url = row.component_url), //
      (menuInfo.level = row.level), //层级
      (menuInfo.status = row.status), // 菜单状态
      (menuInfo.icon = row.icon) //菜单图标
    // (menuInfo.type = row.type), //类型   0：目录   1：菜单   2：按钮
    // (menuInfo.perm = row.meta.perm), //授权(多个用逗号分隔，如：sys:user:add,sys:user:edit)
    // (menuInfo.affix = row.meta.affix),
    // (menuInfo.alwaysShow = row.meta.alwaysShow),
    // (menuInfo.noCache = row.meta.noCache),
    // (menuInfo.activeMenu = row.meta.activeMenu),
    // (menuInfo.noTagView = row.meta.noTagView), //是否显示标签
    // (menuInfo.hidden = row.meta.hidden), // 当设置 true 的时候该路由不会再侧边栏出现 如404，login等页面(默认 false)
    // (menuInfo.breadcrumb = row.meta.breadcrumb), //如果设置为false，则不会在breadcrumb面包屑中显示(默认 true)
    // (menuInfo.noTagsView = row.meta.noTagsView), // 如果设置为true，则不会出现在tag中(默认 false)
    // (menuInfo.noCache = row.meta.noCache)
  } else {
    menuInfo.menu_id = undefined
  }

  DrawerShow.value = true
}
const handleNodeClick = (val) => {
  console.log(val, '---')
}

const handleSaveInfo = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  menuInfo.level = parseInt(menuInfo.level)
  menuInfo.status = parseInt(menuInfo.status)

  loading.value = true
  await formEl.validate((valid, fields) => {
    if (valid) {
      ;(editType.value == 1 ? addMenuApi(menuInfo) : updateMenuApi(menuInfo))
        .then((res) => {
          loading.value = false
          ElMessage({
            message: editType.value == 1 ? '新增成功' : '修改成功',
            type: 'success'
          })
          getMenulist()
          DrawerShow.value = false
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
</script>

<template>
  <div>
    <!--工具栏-->
    <!-- <div class="relative pt-1px mb-12px bg-[var(--conteng-bg-color)]">
      <div>
        <ElForm :inline="true" v-model="filters">
          <dl class="flex justify-between items-center">
            <dd class="flex flex-wrap" style="margin: 0 12px">
              <ElFormItem>
                <ElInput placeholder="名称" size="small" clearable v-model="filters.name" />
              </ElFormItem>
              <ElFormItem>
                <ElButton
                  :icon="Search"
                  label="查询"
                  size="small"
                  perms="sys:menu:view"
                  type="primary"
                  @click="getMenulist"
                  >查询</ElButton
                >
              </ElFormItem>
            </dd>
          </dl>
        </ElForm>
      </div>
    </div> -->
    <div class="my-12px">
      <ElButton type="primary" @click="handleEdit(1, {})">新增</ElButton>
    </div>
    <!--表格树内容栏-->

    <div class="tableBox mb-12px">
      <div class="RadiusButtom">
        <ElTable
          :data="tableTreeDdata"
          style="width: 100%"
          rowKey="menu_id"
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
            prop="title"
            header-align="left"
            align="left"
            width="280"
            label="组件名称"
          />
          <ElTableColumn
            prop="menu_name"
            header-align="center"
            align="center"
            type=""
            width="150"
            label="菜单名称"
          />
          <ElTableColumn header-align="center" align="center" label="图标">
            <template #default="scope">
              <Icon
                v-if="scope.row.icon"
                :icon="scope.row.icon"
                color="var(--el-color-primary)"
                :size="18"
              />
            </template>
          </ElTableColumn>
          <!-- <ElTableColumn prop="type" header-align="center" align="center" label="类型">
            <template #default="scope">
              <ElTag v-if="scope.row.type === 0" size="small">目录</ElTag>
              <ElTag v-else-if="scope.row.type === 1" size="small" type="success">菜单</ElTag>
              <ElTag v-else-if="scope.row.type === 2" size="small" type="info">按钮</ElTag>
            </template>
          </ElTableColumn> -->
          <!-- <ElTableColumn
            prop="meta.title"
            header-align="center"
            align="center"
            width="150"
            :show-overflow-tooltip="true"
            label="组件名称"
          /> -->
          <!-- <ElTableColumn
            prop="meta.perm"
            header-align="center"
            align="center"
            width="150"
            :show-overflow-tooltip="true"
            label="授权标识"
          /> -->
          <ElTableColumn prop="sort_no" header-align="center" align="center" label="排序" />
          <ElTableColumn prop="status" header-align="center" align="center" label="状态">
            <template #default="scope">
              <ElTag :type="scope.row.status === 1 ? 'success' : 'danger'" size="small">{{
                scope.row.status === 1 ? '正常' : '禁用'
              }}</ElTag>
            </template>
          </ElTableColumn>
          <!-- <ElTableColumn prop="meta.hidden" header-align="center" align="center" label="状态">
            <template #default="scope">
              <ElTag :type="scope.row.meta.hidden === false ? 'success' : 'danger'" size="small">{{
                scope.row.meta.hidden === false ? '正常' : '禁用'
              }}</ElTag>
            </template>
          </ElTableColumn> -->
          <ElTableColumn
            fixed="right"
            header-align="center"
            align="center"
            width="185"
            label="操作"
          >
            <template #default="scope">
              <ElButton
                link
                label="编辑"
                perms="sys:menu:edit"
                @click="handleEdit(2, scope.row)"
                type="primary"
                >编辑</ElButton
              >
              <el-popconfirm
                width="200"
                title="删除此菜单，是否继续？"
                @confirm="handleDelete(scope.row.menu_id)"
              >
                <template #reference>
                  <el-button type="primary" size="small" link @click.stop="" perms="sys:menu:delete"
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
      <el-drawer v-model="DrawerShow" size="40%" draggable>
        <template #header>
          <span>{{ editType === 1 ? '新增' : '编辑' }}菜单</span>
        </template>
        <ElForm
          ref="ruleFormRef"
          :rules="menuRules"
          :model="menuInfo"
          label-width="100px"
          class="demo-ruleForm"
          size="default"
          status-icon
        >
          <ElFormItem label="所属层级" prop="parent_id">
            <ElTreeSelect
              v-model="menuInfo.parent_id"
              :data="menuTreeData"
              check-strictly
              :props="defaultProps"
              @node-click="handleNodeClick"
              :render-after-expand="false"
              style="width: 100%"
            />
          </ElFormItem>
          <ElFormItem label="菜单名称" prop="title">
            <ElInput v-model="menuInfo.title" />
          </ElFormItem>
          <ElFormItem label="组件名称" prop="menu_name">
            <ElInput v-model="menuInfo.menu_name" />
          </ElFormItem>
          <ElFormItem label="组件路由地址" prop="component_url">
            <ElInput v-model="menuInfo.component_url" />
          </ElFormItem>
          <ElFormItem label="菜单URL" prop="route_url">
            <ElInput v-model="menuInfo.route_url" />
          </ElFormItem>
          <ElFormItem label="重定向地址" prop="redirect_url">
            <ElInput v-model="menuInfo.redirect_url" />
          </ElFormItem>
          <ElFormItem label="菜单Icon" prop="icon">
            <ElInput v-model="menuInfo.icon" />
          </ElFormItem>
          <ElFormItem label="层级" prop="level" type=" number">
            <ElInput v-model="menuInfo.level" />
          </ElFormItem>
          <!-- <ElFormItem label="排序" prop="sort_no" type=" number">
            <ElInput v-model="menuInfo.sort_no" />
          </ElFormItem> -->
          <!-- <ElFormItem label="授权" prop="perm">
            <ElInput v-model="menuInfo.perm" />
          </ElFormItem>
          <ElFormItem label="菜单类型" prop="type">
            <el-radio-group v-model="menuInfo.type">
              <el-radio :label="0">目录</el-radio>
              <el-radio :label="1">菜单</el-radio>
              <el-radio :label="2">按钮</el-radio>
            </el-radio-group>
          </ElFormItem>
          <ElFormItem label="菜单状态" prop="hidden">
            <el-radio-group v-model="menuInfo.hidden">
              <el-radio :label="false">开启</el-radio>
              <el-radio :label="true">关闭</el-radio>
            </el-radio-group>
          </ElFormItem> -->
          <ElFormItem label="菜单状态" prop="status">
            <el-radio-group v-model="menuInfo.status">
              <el-radio :label="1">开启</el-radio>
              <el-radio :label="0">禁用</el-radio>
            </el-radio-group>
          </ElFormItem>
          <!-- <ElFormItem label="是否嵌套模式" prop="alwaysShow">
            <el-radio-group v-model="menuInfo.alwaysShow">
              <el-radio :label="true">是</el-radio>
              <el-radio :label="false">否</el-radio>
            </el-radio-group>
          </ElFormItem>

          <ElFormItem label="是否面包屑中显示" prop="breadcrumb">
            <el-radio-group v-model="menuInfo.breadcrumb">
              <el-radio :label="true">显示</el-radio>
              <el-radio :label="false">不显示</el-radio>
            </el-radio-group>
          </ElFormItem>
          <ElFormItem label="是否出现在tag中" prop="noTagsView">
            <el-radio-group v-model="menuInfo.noTagsView">
              <el-radio :label="true">不显示</el-radio>
              <el-radio :label="false">显示</el-radio>
            </el-radio-group>
          </ElFormItem>
          <ElFormItem label="是否缓存" prop="noCache">
            <el-radio-group v-model="menuInfo.noCache">
              <el-radio :label="true">不缓存</el-radio>
              <el-radio :label="false">缓存</el-radio>
            </el-radio-group>
          </ElFormItem> -->
          <ElFormItem label="排序" prop="sort_no">
            <el-input-number v-model="menuInfo.sort_no" :min="1" :max="900" />
          </ElFormItem>
        </ElForm>
        <template #footer>
          <span class="dialog-footer text-center">
            <el-button @click="DrawerShow = false">关闭</el-button>
            <el-button type="primary" @click="handleSaveInfo(ruleFormRef)"> 保存 </el-button>
          </span>
        </template>
      </el-drawer>
    </div>
  </div>
</template>

<style lang="less" scoped></style>
