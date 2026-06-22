import type { RouteRecordStringComponent } from '@vben/types';

import { requestClient } from '#/api/request';

export namespace MenuApi {
  export interface GetUserPermissionByTokenResult {
    allAuth: ActionAuth[];
    auth: ActionAuth[];
    codeList: string[];
    menu: RouteRecordStringComponent[];
  }

  export interface ActionAuth {
    /** 动作，增删改查等 */
    action: string;
    /** 描述 */
    describe: string;
  }
}

// 根据token获取用户所有菜单
export async function getUserPermissionByTokenApi() {
  return requestClient.get<MenuApi.GetUserPermissionByTokenResult>(
    '/api/professional-title/sys/permission/getUserPermissionByToken',
  );
}
