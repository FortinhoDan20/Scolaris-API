const express = require('express')
const cors = require('cors')
require('dotenv').config()





const app = express()



app.use(cors())
const port = process.env.port || 5000


app.use(express.urlencoded( { extended: true }))
app.use(express.json())




app.get('/', async (req, res ) => {
    res.status(200).send({
        state: true,
        message: 'WELCOME TO KELASI APP MANAGEMENT'
    })
})


app.listen(port, () => {

    console.log('Server started on port ' + port)
})

