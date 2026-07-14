require('dotenv').config()

const express = require('express')
const cors = require('cors')

const app = express()

app.use(cors())
app.use(express.json())

const testRoutes =
require('./routes/test.routes')

app.use('/api', testRoutes)

const ipnRoutes = require('./routes/ipn.routes');

app.use('/api/pesapal/ipn', ipnRoutes);

const pesapalRoutes =
require('./routes/pesapal.routes');

app.use('/api/pesapal', pesapalRoutes);

app.get('/', (req, res) => {
    res.send('LinkFlo API Running')
})


app.listen(5000, () => {
    console.log('Server running on port 5000')



})