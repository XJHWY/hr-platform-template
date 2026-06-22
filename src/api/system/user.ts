import type { HttpResponse } from '@vben/request';
import type { BasicTreeItem, UserInfo } from '@vben/types';

import type { PageFetchParams } from '#/api/request';

import { requestClient } from '#/api/request';

export namespace SystemUserApi {
  export interface GetUserListParams extends PageFetchParams {
    username?: string;
    realname?: string;
    sex?: number;
    phone?: string;
    status?: UserInfo['status'];
  }

  export interface FreezeBatchUserParams {
    ids: string;
    status: UserInfo['status'];
  }

  export interface GetUserRoleListParams extends PageFetchParams {
    roleId: string;
  }

  export interface AddUserRoleParams {
    roleId: string;
    userIdList: string[];
  }

  export interface DeleteUserRoleParams {
    userId: string;
    roleId: string;
  }

  export interface DeleteUserRoleBatchParams {
    userIds: string;
    roleId: string;
  }

  export interface UpdateUserPasswordParams {
    username: string;
    oldpassword: string;
    password: string;
    confirmpassword: string;
  }

  export interface ChangeUserPasswordParams {
    username: string;
    password: string;
    confirmPassword: string;
  }
}

// 获取所有用户列表
export async function getUserListAllApi(
  params?: SystemUserApi.GetUserListParams,
) {
  return requestClient.get<HttpResponse<UserInfo[]>>(
    '/api/early-training/sys/user/listAll',
    {
      params,
    },
  );
}

// 获取用户列表
export async function getUserListApi(params?: SystemUserApi.GetUserListParams) {
  return requestClient.get<HttpResponse<UserInfo[]>>(
    '/api/early-training/sys/user/list',
    {
      params,
    },
  );
}

// 获取回收站用户列表
export async function getRecycleUserListApi(params?: PageFetchParams) {
  return requestClient.get<HttpResponse<UserInfo[]>>(
    '/api/early-training/sys/user/recycleBin',
    {
      params,
    },
  );
}

// 新增用户
export async function addUserApi(data: Partial<UserInfo>) {
  return requestClient.post<string>('/api/early-training/sys/user/add', data);
}

// 编辑用户
export async function editUserApi(data: Partial<UserInfo>) {
  return requestClient.post<string>('/api/early-training/sys/user/edit', data);
}

// 删除用户
export async function deleteUserApi(data: { id: string }) {
  return requestClient.post<string>(
    '/api/early-training/sys/user/delete',
    data,
  );
}

// 重置密码
export async function initPasswordApi(params: { username: string }) {
  return requestClient.get<string>(
    '/api/early-training/sys/user/initPassword',
    {
      params,
    },
  );
}

// 批量删除用户
export async function deleteBatchUserApi(params: { ids: string }) {
  return requestClient.delete<string>(
    '/api/early-training/sys/user/deleteBatch',
    {
      params,
    },
  );
}

// 冻结/解冻用户
export async function freezeBatchUserApi(
  data: SystemUserApi.FreezeBatchUserParams,
) {
  return requestClient.put<string>(
    '/api/early-training/sys/user/frozenBatch',
    data,
  );
}

// 取回回收站用户
export async function revertBatchUserApi(data: { userIds: string }) {
  return requestClient.put<string>(
    '/api/early-training/sys/user/putRecycleBin',
    data,
  );
}

// 获取用户所属部门
export async function getUserDepartListApi(params: { userId: string }) {
  return requestClient.get<BasicTreeItem[]>(
    '/api/early-training/sys/user/userDepartList',
    {
      params,
    },
  );
}

// 根据角色id获取用户
export async function getUserRoleListApi(
  params: SystemUserApi.GetUserRoleListParams,
) {
  return requestClient.get<HttpResponse<UserInfo[]>>(
    '/api/early-training/sys/user/userRoleList',
    {
      params,
    },
  );
}

// 添加用户角色绑定关系
export async function addUserRoleApi(data: SystemUserApi.AddUserRoleParams) {
  return requestClient.post<string>(
    '/api/early-training/sys/user/addSysUserRole',
    data,
  );
}

// 删除用户角色绑定关系
export async function deleteUserRoleApi(
  params: SystemUserApi.DeleteUserRoleParams,
) {
  return requestClient.delete<HttpResponse<UserInfo[]>>(
    '/api/early-training/sys/user/deleteUserRole',
    {
      params,
    },
  );
}

// 批量删除用户角色绑定关系
export async function deleteUserRoleBatchApi(
  params: SystemUserApi.DeleteUserRoleBatchParams,
) {
  return requestClient.delete<HttpResponse<UserInfo[]>>(
    '/api/early-training/sys/user/deleteUserRoleBatch',
    {
      params,
    },
  );
}

// 修改密码
export async function updateUserPasswordApi(
  data: SystemUserApi.UpdateUserPasswordParams,
) {
  return requestClient.put<string>(
    '/api/early-training/sys/user/updatePassword',
    data,
  );
}

// 修改用户密码
export async function changeUserPasswordApi(
  data: SystemUserApi.ChangeUserPasswordParams,
) {
  return requestClient.put<string>(
    '/api/early-training/sys/user/changePassword',
    data,
  );
}

// 单点登录
export async function getUserInfoFromOfficeApi(params: { ticket: string }) {
  return requestClient.get('/api/early-training/sys/getUserInfoFromOffice', {
    params,
  });
}
