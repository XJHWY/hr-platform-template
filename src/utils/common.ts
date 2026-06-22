/**
 * 从请求头中获取文件名
 */
export const getFileNameFromHeaders = (headers: any) => {
  const disposition = headers?.['content-disposition'];
  if (!disposition) return '';
  const match = disposition.match(/filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/);
  if (match?.[1]) {
    return decodeURIComponent(match[1].replace(/['"]/g, ''));
  }
  return '';
};

/**
 * 获取时间范围
 */
export const getTimeRange = (type: string) => {
  const now = Date.now();
  const day = 24 * 60 * 60 * 1000;
  switch (type) {
    case 'today': {
      const start = new Date(now - (now % day));
      return [start.getTime(), now];
    }
    case 'week': {
      const start = new Date(now - 7 * day);
      return [start.getTime(), now];
    }
    case 'month': {
      const start = new Date(now - 30 * day);
      return [start.getTime(), now];
    }
    default: {
      return [];
    }
  }
};
