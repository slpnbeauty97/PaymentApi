const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    res.send('IPN Endpoint is Live');
});

router.post('/', (req, res) => {

    console.log('========== IPN RECEIVED ==========');
    console.log(req.body);

    res.status(200).json({
        success: true
    });

});

module.exports = router;