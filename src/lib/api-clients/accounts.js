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
    const response = await privateAxios.get('/api/admin/users');

    return response.data;
  } catch (error) {
    return error?.response?.data || "Something went wrong";
  }
}