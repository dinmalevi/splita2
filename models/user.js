const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    phoneNumber: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    role: {
        type: String,
        // required: true,
        trim: true
    },
    password: {
        type: String,
        required: true,
        trim: true
    },
    otp: {
        type: String,
        // required: true,
        trim: true
    },
    otpGeneratedAt: {
        type: Date  
    },
    profilePicture: {
       secureUrl : {
        type: String,
        // required: true,
        trim: true
       },
       publicId: {
        type: String,
        // required: true,
        trim: true
       }
    },
    isVerified: {
        type: Boolean,
        // required: true
    },
    bankName: {
        type: String,
        // required: true,
        trim: true
    },
    accountNumber: {
        type: String,
        // required: true,
        unique: true,
        trim: true,
        sparse: true
    }
}, {timestamps: true});

const userModel = mongoose.model('userInfo', userSchema)

module.exports = userModel