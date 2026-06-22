import Base64 from 'crypto-js/enc-base64';
import CryptoJS from 'crypto-js';
import { sm2, sm4 } from 'sm-crypto';

const sm2PublicKey =
  '04d7b49da109fdaf6af167c8206cd4636468c2b754f7a283528f08d32286a6456cc6ea0bf78a4b2d0e8e1c4b96a159b6faf2895f001049012db4341ecbf3ca554e';

const sm2PrivateKey =
  '6ae34a1876032482372fb3742ab8c8e186a55fee6934ecb5d3d8794c0e8dde3a';

const sm4Key = 'privateKeySt@123';

export const sm2Encrypt = (msg: string) => {
  return `04${sm2.doEncrypt(msg, sm2PublicKey, 0)}`;
};

export const sm2Decrypt = (cipherText: string, isBase64 = true) => {
  if (isBase64) {
    cipherText = Base64.parse(cipherText).toString();
  }
  return sm2.doDecrypt(cipherText.slice(2), sm2PrivateKey, 0);
};

export const sm4Encrypt = (msg: string) => sm4.encrypt(msg, sm4Key);

export const sm4Decrypt = (msg: string, isBase64 = true) => {
  if (isBase64) {
    msg = Base64.parse(msg).toString();
  }
  return sm4.decrypt(msg, strToRadix(sm4Key));
};

const strToRadix = (str: string, radix = 10) => {
  const hexArray: number[] = [];
  for (let i = 0; i < str.length; i += 1) {
    const item = str.codePointAt(i)?.toString(radix) || '';
    hexArray.push(Number.parseInt(item));
  }
  return hexArray;
};

/**
 * SM2 加密（带公钥参数）
 */
export const encryptBySM2 = (plainText: string, publicKey: string) => {
  return sm2.doEncrypt(plainText, publicKey, 1);
};

/**
 * SM4 加密（CBC 模式）
 */
export const encryptBySM4 = (plainText: string, key: string, iv: string) => {
  return sm4.encrypt(plainText, key, { iv, mode: 'cbc' });
};

/**
 * AES 加密
 */
export const encryptByAES = (plainText: string, key: string, iv: string) => {
  const keyHex = CryptoJS.enc.Utf8.parse(key);
  const ivHex = CryptoJS.enc.Utf8.parse(iv);
  const encrypted = CryptoJS.AES.encrypt(plainText, keyHex, {
    iv: ivHex,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7,
  });
  return encrypted.toString();
};
