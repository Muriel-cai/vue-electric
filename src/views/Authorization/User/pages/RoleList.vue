<template>
  <div class="">
    <div class="blockBox p-16px mb-16px">
      <p class="flex justify-between items-center text-14px mb-5px">
        <span>已选角色</span>
        <span class="text-[var(--el-color-primary)] cursor-pointer" @click="removeRole">清除</span>
      </p>
      <div>
        <span
          class="textBox"
          :class="{ selected: moveIds.includes(item.role_id) }"
          v-for="(item, $index) in hasRoleList"
          :key="$index"
          @click="moveRole(item.role_id)"
        >
          {{ item.role_name }}
        </span>
      </div>
    </div>
    <div class="blockBox p-16px">
      <p class="flex justify-between items-center text-14px mb-5px">
        <span>未选角色</span>
        <span class="text-[var(--el-color-primary)] cursor-pointer" @click="addRole">添加</span>
      </p>
      <div>
        <span
          class="textBox"
          :class="{ selected: chickIds.includes(item.role_id) }"
          v-for="(item, $index) in unRoleList"
          :key="$index"
          @click="checkRole(item.role_id)"
        >
          {{ item.role_name }}
        </span>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { reactive, ref, onMounted, watch } from 'vue'
import { getRolesApi, addRolesApi, deleteRolesApi } from '@/api/user'
import { getRoleListApi } from '@/api/role'
// import {} from 'element-plus'
const roleList = ref()
const user_id = ref()
const props = defineProps({
  userId: {
    type: [String, Number],
    default: ''
  }
})
const roleDataList = ref([])
const userHasRoleIds = ref([])
const hasRoleList = reactive([])
const unRoleList = reactive([])
let chickIds = reactive([])
let moveIds = reactive([])
// 监听 props.userId 的变化，以便在父组件中的 userId 改变时能同步更新
watch(
  () => props.userId,
  (newUserId) => {
    // console.log(newUserId, '== newUs-----erId')
    if (newUserId) {
      user_id.value = props.userId
      // 如果需要，可以根据新的 userId 获取用户详情
      getUserRole(user_id.value)
    }
  }
)
onMounted(() => {
  user_id.value = props.userId
  getUserRole(user_id.value)
  getRoleList()
})
// 获取角色列表
const getRoleList = async () => {
  let data = {
    size: 1,
    page_size: 200
  }
  await getRoleListApi(data)
    .then((res) => {
      console.log('res', res.data)
      roleDataList.value = res.data.data.map((role) => ({
        id: role.role_id, // 提取 id 字段（确保接口返回的角色 ID 键是 `id`，若为其他键需修改，如 `role_id`）
        name: role.role_name // 提取 name 字段（确保接口返回的角色名称键是 `name`）
      }))
      filterUnselectedRoles()
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}
/*获取用户角色*/
const getUserRole = async (userId) => {
  getRolesApi({ user_id: userId })
    .then((res) => {
      console.log('res--获取用户角色---', res.data)
      hasRoleList.length = 0 // 清空现有已选角色
      ;(res.data || []).forEach((role) => {
        hasRoleList.push(role)
      })
      // 提取已选角色ID
      userHasRoleIds.value = hasRoleList.map((role) => role.role_id)
      console.log(userHasRoleIds, '0000', hasRoleList)

      // 过滤未选中角色
      filterUnselectedRoles()
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}
//点击选择角色
const checkRole = (id) => {
  if (!chickIds.includes(id)) {
    chickIds.push(id)
  } else {
    const remainingIds = chickIds.filter((item) => item !== id) // 先过滤出要保留的ID
    chickIds.length = 0 // 清空原数组（响应式安全）
    chickIds.push(...remainingIds) // 重新添加保留的ID（触发响应式更新）
  }
  console.log(chickIds, '===chickIds')
}
const addRole = async () => {
  console.log(chickIds)
  let data = {
    user_id: user_id.value,
    role_ids: chickIds
  }
  await addRolesApi(data)
    .then((res) => {
      console.log('res', res.data)
      getUserRole(user_id.value)
      chickIds.length = 0
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}
const moveRole = (id) => {
  if (!moveIds.includes(id)) {
    moveIds.push(id)
  } else {
    const remainingIds = moveIds.filter((item) => item !== id) // 先过滤出要保留的ID
    moveIds.length = 0 // 清空原数组（响应式安全）
    moveIds.push(...remainingIds) // 重新添加保留的ID（触发响应式更新）
  }
  console.log(moveIds, '===moveIds')
}

const removeRole = async () => {
  console.log(moveIds)
  let data = {
    user_id: user_id.value,
    role_ids: moveIds
  }
  await deleteRolesApi(data)
    .then((res) => {
      console.log('res', res.data)
      getUserRole(user_id.value)
      moveIds.length = 0
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}
//在获取完用户角色和全部角色列表后执行对比逻辑
const filterUnselectedRoles = () => {
  // 提取已选角色的role_id集合（用于快速查找）
  const selectedRoleIds = new Set(hasRoleList.map((role) => role.role_id))

  // 过滤出roleDataList中不在已选列表中的角色
  const unselectedRoles = roleDataList.value.filter((role) => !selectedRoleIds.has(role.id))

  // 转换格式为{role_id, role_name}并赋值给unRoleList
  unRoleList.length = 0 // 清空现有数据
  unselectedRoles.forEach((role) => {
    unRoleList.push({
      role_id: role.id,
      role_name: role.name
    })
  })
}
defineExpose({
  getRoleList
  // 可以暴露更多需要被父组件调用的方法
})
</script>
<style lang="less" scoped>
.blockBox {
  background: #292d37;
  min-height: calc(30vh - 30px);
  color: #bbb;
}
.textBox {
  display: inline-block;
  background: rgba(145, 146, 153, 0.14);
  border: 1.27px solid rgba(20, 176, 188, 0);
  font-size: 14px;
  color: #bbb;
  line-height: 26px;
  font-weight: 400;
  padding: 0px 8px;
  margin: 8px 8px 8px 0;
  border-radius: 3px;
  cursor: pointer;
}
/* 添加选中状态的样式 */
.textBox.selected {
  background: rgba(20, 176, 188, 0.2); /* 浅蓝色背景 */
  color: #14b0bc; /* 主题色文字 */
}
</style>
