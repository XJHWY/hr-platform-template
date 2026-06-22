import type { Component } from 'vue';

import type { AntdComponentType } from '@vben/common-ui';

// 自定义组件类型
export type ComponentType = AntdComponentType;

// 自定义组件（子系统可按需注册业务组件）
export const businessComponents: Partial<Record<ComponentType, Component>> = {};
