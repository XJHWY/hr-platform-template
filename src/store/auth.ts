import type { UserInfo } from '@vben/types';

import type { AuthApi } from '#/api';

import { ref } from 'vue';
import { useRouter } from 'vue-router';

import { resetAllStores, useAccessStore, useUserStore } from '@vben/stores';

import { notification } from 'ant-design-vue';
import { defineStore } from 'pinia';

import {
  casLogoutApi,
  getUserInfoApi,
  loginApi,
  logoutApi,
  validateCasLogin,
} from '#/api';
import { DEFAULT_HOME_PATH, LOGIN_PATH } from '#/utils/core';

export const useAuthStore = defineStore('auth', () => {
  const accessStore = useAccessStore();
  const userStore = useUserStore();
  const router = useRouter();

  const loginLoading = ref(false);

  async function authLogin(
    params: AuthApi.LoginParams,
    onSuccess?: () => Promise<void> | void,
    onFail?: () => Promise<void> | void,
  ) {
    let userInfo: null | UserInfo = null;
    try {
      loginLoading.value = true;
      const { token, isChangePass } = await loginApi(params);

      if (token) {
        accessStore.setAccessToken(token);
        accessStore.setIsChangPass(isChangePass);
        userInfo = await fetchUserInfo();

        if (accessStore.loginExpired) {
          accessStore.setLoginExpired(false);
        } else {
          onSuccess
            ? await onSuccess?.()
            : await router.push(userInfo?.homePath || DEFAULT_HOME_PATH);
        }

        if (userInfo?.realname) {
          notification.success({
            description: `欢迎回来:${userInfo?.realname}`,
            duration: 3,
            message: '登录成功',
          });
        }
      }
    } catch {
      onFail?.();
    } finally {
      loginLoading.value = false;
    }

    return {
      userInfo,
    };
  }

  async function ssoLogin(
    params: AuthApi.SSOLoginParams,
    onSuccess?: () => Promise<void> | void,
    onFail?: () => Promise<void> | void,
  ) {
    let userInfo: null | UserInfo = null;
    try {
      loginLoading.value = true;
      const res = await validateCasLogin(params);
      const token = res.token;

      if (token) {
        accessStore.setAccessToken(token);
        userInfo = await fetchUserInfo();

        if (accessStore.loginExpired) {
          accessStore.setLoginExpired(false);
        } else if (onSuccess) {
          await onSuccess?.();
        } else {
          window.location.href = res.server;
        }
      }
    } catch {
      onFail?.();
    } finally {
      loginLoading.value = false;
    }

    return { userInfo };
  }

  async function logout(redirect: boolean = true) {
    try {
      await logoutApi();
    } catch {
      // 不做任何处理
    }
    await logoutCallBack(redirect);
  }

  async function casLogout(redirect: boolean = true) {
    try {
      await casLogoutApi();
    } catch {
      // 不做任何处理
    }
    await logoutCallBack(redirect);
  }

  async function logoutCallBack(redirect: boolean = true) {
    resetAllStores();
    accessStore.setLoginExpired(false);

    await router.replace({
      path: LOGIN_PATH,
      query: redirect
        ? {
            redirect: encodeURIComponent(router.currentRoute.value.fullPath),
          }
        : {},
    });
  }

  async function fetchUserInfo() {
    const { userInfo, sysAllDictItems } = await getUserInfoApi();
    userStore.setUserInfo(userInfo);
    accessStore.setSysAllDictItems(sysAllDictItems);
    return userInfo;
  }

  function $reset() {
    loginLoading.value = false;
  }

  return {
    $reset,
    authLogin,
    ssoLogin,
    fetchUserInfo,
    loginLoading,
    logout,
    casLogout,
  };
});
