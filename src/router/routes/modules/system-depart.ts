import type { RouteRecordRaw } from 'vue-router';

const SystemDepart = () => import('#/views/system/depart/index.vue');

const systemDepartRoutes: RouteRecordRaw[] = [
  {
    path: '/system/depart',
    name: 'SystemDepart',
    component: SystemDepart,
    meta: {
      icon: 'lucide:building',
      title: '部门管理',
    },
  },
];

export default systemDepartRoutes;
