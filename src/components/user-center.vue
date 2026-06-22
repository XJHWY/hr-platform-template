<script lang="ts" setup>
import { UserDropdown } from '@vben/layouts';
import { preferences } from '@vben/preferences';
import { useUserStore } from '@vben/stores';

import { useAuthStore } from '#/store';

import UpdatePasswordModal from './update-password-modal.vue';

const authStore = useAuthStore();
const userStore = useUserStore();

const handleLogout = async () => {
  authStore.logout(false);
};

const avatar = userStore.userInfo?.avatar ?? preferences.app.defaultAvatar;
</script>

<template>
  <UserDropdown :avatar :username="userStore.userInfo?.realname ?? ''">
    <template #dropdown>
      <UpdatePasswordModal />
      <a-menu-item key="logout" @click="handleLogout">
        <span class="text-red-500">退出登录</span>
      </a-menu-item>
    </template>
  </UserDropdown>
</template>
