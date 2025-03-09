import { publicAxios } from '../axios';
import axios from 'axios';

export const login = async (email, password) => {
  try {
    const response = await publicAxios.post('/api/auth/login', { email, password });

    return {
      data: response.data,
      cookies: response.headers['set-cookie']
    }; // handle response as needed
  } catch (error) {
    throw error; // handle error appropriately
  }
};

export const register = async (username, email, password) => {
  try {
    const response = await publicAxios.post('/api/auth/register', { username, email, password });
    return {
      data: response.data,
      cookies: response.headers['set-cookie']
    }; // handle response as needed
  } catch (error) {
    throw error; // handle error appropriately
  }
};

export const resetCode = async (email) => {
  try {
    const response = await publicAxios.post('/api/auth/reset-code', { email });
    return response.data; // handle response as needed
  } catch (error) {
    throw error; // handle error appropriately
  }
};

export const resetPassword = async (resetCode, password, confirmPassword) => {
  try {
    const response = await publicAxios.post('/api/auth/reset-password', { resetCode, password, confirmPassword });
    return response.data; // handle response as needed
  } catch (error) {
    throw error; // handle error appropriately
  }
};

export const updateProfile = async (username, email, password, phone, firstname, lastname, image) => {
  try {
    const response = await publicAxios.put('/api/auth/profile', { username, email, password, phone, firstname, lastname, image });
    return response.data; // handle response as needed
  } catch (error) {
    throw error; // handle error appropriately
  }
}

// export const checkToken = async (token) => {
//   try {
//     const response = await publicAxios.get(`/api/auth/check-token?token=${token}`);
//     return response.data; // handle response as needed
//   } catch (error) {
//     throw error; // handle error appropriately
//   }
// }
export const checkToken = async () => {
  try {
    const response = await publicAxios.get(`/api/auth/me`);
    return response.data; // handle response as needed
  } catch (error) {
    throw error; // handle error appropriately
  }
}

export const changePassword = async (currentPassword, newPassword, confirmPassword) => {
  try {
    const response = await publicAxios.post('/api/auth/change-password', { currentPassword, newPassword, confirmPassword });
    return response.data; // handle response as needed
  } catch (error) {
    throw error; // handle error appropriately
  }
}


