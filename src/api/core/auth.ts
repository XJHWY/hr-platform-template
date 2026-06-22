import { baseRequestClient, requestClient } from '#/api/request';

export namespace AuthApi {
  /** 登录接口参数 */
  export interface LoginParams {
    password: string;
    username: string;
    captcha: string;
    checkKey: number;
  }

  /** SSO登录接口参数 */
  export interface SSOLoginParams {
    password: string;
    username: string;
    captcha: string;
    checkKey: number;
    appId: string;
    service: string;
  }

  /** 登录接口返回值 */
  export interface LoginResult {
    token: string;
    isChangePass: boolean;
  }

  /** SSO登录接口返回值 */
  export interface SSOLoginResult extends LoginResult {
    server: string;
  }

  export interface RefreshTokenResult {
    data: string;
    status: number;
  }
}

// 登录
export async function loginApi(data: AuthApi.LoginParams) {
  return requestClient.post<AuthApi.LoginResult>(
    '/api/professional-title/sys/login',
    data,
  );
}

// SSO登录校验
export async function validateCasLogin(data: AuthApi.SSOLoginParams) {
  return requestClient.post<AuthApi.SSOLoginResult>(
    '/api/professional-title/cas/login',
    data,
  );
}

// 刷新accessToken
export async function refreshTokenApi() {
  return baseRequestClient.post<AuthApi.RefreshTokenResult>('/auth/refresh', {
    withCredentials: true,
  });
}

// 退出登录
export async function logoutApi() {
  return requestClient.post(
    '/api/professional-title/sys/logout',
    {
      withCredentials: true,
    },
    {
      responseReturn: 'body',
    },
  );
}

// sso退出登录
export async function casLogoutApi() {
  return baseRequestClient.post('/api/professional-title/sys/casLogout', {
    withCredentials: true,
  });
}

// 获取用户权限码
export async function getAccessCodesApi() {
  return requestClient.get<string[]>('/auth/codes');
}

// 获取验证码
export async function getCaptchaApi(key: number) {
  return requestClient.get<string>(
    `/api/professional-title/sys/randomImage/${key}`,
  );
}
