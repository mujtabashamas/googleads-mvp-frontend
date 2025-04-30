import { publicAxios } from '../axios';
import { privateAxios } from '../axios';

export const login = async (email, password) => {
  try {
    const response = await publicAxios.post('/auth/login', { email, password });
    return response.data;
  } catch (error) {
    return error?.response?.data || "Something went wrong";
  }
};

export const register = async (username, email, password) => {
  try {
    const response = await publicAxios.post('/auth/register', { username, email, password });
    return response.data;
  } catch (error) {
    return error?.response?.data || "Something went wrong";
  }
};

export const resetCode = async (email) => {
  try {
    const response = await publicAxios.post('/auth/reset-code', { email });
    return response.data;
  } catch (error) {
    return error?.response?.data || "Something went wrong";
  }
};

export const resetPassword = async (resetCode, password, confirmPassword) => {
  try {
    const response = await publicAxios.post('/auth/reset-password', { resetCode, password, confirmPassword });
    return response.data; // handle response as needed
  } catch (error) {
    return error?.response?.data || "Something went wrong";
  }
};

export const updateProfile = async (username, email, password, phone, firstname, lastname, image) => {
  try {
    const response = await publicAxios.put('/auth/profile', { username, email, password, phone, firstname, lastname, image });
    return response.data; // handle response as needed
  } catch (error) {
    return error?.response?.data || "Something went wrong";
  }
}

// export const checkToken = async (token) => {
//   try {
//     const response = await publicAxios.get(`/auth/check-token?token=${token}`);
//     return response.data; // handle response as needed
//   } catch (error) {
//     throw error; // handle error appropriately
//   }
// }
export const checkToken = async () => {
  try {
    const response = await publicAxios.get(`/auth/me`);
    return response.data; // handle response as needed
  } catch (error) {
    return error?.response?.data || "Something went wrong";
  }
}

export const changePassword = async (currentPassword, newPassword, confirmPassword) => {
  try {
    const response = await publicAxios.post('/auth/change-password', { currentPassword, newPassword, confirmPassword });
    return response.data; // handle response as needed
  } catch (error) {
    return error?.response?.data || "Something went wrong";
  }
}

export const googleOauthRedirect = async () => {
  try {
    const response = await publicAxios.get('/auth/google');
    return response.data
  } catch (error) {
    return error?.response?.data || "Something went wrong";
  }
}

export const getAccounts = async () => {
  try {
    const response = await privateAxios.get('/auth/accounts');
    return response.data;
  } catch (error) {
    console.log(error);
    return error?.response?.data || "Something went wrong";
  }
}
