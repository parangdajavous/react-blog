// 전역 상태관리 (user 정보)

// 1. 초기 상태
const initialState = {
  isLogin: false,
  jwt: "",
};

// 2. reducer
const reducer = (state = initialState, action) => {
  switch (action.type) {
    case "LOGIN":
      return {
        isLogin: true,
        jwt: action.jwt,
      };
    case "LOGOUT":
      return {
        isLogin: false,
        jwt: "",
      };
    default:
      return state;
  }
};

// 3. action - 정의 안 하면 화면에서 직접 구현해야함
export function login(jwt) {
  return {
    type: "LOGIN",
    jwt: jwt,
  };
}

export function logout() {
  return {
    type: "LOGOUT",
  };
}

export default reducer;
