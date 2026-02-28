<template>
  <!-- 弹框容器 -->
  <ElDialog v-model="showUserDialog" title="用户信息" :width="width" :before-close="handleClose">
    <div class="user-info-page">
      <ElRow>
        <ElCol :span="16">
          <div class="info-item">
            <span class="info-label">登录账号:</span>
            <div class="info-value">{{ userInfo.login_name || '-' }}</div>
          </div>
        </ElCol>
        <ElCol :span="8">
          <div class="info-item">
            <span class="info-label">账号状态:</span>
            <div class="info-value">
              <el-tag :type="userInfo.status === 1 ? 'success' : 'info'">
                {{ userInfo.status === 1 ? '启用' : '禁用' }}
              </el-tag>
            </div>
          </div>
        </ElCol>
      </ElRow>
      <ElRow>
        <ElCol :span="16">
          <div class="info-item">
            <span class="info-label">用户昵称:</span>
            <div class="info-value">{{ userInfo.nick_name || '-' }}</div>
          </div>
          <div class="info-item flex items-center">
            <span class="info-label">真实姓名:</span>
            <div class="info-value">{{ userInfo.real_name || '-' }}</div>
          </div>
          <div class="info-item flex items-center">
            <span class="info-label">联系电话:</span>
            <div class="info-value">{{ userInfo.tel || '-' }}</div>
          </div>
        </ElCol>
        <elCol :span="8">
          <div class="avatar-box">
            <span class="info-label">用户头像:</span>
            <div class="avatar-container">
              <img v-if="userInfo.img_url" :src="userInfo.img_url" class="avatar" alt="用户头像" />
              <div v-else class="avatar-placeholder">
                <el-icon class="placeholder-icon"><User /></el-icon>
                <span class="placeholder-text">未设置头像</span>
              </div>
            </div>
          </div>
        </elCol>
      </ElRow>
      <!-- 其他信息各占一行 -->
      <div class="info-row single-item">
        <div class="info-item">
          <span class="info-label">邮箱地址:</span>
          <div class="info-value">{{ userInfo.email || '-' }}</div>
        </div>
      </div>

      <div class="info-row single-item">
        <div class="info-item">
          <span class="info-label">通讯地址:</span>
          <div class="info-value">{{ userInfo.address || '-' }}</div>
        </div>
      </div>

      <div class="info-row single-item">
        <div class="info-item">
          <span class="info-label">性别:</span>
          <div class="info-value">
            {{ userInfo.sex === '1' ? '男' : userInfo.sex === '2' ? '女' : '未设置' }}
          </div>
        </div>
      </div>
    </div>
    <!-- 弹框底部按钮 -->
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="showUserDialog = false">关闭</el-button>
      </div>
    </template>
  </ElDialog>
</template>

<script setup lang="ts">
// 脚本部分保持不变
import { reactive, ref, onMounted, computed } from 'vue'
import { ElButton, ElTag, ElIcon, ElMessage, ElLoading, ElDialog, ElCol, ElRow } from 'element-plus'
import { User } from '@element-plus/icons-vue'
import { getProfileApi } from '@/api/login'
import { pick } from 'lodash-es'

interface UserInfo {
  id: string | number
  dept_id: string | number | undefined
  login_name: string
  nick_name: string
  real_name: string
  password?: string
  sex: string
  email: string
  tel: string
  status: 0 | 1
  img_url: string
  address: string
}

const userInfo = reactive<UserInfo>({
  id: '',
  dept_id: undefined,
  login_name: '',
  nick_name: '',
  real_name: '',
  sex: '',
  email: '',
  tel: '',
  status: 0,
  img_url: '',
  address: ''
})
const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['update:modelValue', 'onSuccess'])

const showUserDialog = computed({
  get: () => props.modelValue,
  set: (val) => {
    emit('update:modelValue', val)
  }
})

const loadUserInfo = async () => {
  const res = await getProfileApi()
  if (res.code === 200 && res.data) {
    Object.assign(
      userInfo,
      pick(res.data, [
        'id',
        'dept_id',
        'login_name',
        'nick_name',
        'real_name',
        'sex',
        'email',
        'tel',
        'status',
        'img_url',
        'address'
      ])
    )
  } else {
    ElMessage.error('加载用户信息失败：' + (res.msg || '未知错误'))
  }
}

onMounted(() => {
  loadUserInfo()
})
</script>

<style scoped lang="less">
.user-info-page {
  .info-item {
    display: flex;
    align-items: center;
    line-height: 36px;
    span {
      display: inline-block;
      padding-right: 10px;
    }
  }
}
</style>
