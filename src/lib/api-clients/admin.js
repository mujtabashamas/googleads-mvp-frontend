import { privateAxios } from "../axios";

export const getAnalytics = async () => {
  try {
    const response = await privateAxios.get('/admin/analytics');
    return response.data;
  } catch (error) {
    return error?.response?.data || "Something went wrong";
  }
}

/**
 * Cancel subscription
 * @returns {Promise<{
 *   data: boolean,
 *   message: string,
 *   error: null | string
 * }>}
 */
export const cancelSubscription = async (subscriptionId, cancelAtPeriodEnd) => {
  try {
    const response = await privateAxios.patch(`/admin/subscriptions/${subscriptionId}/cancel`, { cancelAtPeriodEnd });
    return response.data;
  } catch (error) {
    return error?.response?.data || "Something went wrong";
  }
}

export const getPackages = async () => {
  try {
    const response = await privateAxios.get('/billing/packages');
    return response.data;
  } catch (error) {
    return error?.response?.data || "Something went wrong";
  }
}

export const getServerStats = async () => {
  try {
    const response = await privateAxios.get('/metrics');
    return response.data;
    // console.log(response)
  } catch (error) {
    return error?.response?.data || "Something went wrong";
  }
}

// --- ADMIN ANALYTICS ---
// (Removed duplicate getAnalytics to fix redeclaration lint error)

// --- ADMIN USERS ---
export const getUsers = async () => {
  try {
    const response = await privateAxios.get('/admin/users');
    return response.data;
  } catch (error) {
    return error?.response?.data || "Something went wrong";
  }
};

export const addUser = async (userData) => {
  try {
    const response = await privateAxios.post('/admin/users', userData);
    return response.data;
  } catch (error) {
    return error?.response?.data || "Something went wrong";
  }
};

export const updateUser = async (userData) => {
  try {
    const response = await privateAxios.put('/admin/users', userData);
    return response.data;
  } catch (error) {
    return error?.response?.data || "Something went wrong";
  }
};

export const blockUser = async (userId, block) => {
  try {
    const response = await privateAxios.patch(`/admin/users/${userId}/block`, { block });
    return response.data;
  } catch (error) {
    return error?.response?.data || "Something went wrong";
  }
};

// --- ADMIN SUBSCRIPTIONS ---
export const getAdminSubscriptions = async () => {
  try {
    const response = await privateAxios.get('/admin/users/subscriptions');
    return response.data;
  } catch (error) {
    return error?.response?.data || "Something went wrong";
  }
};

export const getAdminInvoices = async () => {
  try {
    const response = await privateAxios.get('/admin/users/invoices');
    return response.data;
  } catch (error) {
    return error?.response?.data || "Something went wrong";
  }
};

export const adminCancelSubscription = async (subscriptionId, cancelAtPeriodEnd) => {
  try {
    const response = await privateAxios.patch(`/admin/users/subscriptions/${subscriptionId}/cancel`, { cancelAtPeriodEnd });
    return response.data;
  } catch (error) {
    return error?.response?.data || "Something went wrong";
  }
};

/**
 * Get support requests
 * @returns {Promise<{ data: Array, message: string, error: null | string }>}
 */
export const getSupportRequests = async () => {
  try {
    const response = await privateAxios.get('/admin/support-requests');
    return response.data;
  } catch (error) {
    return error?.response?.data || "Something went wrong";
  }
};

/**
 * Update a support request
 * @param {string} id - Support request ID
 * @param {object} updateData - Data to update (e.g. status, response)
 * @returns {Promise<{ data: object, message: string, error: null | string }>}
 */
export const updateSupportRequest = async (id, updateData) => {
  try {
    const response = await privateAxios.patch(`/admin/support-requests/${id}`, updateData);
    return response.data;
  } catch (error) {
    return error?.response?.data || "Something went wrong";
  }
};