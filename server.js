const express = require('express');
const morgan = require('morgan')
const cors = require('cors')
const helmet=require('helmet')
let productrouter=require('./routes/productroutes')
let userrouter=require('./routes/userroutes')
require('dotenv').config()
const connection = require('./config/db')
const limiter=   require('./middleware/ratelimit')
let global=require('./middleware/globalcatchers')
const compression=require('compression')
const app = express()
const port = process.env.PORT||3000
//MIDDLEWARE
app.use(express.json())
app.use(morgan('combined'))
app.use(cors({}))
app.use(limiter)
app.use(helmet())
app.use('/',productrouter)
app.use('/api',userrouter)
app.use(compression())
app.use(global)

app.get('/health',(req,res)=>{
    res.json({msg:"server is active"})
})




app.listen(port, () => {
  console.log(` server is running on port ${port}`)
connection();  
})