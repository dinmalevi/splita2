const mongoose = require('mongoose')

mongoose.connect(process.env.MONGO_URI).then(()=>{
    console.log('the connection is established')
}).catch((error)=>{
    console.log('unable to connect:', error.message)
})

