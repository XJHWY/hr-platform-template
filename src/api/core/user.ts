import type { UserInfo } from '@vben/types';

import { requestClient } from '#/api/request';

export namespace UserApi {
  export interface GetUserInfoResult {
    sysAllDictItems: Record<string, any[]>;
    userInfo: UserInfo;
  }
}

// 获取用户信息
export async function getUserInfoApi() {
  return requestClient.get<UserApi.GetUserInfoResult>(
    '/api/professional-title/sys/user/userInfo',
  );
}

// 获取用户角色
export async function getUserRoleApi(params: { userid: string }) {
  return requestClient.get<string[]>('/api/professional-title/sys/user/queryUserRole', {
    params,
  });
}
