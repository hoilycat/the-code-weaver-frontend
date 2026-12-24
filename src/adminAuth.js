const TOKEN_KEY = 'adminToken';
// 예전 버전이 모두에게 똑같이 주던 토큰. 브라우저에 남아 있으면 로그인으로 치지 않는다.
const LEGACY_TOKEN = 'secret-key-12345';

// 화면에 관리자 버튼을 보여줄지만 정한다. 실제 권한 검사는 서버가 한다.
export const isAdmin = () => {
  const token = localStorage.getItem(TOKEN_KEY);
  return Boolean(token) && token !== LEGACY_TOKEN;
};

export const saveAdminToken = (token) => localStorage.setItem(TOKEN_KEY, token);

export const clearAdminToken = () => localStorage.removeItem(TOKEN_KEY);

export const adminFetch = async (url, options = {}) => {
  const res = await fetch(url, {
    ...options,
    headers: {
      ...options.headers,
      Authorization: `Bearer ${localStorage.getItem(TOKEN_KEY)}`,
    },
  });

  if (res.status === 401) {
    clearAdminToken();
    throw new Error('로그인이 만료됐어요. 다시 로그인해 주세요.');
  }
  return res;
};
