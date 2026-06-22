import type { Router } from 'vue-router';

import { preferences } from '@vben/preferences';
import { useAccessStore, useUserStore } from '@vben/stores';
import { startProgress, stopProgress } from '@vben/utils';

import { accessRoutes, coreRouteNames } from '#/router/routes';
import { useAuthStore } from '#/store';
import { DEFAULT_HOME_PATH, LOGIN_PATH } from '#/utils/core';

import { generateAccess } from './access';

// ================================================================
// DEV AUTH BYPASS START — 开发环境绕过登录验证
// 恢复方法：将下方变量改为 false，或删除此标记块即可恢复
// ================================================================
const DEV_AUTH_BYPASS = true;

const buildMenuFromRoutes = (routes: typeof accessRoutes) => {
  return routes
    .filter((r) => !r.meta?.hideMenu)
    .map((r) => ({
      name: (r.meta?.title as string) ?? r.name,
      path: r.path,
      icon: r.meta?.icon,
    }));
};
// ================================================================
// DEV AUTH BYPASS END
// ================================================================

/**
 * 通用守卫配置
 */
function setupCommonGuard(router: Router) {
  const loadedPaths = new Set<string>();

  router.beforeEach(async (to) => {
    to.meta.loaded = loadedPaths.has(to.path);

    if (!to.meta.loaded && preferences.transition.progress) {
      startProgress();
    }
    return true;
  });

  router.afterEach((to) => {
    loadedPaths.add(to.path);

    if (preferences.transition.progress) {
      stopProgress();
    }
  });
}

/**
 * 权限访问守卫配置
 */
function setupAccessGuard(router: Router) {
  router.beforeEach(async (to, from) => {
    const accessStore = useAccessStore();
    const userStore = useUserStore();
    const authStore = useAuthStore();

    // ================================================================
    // DEV AUTH BYPASS — 开发环境绕过登录验证
    // ================================================================
    if (DEV_AUTH_BYPASS) {
      accessStore.setAccessToken('dev-bypass-token');
      userStore.setUserInfo({
        realname: '开发测试用户',
        username: 'dev',
        homePath: '/dashboard',
      } as any);

      if (!accessStore.isAccessChecked) {
        for (const route of accessRoutes) {
          router.addRoute('Root', route);
        }
        accessStore.setAccessMenus(buildMenuFromRoutes(accessRoutes) as any);
        accessStore.setAccessRoutes(accessRoutes);
        accessStore.setIsAccessChecked(true);
      }
    }

    // 基本路由，这些路由不需要进入权限拦截
    if (coreRouteNames.includes(to.name as string)) {
      if (to.path === LOGIN_PATH && accessStore.accessToken) {
        return decodeURIComponent(
          (to.query?.redirect as string) ||
            userStore.userInfo?.homePath ||
            DEFAULT_HOME_PATH,
        );
      }
      return true;
    }

    // accessToken 检查
    if (!accessStore.accessToken) {
      if (to.meta.ignoreAccess) {
        return true;
      }
      if (to.fullPath !== LOGIN_PATH) {
        return {
          path: LOGIN_PATH,
          query:
            to.fullPath === DEFAULT_HOME_PATH
              ? {}
              : { redirect: encodeURIComponent(to.fullPath) },
          replace: true,
        };
      }
      return to;
    }

    // 是否已经生成过动态路由
    if (accessStore.isAccessChecked) {
      return true;
    }

    // 生成路由表
    const userInfo = userStore.userInfo || (await authStore.fetchUserInfo());

    const { accessibleMenus, accessibleRoutes } = await generateAccess({
      roles: [],
      router,
      routes: accessRoutes,
    });

    accessStore.setAccessMenus(accessibleMenus);
    accessStore.setAccessRoutes(accessibleRoutes);
    accessStore.setIsAccessChecked(true);

    const redirectPath = (from.query.redirect ??
      (to.path === DEFAULT_HOME_PATH
        ? userInfo.homePath || DEFAULT_HOME_PATH
        : to.fullPath)) as string;

    return {
      ...router.resolve(decodeURIComponent(redirectPath)),
      replace: true,
    };
  });
}

/**
 * 项目守卫配置
 */
function createRouterGuard(router: Router) {
  setupCommonGuard(router);
  setupAccessGuard(router);
}

export { createRouterGuard };
