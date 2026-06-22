<script setup lang="ts">
import type { TreeProps } from 'ant-design-vue';

import type { SystemDepartApi } from '#/api';

import { nextTick, onMounted, ref } from 'vue';

import { useVbenDrawer } from '@vben/common-ui';

import { getDepartTreeSyncApi, searchDepartApi } from '#/api';

import DepartDrawer from './depart-drawer.vue';

interface Props {
  isLoading: boolean;
  customUrl?: Function;
  customSearchUrl?: Function;
  showCheckable?: boolean;
  showSearch?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  isLoading: false,
  showCheckable: false,
  showSearch: false,
});
const emit = defineEmits(['rootTreeData', 'select', 'loading', 'check']);

// 树组件重新加载
const treeReloading = ref(false);
// 搜索关键字
const searchKeyword = ref('');
// 当前选中的项
const selectedKeys = ref<(number | string)[]>([]);
// 当前展开的项
const expandedKeys = ref<(number | string)[]>([]);
// 当前勾选的项
const checkedKeys = ref<(number | string)[]>([]);
// 当前选中的部门
const currentDepart = ref<null | SystemDepartApi.GetDepartTreeSyncResult>(null);
// 树data
const treeData = ref<SystemDepartApi.GetDepartTreeSyncResult[]>([]);

const [DepartDrawerCom] = useVbenDrawer({
  connectedComponent: DepartDrawer,
  destroyOnClose: true,
});

// 加载顶级部门信息
const loadRootTreeData = async () => {
  try {
    emit('loading', true);
    const queryFn = props.customUrl ?? getDepartTreeSyncApi;
    const result = await queryFn();
    if (Array.isArray(result)) {
      treeData.value = result;
    }
    if (expandedKeys.value.length === 0) {
      autoExpandParentNode();
    } else {
      if (selectedKeys.value.length === 0) {
        const item = treeData.value[0];
        if (item) {
          // 默认选中第一个
          setSelectedKey(item.id!, item);
        }
      } else {
        emit('select', currentDepart.value);
      }
    }
    emit('rootTreeData', treeData.value);
  } finally {
    emit('loading', false);
  }
};

// 加载子级部门信息
const loadChildrenTreeData: TreeProps['loadData'] = async (treeNode) => {
  try {
    const queryFn = props.customUrl ?? getDepartTreeSyncApi;
    const result = await queryFn({
      pid: treeNode?.dataRef?.id,
    });
    if (result.length === 0) {
      treeNode!.dataRef!.isLeaf = true;
    } else {
      treeNode!.dataRef!.children = result;
      if (expandedKeys.value.length > 0) {
        // 判断获取的子级是否有当前展开的项
        const subKeys: (number | string)[] = [];
        for (const key of expandedKeys.value) {
          if (result.some((item) => item.id === key)) {
            subKeys.push(key);
          }
        }
        if (subKeys.length > 0) {
          expandedKeys.value = [...expandedKeys.value];
        }
      }
    }
    treeData.value = [...treeData.value];
    emit('rootTreeData', treeData.value);
  } catch (error) {
    console.error(error);
  }
};

// 自动展开父节点，只展开一级
const autoExpandParentNode = () => {
  const item = treeData.value[0];
  if (!item) {
    emit('select', null);
    return;
  }
  if (!item.isLeaf) {
    expandedKeys.value = [item.key];
  }
  // 默认选中第一个
  setSelectedKey(item.id!, item);
  // reloadTree();
};

// 设置当前选中的行
const setSelectedKey = (
  key: number | string,
  data?: SystemDepartApi.GetDepartTreeSyncResult,
) => {
  selectedKeys.value = [key];
  if (data) {
    currentDepart.value = data;
    emit('select', data);
  }
};

// 重新加载树组件，防止无法默认展开数据
const reloadTree = async () => {
  await nextTick();
  treeReloading.value = true;
  await nextTick();
  treeReloading.value = false;
};

// 查询部门
const handleSearch = async (value: string) => {
  if (props.isLoading) {
    return;
  }
  searchKeyword.value = value;
  if (!value) {
    loadRootTreeData();
    return;
  }
  try {
    emit('loading', true);
    treeData.value = [];
    const queryFn = props.customSearchUrl ?? searchDepartApi;
    const result = await queryFn({ keyWord: value });
    if (Array.isArray(result)) {
      treeData.value = result;
    }
    autoExpandParentNode();
  } finally {
    emit('loading', false);
  }
};

// 选中树节点
const handleSelectTree: TreeProps['onSelect'] = (keys, event) => {
  if (keys.length > 0 && selectedKeys.value[0] !== keys[0]) {
    setSelectedKey(
      keys[0]!,
      event.selectedNodes[0] as SystemDepartApi.GetDepartTreeSyncResult,
    );
  } else {
    // 这样可以防止用户取消选择
    setSelectedKey(selectedKeys.value[0] as string);
  }
};

// 勾选树节点
const handleCheckTree: TreeProps['onCheck'] = (e) => {
  checkedKeys.value = Array.isArray(e) ? e : e.checked;
  emit('check', checkedKeys.value);
};

onMounted(() => {
  loadRootTreeData();
});

defineExpose({
  loadRootTreeData,
});
</script>

<template>
  <a-card :bordered="false" class="h-full">
    <a-input-search
      placeholder="按部门名称搜索…"
      class="mb-[10px]"
      v-if="showSearch"
      @search="handleSearch"
    />
    <template v-if="treeData.length > 0">
      <!--      v-if="!treeReloading"-->
      <a-tree
        style="
          max-height: calc(100vh - 37px - 50px - 100px);
          overflow: hidden auto;
        "
        :click-row-to-expand="false"
        :load-data="loadChildrenTreeData"
        :tree-data="treeData"
        check-strictly
        :checkable="showCheckable"
        :selected-keys="selectedKeys"
        :checked-keys="checkedKeys"
        v-model:expanded-keys="expandedKeys"
        @select="handleSelectTree"
        @check="handleCheckTree"
      />
    </template>
    <a-empty v-else description="暂无数据" />
  </a-card>
  <DepartDrawerCom @success="loadRootTreeData" />
</template>

<style scoped></style>
