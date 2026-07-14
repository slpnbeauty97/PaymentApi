const axios = require('axios');

/**
 * Helper function to retrieve the authentication token from Pesapal Cybqa
 */
const getAuthToken = async () => {
    try {
        const response = await axios.post(`${process.env.PESAPAL_BASE_URL}/api/Auth/RegisterToken`, {
            consumer_key: process.env.PESAPAL_CONSUMER_KEY,
            consumer_secret: process.env.PESAPAL_CONSUMER_SECRET
        });
        return response.data.token;
    } catch (error) {
        console.error("Pesapal Auth Token Generation Failed:", error.response?.data || error.message);
        throw new Error("Failed to authenticate with Pesapal");
    }
};

/**
 * POST /api/pesapal/create-order
 * Initiates the payment order request and returns a checkout redirect URL to the frontend
 */
exports.initiatePayment = async (req, res) => {
    try {
        // Destructure data coming from your React landing page frontend
        const { amount, description, phone, email, firstName, lastName } = req.body;
        
        // Fetch valid authentication bearer token
        const token = await getAuthToken();

        // Construct the strict Pesapal V3 payload object
        const orderData = {
            id: `LINKFLO_${Date.now()}`, // Unique merchant transaction reference
            amount: amount || 5000,      // Fallback to 5000 if not passed
            currency: "KES",
            description: description || "Website Design Payment",
            billing_address: {
                phone_number: phone || "0712345678", // Staging M-Pesa phone number fallback
                email_address: email || "billing@linkflo.com",
                first_name: firstName || "Client",
                last_name: lastName || "Linkflo",
                country_code: "KE"
            },
            // The browser redirects here along with query params after user fills the PIN
            callback_url: `https://146a-62-8-94-111.ngrok-free.app/api/pesapal/success`, 
            notification_id: "13bc13b7-198e-4a60-b586-da2c51fcbb5a" // Your active IPN ID
        };

        // Submit the order payload to the Pesapal V3 sandbox endpoint
        const response = await axios.post(
            `${process.env.PESAPAL_BASE_URL}/api/Transactions/SubmitOrderRequest`,
            orderData,
            { 
                headers: { 
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                } 
            }
        );

        // Send back the direct checkout url to window.location.href on your frontend
        return res.status(200).json({ 
            success: true, 
            redirect_url: response.data.redirect_url 
        });

    } catch (error) {
        console.error("Payment Initiation Failed:", error.response?.data || error.message);
        return res.status(500).json({ 
            success: false, 
            error: "Failed to initiate payment setup with gateway." 
        });
    }
};

/**
 * GET /api/pesapal/success
 * Receives the client's browser redirect from Pesapal after completing execution
 */
exports.paymentSuccessCallback = async (req, res) => {
    try {
        const { OrderTrackingId, OrderMerchantReference } = req.query;
        
        console.log(`========== CLIENT RETURNED FROM GATEWAY ==========`);
        console.log(`Merchant Ref: ${OrderMerchantReference}`);
        console.log(`Tracking ID: ${OrderTrackingId}`);

        // You can either redirect the user back to a React frontend success page:
        // return res.redirect('http://localhost:5173/success');
        
        // Or render a quick native verification message:
        return res.send(`
            <div style="text-align: center; font-family: sans-serif; padding-top: 50px;">
                <h2 style="color: #28a745;">Payment Submitted successfully!</h2>
                <p>Merchant Reference: <strong>${OrderMerchantReference}</strong></p>
                <p>Tracking ID: <strong>${OrderTrackingId}</strong></p>
                <p>We are verifying your M-Pesa STK push. You can close this window.</p>
            </div>
        `);
    } catch (error) {
        console.error("Success Redirect Error:", error.message);
        return res.status(500).send("An error occurred processing execution feedback.");
    }
};