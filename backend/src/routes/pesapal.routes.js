const express = require("express");
const router = express.Router();

const {
  getToken,
  createOrder,
} = require("../services/pesapal.service");

/**
 * Test Token
 */
router.get("/token", async (req, res) => {
  try {
    const token = await getToken();

    res.json({
      success: true,
      token,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      error: error.response?.data || error.message,
    });
  }
});

/**
 * Create Checkout Order
 */
router.post("/create-order", async (req, res) => {
  try {
    const {
      amount,
      description,
      currency,
    } = req.body;

    const order = {
      id: `LF-${Date.now()}`,

      currency: currency || "KES",

      amount,

      description,

      callback_url: process.env.PESAPAL_CALLBACK_URL,

      notification_id: process.env.PESAPAL_IPN_ID,

      billing_address: {
        email_address: "customer@test.com",

        phone_number: "254712345678",

        country_code: "KE",

        first_name: "Chris",

        last_name: "Customer",
      },
    };

    const result = await createOrder(order);

    res.json(result);
  } catch (error) {
    console.error(error.response?.data || error.message);

    res.status(500).json({
      success: false,
      error: error.response?.data || error.message,
    });
  }
});

module.exports = router;