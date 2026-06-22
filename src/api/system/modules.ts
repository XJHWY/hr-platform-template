import { requestClient } from '#/api/request';

export interface ModuleRecord {
  id: string;
  name: string;
  code: string;
}

export namespace SystemModulesApi {
  export interface GetModulesListResult extends ModuleRecord {
    createBy: null | string;
    createTime: string;
    updateBy: string;
    updateTime: string;
  }
}

// 获取所有模块用于角色配置
export async function getAllModulesListApi() {
  return requestClient.get<SystemModulesApi.GetModulesListResult[]>(
    '/api/professional-title/sys/subsystem/getAllAppList',
  );
}
