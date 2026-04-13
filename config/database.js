const mongoose = require('mongoose')

mongoose.connect('mongodb+srv://chidinmarophina7_db_user:WGZLiyZFy7H57OjC@cluster0.8i5iipu.mongodb.net/').then(()=>{
    console.log('the connection is established')
}).catch((error)=>{
    console.log('unable to connect:', error.message)
})
