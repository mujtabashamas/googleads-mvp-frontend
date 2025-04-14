import { privateAxios } from "../axios";

/**
 * Get user's subscriptions
 * @returns {Promise<{
 *   data: Array<{
 *     _id: string,
 *     subscriptionId: string,
 *     status: string,
 *     plan: {
 *       id: string,
 *       name: string,
 *       amount: number,
 *       currency: string,
 *       interval: string
 *     },
 *     currentPeriod: {
 *       start: Date,
 *       end: Date
 *     },
 *     cancelAtPeriodEnd: boolean,
 *     canceledAt: Date | null,
 *     createdAt: Date,
 *     updatedAt: Date
 *   }>,
 *   message: string,
 *   error: null | string
 * }>}
 */
export const getUserSubscriptions = async () => {
  try {
    const response = await privateAxios.get('/billing/subscriptions');
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || error.message);
  }
};

/**
 * Create a new checkout session
 * @param {string} priceId - The Stripe price ID
 * @returns {Promise<{
 *   data: { checkoutUrl: string },
 *   message: string,
 *   error: null | string
 * }>}
 */
export const createCheckoutSession = async (priceId) => {
  try {
    const response = await privateAxios.post('/billing/checkout', { priceId });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || error.message);
  }
};

/**
 * Update subscription
 * @param {string} priceId - The new Stripe price ID
 * @returns {Promise<{
 *   data: { status: string },
 *   message: string,
 *   error: null | string
 * }>}
 */
export const updateSubscription = async (priceId) => {
  try {
    const response = await privateAxios.post('/billing/update-subscription', { priceId });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || error.message);
  }
};

/**
 * Cancel subscription
 * @returns {Promise<{
 *   data: boolean,
 *   message: string,
 *   error: null | string
 * }>}
 */
export const cancelSubscription = async () => {
  try {
    const response = await privateAxios.delete('/billing/cancel-subscription');
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || error.message);
  }
};

/**
 * Get user's invoices
 * @returns {Promise<{
 *   data: Array<{
 *     _id: string,
 *     invoiceId: string,
 *     amountDue: number,
 *     amountPaid: number,
 *     amountRemaining: number,
 *     currency: string,
 *     status: string,
 *     url: string,
 *     pdf: string,
 *     createdAt: Date
 *   }>,
 *   message: string,
 *   error: null | string
 * }>}
 */
export const getUserInvoices = async () => {
  try {
    const response = await privateAxios.get('/billing/invoices');
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || error.message);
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
export const addPaymentMethod = async () => {
  try {
    const response = await privateAxios.post('/billing/payment-methods');
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || error.message);
  }
};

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
export const getPaymentMethods = async () => {
  try {
    const response = await privateAxios.get('/billing/payment-methods');
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || error.message);
  }
};

/**
 * Update payment method (make default)
 * @param {string} id - Payment method ID
 * @returns {Promise<{
 *   data: boolean,
 *   message: string,
 *   error: null | string
 * }>}
 */
export const updatePaymentMethod = async (id) => {
  try {
    const response = await privateAxios.put('/billing/payment-methods', { id });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || error.message);
  }
};

/**
 * Remove payment method
 * @param {string} id - Payment method ID
 * @returns {Promise<{
 *   data: boolean,
 *   message: string,
 *   error: null | string
 * }>}
 */
export const removePaymentMethod = async (id) => {
  try {
    const response = await privateAxios.delete(`/billing/payment-methods/${id}`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || error.message);
  }
};

/**
 * Get customer details
 * @returns {Promise<{
 *   data: {
 *     id: string,
 *     name: string,
 *     email: string,
 *     address: {
 *       line1: string,
 *       city: string,
 *       country: string,
 *       postal_code: string
 *     }
 *   },
 *   message: string,
 *   error: null | string
 * }>}
 */
export const getCustomerDetails = async () => {
  try {
    const response = await privateAxios.get('/billing/customer');
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || error.message);
  }
};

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
export const updateCustomerDetails = async (customerData) => {
  try {
    const response = await privateAxios.put('/billing/customer', customerData);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || error.message);
  }
};

export const getPackages = async () => {
  try {
    const response = await privateAxios.get('/billing/packages');
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || error.message);
  }
}