const express = require('express')
const cors = require('cors')
require('dotenv').config()
const connectDB = require("./db/mongoose");



connectDB()

const app = express()



app.use(cors())
const port = process.env.PORT


app.use(express.urlencoded( { extended: true }))
app.use(express.json())


 

app.get('/', async (req, res ) => {
    res.status(200).send({
        state: true,
        message: 'WELCOME TO KELASI APP MANAGEMENT'
    })
})

app.use('/api-owner', require('./routes/owner'))
app.use('/api-promoter', require('./routes/promoter'))
app.use('/api-cycle', require('./routes/cycle'))
app.use('/api-user', require('./routes/user'))
app.use('/api-option', require('./routes/options'))

app.listen(port, () => {

    console.log('Server started on port ' + port)
})

