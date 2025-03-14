import { publicAxios } from '../axios';
import axios from 'axios';

export const getAccounts = async () => {
  try {
    const response = await publicAxios.get('/accounts');

    return response.data;
    // cookies: response.headers['set-cookie']
    // handle response as needed
  } catch (error) {
    throw error; // handle error appropriately
  }
};

export const deleteAccount = async (id) => {
  try {
    const response = await publicAxios.delete(`/accounts/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};