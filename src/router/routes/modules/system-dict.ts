import type { RouteRecordRaw } from 'vue-router';

const SystemDict = () => import('#/views/system/dict/index.vue');

const systemDictRoutes: RouteRecordRaw[] = [
  {
    path: '/system/dict',
    name: 'SystemDict',
    component: SystemDict,
    meta: {
      icon: 'lucide:database',
      title: '字典管理',
    },
  },
];

export default systemDictRoutes;
