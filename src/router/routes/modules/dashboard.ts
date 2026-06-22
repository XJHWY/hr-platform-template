import type { RouteRecordRaw } from 'vue-router';

const Dashboard = () => import('#/views/dashboard/index.vue');

const dashboardRoutes: RouteRecordRaw[] = [
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: Dashboard,
    meta: {
      icon: 'lucide:layout-dashboard',
      title: '仪表盘',
    },
  },
];

export default dashboardRoutes;
