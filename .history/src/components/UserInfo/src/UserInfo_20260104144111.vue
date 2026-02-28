<script setup lang="ts">
import { ElDropdown, ElDropdownMenu, ElDropdownItem, ElMessageBox } from 'element-plus'
import { useI18n } from '@/hooks/web/useI18n'
import { useStorage } from '@/hooks/web/useStorage'
import { resetRouter } from '@/router'
import { useRouter } from 'vue-router'
import { loginOutApi } from '@/api/login'
import { useDesign } from '@/hooks/web/useDesign'
import { useTagsViewStore } from '@/store/modules/tagsView'
import LockDialog from './components/LockDialog.vue'
import { ref, computed, reactive, onMounted, onUnmounted } from 'vue'
import LockPage from './components/LockPage.vue'
import { useLockStore } from '@/store/modules/lock'
import { useAppStore } from '@/store/modules/app'
import ChangePasswordDialog from './components/ChangePasswordDialog.vue'
import UserInfoDialog from './components/UserInfoDialog.vue'
const lockStore = useLockStore()

const getIsLock = computed(() => lockStore.getLockInfo?.isLock ?? false)

const tagsViewStore = useTagsViewStore()

const { getPrefixCls } = useDesign()

const prefixCls = getPrefixCls('user-info')

const { t } = useI18n()
const appStore = useAppStore()
// const { clear, getStorage } = useStorage()
onMounted(() => {
  let user = appStore.getUserInfo
  // console.log('user-------------------------55555555555', user)
  userInfo.userName = user.userName
})
const { replace } = useRouter()
const { clear } = useStorage()
const userInfo = reactive({
  userName: ''
})
const dialogVisible = ref<boolean>(false)
const showUserDialog = ref<boolean>(false)
const loginOut = () => {
  ElMessageBox.confirm(t('common.loginOutMessage'), t('common.reminder'), {
    confirmButtonText: t('common.ok'),
    cancelButtonText: t('common.cancel'),
    type: 'warning'
  })
    .then(async () => {
      const res = await loginOutApi().catch(() => {})
      if (res) {
        clear()
        replace('/login')
        // location.href = '/login'
        // debugger
        // clear()
        // replace('/login')
        // router.replace('/login')
        // // 清除localStorage（原逻辑）
        // clear()
        // // 清除sessionStorage
        // appStore.setProjectCode('')
        // sessionStorage.clear()
        // tagsViewStore.delAllViews()
        // resetRouter() // 重置静态路由表
      }
    })
    .catch(() => {})
}
const changeInfo = () => {
  showUserDialog.value = true
}
/**
 * 打开修改密码弹窗
 */
const dialogPasswordVisible = ref<boolean>(false)
const changePassword = () => {
  dialogPasswordVisible.value = true
}

// 锁定屏幕
const lockScreen = () => {
  dialogVisible.value = true
}

const toDocument = () => {
  window.open('https://element-plus-admin-doc.cn/')
}
// 组件卸载时执行清除逻辑
onUnmounted(() => {
  // 执行清除操作
  // clear()
  appStore.setProjectCode('')
  // sessionStorage.clear()
  tagsViewStore.delAllViews()
  resetRouter()
})
</script>

<template>
  <ElDropdown class="custom-hover" :class="prefixCls" trigger="click">
    <div class="flex items-center">
      <i class="iconfont mr-5px icon-touxiang" style="font-size: 22px"> </i>
      <span
        class="<lg:hidden text-14px pl-[5px] text-[var(--top-header-text-color)]"
        style="margin-right: 20px"
        >{{ userInfo.userName }}</span
      >
    </div>
    <template #dropdown>
      <ElDropdownMenu>
        <!-- <ElDropdownItem>
          <div @click="toDocument">{{ t('common.document') }}</div>
        </ElDropdownItem> -->
        <!-- <ElDropdownItem divided>
          <div @click="lockScreen">{{ t('lock.lockScreen') }}</div>
        </ElDropdownItem> -->
        <ElDropdownItem>
          <div @click="changeInfo">个人信息</div>
        </ElDropdownItem>
        <ElDropdownItem>
          <div @click="changePassword">修改密码</div>
        </ElDropdownItem>
        <ElDropdownItem>
          <div @click="loginOut">退出系统</div>
        </ElDropdownItem>
      </ElDropdownMenu>
    </template>
  </ElDropdown>
  <UserInfoDialog v-if="showUserDialog" v-model="showUserDialog" />
  <LockDialog v-if="dialogVisible" v-model="dialogVisible" />
  <ChangePasswordDialog v-if="dialogPasswordVisible" v-model="dialogPasswordVisible" />
  <teleport to="body">
    <transition name="fade-bottom" mode="out-in">
      <LockPage v-if="getIsLock" />
    </transition>
  </teleport>
</template>

<style scoped lang="less">
.fade-bottom-enter-active,
.fade-bottom-leave-active {
  transition:
    opacity 0.25s,
    transform 0.3s;
}

.fade-bottom-enter-from {
  opacity: 0;
  transform: translateY(-10%);
}

.fade-bottom-leave-to {
  opacity: 0;
  transform: translateY(10%);
}
</style>
