const axios = require("axios");

const BASE_URL = "https://cybqa.pesapal.com/pesapalv3/api";

/**
 * Get Pesapal Access Token
 */
async function getToken() {
  try {
    const response = await axios.post(
      `${BASE_URL}/Auth/RequestToken`,
      {
        consumer_key: process.env.PESAPAL_CONSUMER_KEY,
        consumer_secret: process.env.PESAPAL_CONSUMER_SECRET,
      }
    );

    return response.data.token;
  } catch (error) {
    console.error(
      "Pesapal Token Error:",
      error.response?.data || error.message
    );
    throw error;
  }
}

/**
 * Submit Order to Pesapal
 */
async function createOrder(orderData) {
  try {
    const token = await getToken();

    const response = await axios.post(
      `${BASE_URL}/Transactions/SubmitOrderRequest`,
      orderData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    return response.data;
  } catch (error) {
    console.error(
      "Pesapal Order Error:",
      error.response?.data || error.message
    );
    throw error;
  }
}

module.exports = {
  getToken,
  createOrder,
};