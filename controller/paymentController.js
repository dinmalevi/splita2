const axios = require('axios')
const groupModel = require('../models/group')
const paymentModel = require('../models/payment')
const userModel = require('../models/user')
const refGenerator = require('otp-generator')

exports.initializePayment = async (req, res) => {
    try {
        // get user id
        const userId = req.user.id
        // get group id from params
        const {groupId} = req.params
        // find user
        const user = await userModel.findById(userId)
        if (!user) {
            return res.status(404).json({
                message: `User not found`
            })
        }
        // find group
        const group = await groupModel.findById(groupId)
        console.log('group: ' , group)
        if (!group) {
            return res.status(404).json({
                message: `Group not found`
            })
        }
        // console.log(group.createdBy === group.members[0])
 

        // const stringedId = group.members.map(id => String(id))

        // if (!stringedId.includes(userId)) {
        //     console.log(group.members)
        //     return res.status(404).json({
        //         message: `User is not a member!`
        //     })
        // }

        // generate  ref code
        const ref = refGenerator.generate(15, {
            specialChars: false,
            upperCaseAlphabets: false, 
            lowerCaseAlphabets: false
        })
        const reference = `TCA-Splita-${ref}`

        //create payement data
        const paymentData = {
            amount: parseInt(group.contributionAmount),
            currency: 'NGN',
            reference,
            customer: {
                name: user.fullName,
                email: user.email
            },
            redirect_url: 'http://www.google.com/'
        }

        //initialize the payment using axios
        const paymentResponse = await axios.post('https://api.korapay.com/merchant/api/v1/charges/initialize', paymentData, {
            headers: {
                Authorization: `Bearer ${process.env.KORA_API_KEY}`
            }
        })

        // create payment record in db
        const payment = new paymentModel({
            amount: paymentData.amount,
            reference,
            userId,
            groupId,
            groupName: group.groupName
        })

        await payment.save()

        // Send a response
        res.status(200).json({
            message: `Payment initialized sucessful`,
            data: paymentResponse.data?.data,
            payment
        })

    } catch (error) {
        console.log(error.message)
        res.status(500).json({
            message: 'Error initializing payment'
        })
    }
}

exports.verifyPayment = async (req, res) => {
    try {
        // Extract the refrence from reuest query
        const { reference } = req.query;
        // Verify the status of te payment from Kora
        const { data } = await axios.get(`https://api.korapay.com/merchant/api/v1/charges/${reference}`, 
            {
                headers: {
                    Authorization: `Bearer ${process.env.KORA_API_KEY}`
                }
            }
        );

        // Update the Payment in  our app
        const payment = await paymentModel.findOne({reference})

        if (!payment) {
            return res.status(404).json({
                message: `Payment details not found`
            })
        }

        // Chek the status of the API and Transaction if successfull
        if (data?.status === true && data?.data.status === 'success') {
            payment.status = data?.data.status;
            await payment.save();
            // Send a success response
            return res.status(200).json({
                message: `Payment verifiied Successfully`,
                data: payment
            })
        } else {
            payment.status = data?.data.status;
            await payment.save();

            return res.status(200).json({
                message: `Payment not yet verified`
            })
        }
    } catch (error) {
        console.log(error.message)
        res.status(500).json({
            message: `Error fetching payment`
        })
    }
}

exports.getAllPaymentsByUer = async (req, res) => {
    try {
        
    } catch (error) {
        console.log(error.message)
        res.status(500).json({
            message: ``
        })
    }
}