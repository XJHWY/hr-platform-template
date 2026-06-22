<script lang="ts" setup>
import { ref } from 'vue';

import { message } from 'ant-design-vue';

const visible = ref(false);
const formRef = ref();
const formState = ref({
  oldPassword: '',
  newPassword: '',
  confirmPassword: '',
});

function open() {
  visible.value = true;
}

function handleOk() {
  formRef.value?.validate().then(async () => {
    if (formState.value.newPassword !== formState.value.confirmPassword) {
      message.error('两次输入的新密码不一致');
      return;
    }
    // TODO: 调用修改密码 API
    message.success('密码修改成功');
    visible.value = false;
  });
}

defineExpose({ open });
</script>

<template>
  <a-menu-item key="update-password" @click="open"> 修改密码 </a-menu-item>
  <a-modal v-model:open="visible" title="修改密码" :width="480" @ok="handleOk">
    <a-form
      ref="formRef"
      :model="formState"
      :label-col="{ span: 6 }"
      :wrapper-col="{ span: 16 }"
    >
      <a-form-item
        label="原密码"
        name="oldPassword"
        :rules="[{ required: true, message: '请输入原密码' }]"
      >
        <a-input-password v-model:value="formState.oldPassword" />
      </a-form-item>
      <a-form-item
        label="新密码"
        name="newPassword"
        :rules="[
          { required: true, message: '请输入新密码' },
          { min: 8, message: '密码至少8位' },
        ]"
      >
        <a-input-password v-model:value="formState.newPassword" />
      </a-form-item>
      <a-form-item
        label="确认密码"
        name="confirmPassword"
        :rules="[{ required: true, message: '请确认新密码' }]"
      >
        <a-input-password v-model:value="formState.confirmPassword" />
      </a-form-item>
    </a-form>
  </a-modal>
</template>
