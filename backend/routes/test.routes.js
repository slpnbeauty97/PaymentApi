const express = require('express')
const router = express.Router()

const supabase =
require('../config/supabase')

router.get('/supabase', async(req,res)=>{

    try{

        const { data, error } =
        await supabase
        .from('businesses')
        .select('*')

        if(error){
            return res.status(500).json(error)
        }

        res.json(data)

    }catch(err){

        res.status(500).json({
            error: err.message
        })

    }

})

module.exports = router