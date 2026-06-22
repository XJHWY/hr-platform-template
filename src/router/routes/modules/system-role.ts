import type { RouteRecordRaw } from 'vue-router';

const SystemRole = () => import('#/views/system/role/index.vue');

const systemRoleRoutes: RouteRecordRaw[] = [
  {
    path: '/system/role',
    name: 'SystemRole',
    component: SystemRole,
    meta: {
      icon: 'lucide:shield',
      title: '角色管理',
    },
  },
];

export default systemRoleRoutes;
