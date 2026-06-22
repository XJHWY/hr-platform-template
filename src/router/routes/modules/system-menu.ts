import type { RouteRecordRaw } from 'vue-router';

const SystemMenu = () => import('#/views/system/menu/index.vue');

const systemMenuRoutes: RouteRecordRaw[] = [
  {
    path: '/system/menu',
    name: 'SystemMenu',
    component: SystemMenu,
    meta: {
      icon: 'lucide:menu',
      title: '菜单管理',
    },
  },
];

export default systemMenuRoutes;
