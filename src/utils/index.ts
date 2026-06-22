export { getFileNameFromHeaders, getTimeRange } from './common';
export {
  encryptByAES,
  encryptBySM2,
  encryptBySM4,
  sm2Decrypt,
  sm2Encrypt,
  sm4Decrypt,
  sm4Encrypt,
} from './encrypt';

/**
 * 获取url地址参数
 * @param parasName
 */
export const getUrlParam = (parasName: string) => {
  const url = document.location.toString();
  const arrObj = url.split('?');

  if (arrObj.length > 1) {
    const arrPara = arrObj[1]?.split('&') ?? [];
    let arr;

    for (const element of arrPara) {
      arr = element.split('=');

      if (arr !== null && arr[0] === parasName) {
        return arr[1];
      }
    }
    return '';
  }
  return '';
};
