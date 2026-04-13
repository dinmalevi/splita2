const mongoose = require('mongoose')

const groupSchema = new mongoose.Schema({
    groupName: {
        type: String,
        required: true,
        trim: true
    },
    // createdBy:{
    //   type:mongoose.Schema.Types.ObjectId,
    //   ref:"userInfo",
    //   required:true
    // },
    members: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'userInfo',
        required: true
    }],
    contributionAmount: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    contributionFrequency :{
        type: String,
        enum: ['daily','weekly' ,'monthly' ,'monthly'],
        required: true,
        trim: true
    },
    payoutFrequency: {
        type: String,
        required: true,
        enum: ['daily','weekly' ,'monthly' ,'monthly'],
        trim: true
    },
    describedGroup: {
        type: String,
        trim: true,
        required: true
    },
    describedGroup: {
        type: String,
        trim: true
    },
    totalMembers: {
        type: String,
        trim: true,
        required: true
    }
});

const groupModel = mongoose.model('grohpInfo', groupSchema)

module.exports = groupModel