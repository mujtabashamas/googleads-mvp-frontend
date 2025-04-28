import { privateAxios } from "../axios";

/**
 * Create a new checkout session
 * @param {string} priceId - The Stripe price ID
 * @returns {Promise<{
 *   data: { checkoutUrl: string },
 *   message: string,
 *   error: null | string
 * }>}
 */
// export const createCheckoutSession = async (priceId) => {
//   try {
//     const response = await privateAxios.post('/billing/checkout', { priceId });
//     return response.data;
//   } catch (error) {
//     return error?.response?.data || "Something went wrong";
//   }
// };

/**
 * Update subscription
 * @param {string} priceId - The new Stripe price ID
 * @returns {Promise<{
 *   data: { status: string },
 *   message: string,
 *   error: null | string
 * }>}
 */
// export const updateSubscription = async (priceId) => {
//   try {
//     const response = await privateAxios.post('/billing/update-subscription', { priceId });
//     return response.data;
//   } catch (error) {
//     return error?.response?.data || "Something went wrong";
//   }
// };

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
};

/**
 * Add a new payment method
 * @returns {Promise<{
 *   data: { secret: string },
 *   message: string,
 *   error: null | string
 * }>}
 */
// export const addPaymentMethod = async () => {
//   try {
//     const response = await privateAxios.post('/billing/payment-methods');
//     return response.data;
//   } catch (error) {
//     return error?.response?.data || "Something went wrong";
//   }
// };

/**
 * Get user's payment methods
 * @returns {Promise<{
 *   data: Array<{
 *     _id: string,
 *     paymentMethodId: string,
 *     name: string,
 *     brand: string,
 *     last4: string,
 *     expMonth: number,
 *     expYear: number,
 *     current: boolean
 *   }>,
 *   message: string,
 *   error: null | string
 * }>}
 */
// export const getPaymentMethods = async () => {
//   try {
//     const response = await privateAxios.get('/billing/payment-methods');
//     return response.data;
//   } catch (error) {
//     return error?.response?.data || "Something went wrong";
//   }
// };

/**
 * Update payment method (make default)
 * @param {string} id - Payment method ID
 * @returns {Promise<{
 *   data: boolean,
 *   message: string,
 *   error: null | string
 * }>}
 */
// export const updatePaymentMethod = async (id) => {
//   try {
//     const response = await privateAxios.put('/billing/payment-methods', { id });
//     return response.data;
//   } catch (error) {
//     return error?.response?.data || "Something went wrong";
//   }
// };

/**
 * Remove payment method
 * @param {string} id - Payment method ID
 * @returns {Promise<{
 *   data: boolean,
 *   message: string,
 *   error: null | string
 * }>}
 */
// export const removePaymentMethod = async (id) => {
//   try {
//     const response = await privateAxios.delete(`/billing/payment-methods/${id}`);
//     return response.data;
//   } catch (error) {
//     return error?.response?.data || "Something went wrong";
//   }
// };

// export const getCustomerDetails = async () => {
//   try {
//     const response = await privateAxios.get('/billing/customer');
//     return response.data;
//   } catch (error) {
//     return error?.response?.data || "Something went wrong";
//   }
// }

/**
 * Update customer details
 * @param {{
 *   address: { line1: string },
 *   zipcode: string,
 *   city: string,
 *   country: string
 * }} customerData
 * @returns {Promise<{
 *   data: Object,
 *   message: string,
 *   error: null | string
 * }>}
 */
// export const updateCustomerDetails = async (customerData) => {
//   try {
//     const response = await privateAxios.put('/billing/customer', customerData);
//     return response.data;
//   } catch (error) {
//     return error?.response?.data || "Something went wrong";
//   }
// };

// export const getPackages = async () => {
//   try {
//     const response = await privateAxios.get('/billing/packages');
//     return response.data;
//   } catch (error) {
//     return error?.response?.data || "Something went wrong";
//   }
// }

export const getServerStats = async () => {
  try {
    const response = await privateAxios.get('/metrics');
    return response.data;
    console.log(response)
  } catch (error) {
    return error?.response?.data || "Something went wrong";
  }
}

export const getAnalytics = async () => {
  try {
    const response = await privateAxios.get('/admin/analytics');
    return response.data;
  } catch (error) {
    return error?.response?.data || "Something went wrong";
  }

}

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