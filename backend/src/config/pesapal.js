const axios = require('axios')

async function getToken() {

 const response = await axios.post(
   'https://pay.pesapal.com/v3/api/Auth/RequestToken',
   {
     consumer_key:
       process.env.PESAPAL_CONSUMER_KEY,

     consumer_secret:
       process.env.PESAPAL_CONSUMER_SECRET
   }
 )

 return response.data.token
}

module.exports = {
 getToken
}