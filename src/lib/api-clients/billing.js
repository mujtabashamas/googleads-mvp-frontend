import { privateAxios } from "../axios";

/**
 * Create a new checkout session
 * @param {string} planId - The Stripe plan ID
 * @returns {Promise<{
 *   data: { checkoutUrl: string },
 *   message: string,
 *   error: null | string
 * }>}
 */
export const createCheckoutSession = async (planId) => {
  try {
    const response = await privateAxios.post('/billing/checkout', { planId });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || error.message);
  }
};

/**
 * Get user's subscription details
 * @returns {Promise<{
 *   data: Array<{
 *     _id: string,
 *     subscriptionId: string,
 *     status: string,
 *     currentPeriodStart: string,
 *     currentPeriodEnd: string,
 *     createdAt: string
 *   }>,
 *   message: string,
 *   error: null | string
 * }>}
 */
export const getSubscriptionDetails = async () => {
  try {
    const response = await privateAxios.get('/billing/subscriptions');
    if (response.data) {
      return response.data.data;
    }

    return [];
  } catch (error) {
    throw new Error(error.response?.data?.error || error.message);
  }
};

/**
 * Update subscription to a new plan
 * @param {string} planId - The new Stripe plan ID
 * @returns {Promise<{
 *   data: { status: string },
 *   message: string,
 *   error: null | string
 * }>}
 */
export const updateSubscription = async (planId) => {
  try {
    const response = await privateAxios.post('/billing/subscriptions', { planId });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.error || error.message);
  }
};

/**
 * Cancel an active subscription
 * @param {string} subscriptionId - The subscription ID to cancel
 * @returns {Promise<{
 *   data: object,
 *   message: string,
 *   error: null | string
 * }>}
 */
export const cancelSubscription = async (subscriptionId) => {
  try {
    const response = await privateAxios.post('/billing/subscriptions/cancel', { subscriptionId });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.error || error.message);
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
    const response = await privateAxios.get('/billing/payment-method');
    if (response.data) {
      return response.data.data;
    }

    return [];
  } catch (error) {
    throw new Error(error.response?.data?.error || error.message);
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
 *     createdAt: string
 *   }>,
 *   message: string,
 *   error: null | string
 * }>}
 */
export const getInvoices = async () => {
  try {
    const response = await privateAxios.get('/billing/invoices');
    if (response.data) {
      return response.data.data;
    }

    return [];
  } catch (error) {
    throw new Error(error.response?.data?.error || error.message);
  }
};

/**
 * Add a new payment method
 * @returns {Promise<{
 *   data: { setupIntent: object },
 *   message: string,
 *   error: null | string
 * }>}
 */
export const addPaymentMethod = async () => {
  try {
    const response = await privateAxios.post('/billing/payment-method');
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.error || error.message);
  }
};

/**
 * Update payment method
 * @param {string} id - Payment method ID
 * @returns {Promise<{
 *   data: boolean,
 *   message: string,
 *   error: null | string
 * }>}
 */
export const updatePaymentMethod = async (id) => {
  try {
    const response = await privateAxios.post(`/billing/payment-method/${id}`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.error || error.message);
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
    const response = await privateAxios.delete(`/billing/payment-method/${id}`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.error || error.message);
  }
};

/**
 * Get customer billing details
 * @returns {Promise<{
 *   data: {
 *     companyName: string,
 *     taxNumber: string,
 *     address: string,
 *     zipcode: string,
 *     city: string,
 *     country: string
 *   },
 *   message: string,
 *   error: null | string
 * }>}
 */
export const getCustomerDetails = async () => {
  try {
    const response = await privateAxios.get('/billing/customer');
    if (response.data) {
      return response.data.data;
    }

    return {};
  } catch (error) {
    throw new Error(error.response?.data?.error || error.message);
  }
};

/**
 * Update customer billing details
 * @param {{
 *   companyName: string,
 *   taxNumber: string,
 *   address: string,
 *   zipcode: string,
 *   city: string,
 *   country: string
 * }} customerDetails - The customer details to update
 * @returns {Promise<{
 *   data: object,
 *   message: string,
 *   error: null | string
 * }>}
 */
export const updateCustomerDetails = async (customerDetails) => {
  try {
    const response = await privateAxios.post('/billing/customer', customerDetails);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.error || error.message);
  }
};
