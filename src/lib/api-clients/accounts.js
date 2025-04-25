import { privateAxios } from '../axios';
import axios from 'axios';

// export const getAccounts = async () => {
//   try {
//     const limit = 100;
//     const page = 1;
//     const response = await privateAxios.get(`/accounts?limit=${limit}&page=${page}`);

//     return response.data;
//     // cookies: response.headers['set-cookie']
//     // handle response as needed
//   } catch (error) {
//     throw error; // handle error appropriately
//   }
// };

// export const deleteAccount = async (id) => {
//   try {
//     const response = await privateAxios.delete(`/accounts/${id}`);
//     return response.data;
//   } catch (error) {
//     throw error;
//   }
// };

export const getUsers = async () => {
  try {
    const response = await privateAxios.get('/admin/users');

    return response.data;
  } catch (error) {
    return error?.response?.data || "Something went wrong";
  }
}

export const updateUser = async (userId, username, email, firstName, lastName, phone, address, city, country, image) => {
  try {
    const response = await privateAxios.put('/admin/users', { userId, username, email, firstName, lastName, phone, address, city, country, image });

    return response.data;
  } catch (error) {
    return error?.response?.data || "Something went wrong";
  }
}

export const addUser = async (username, email, password, firstName, lastName, phone, address, city, country) => {
  try {
    const response = await privateAxios.post('/admin/users', { username, email, password, firstName, lastName, phone, address, city, country });

    return response.data;
  } catch (error) {
    return error?.response?.data || "Something went wrong";
  }
}

export const blockUser = async (userId, isBlocked) => {
  try {
    const response = await privateAxios.patch(`/admin/users/${userId}/ block`, { isBlocked });

    return response.data;
  } catch (error) {
    return error?.response?.data || "Something went wrong";
  }
}