import type { RouteRecordRaw } from 'vue-router';

const SystemUser = () => import('#/views/system/user/index.vue');

const systemUserRoutes: RouteRecordRaw[] = [
  {
    path: '/system/user',
    name: 'SystemUser',
    component: SystemUser,
    meta: {
      icon: 'lucide:users',
      title: '用户管理',
    },
  },
];

export default systemUserRoutes;
