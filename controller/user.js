const userModel = require('../models/user')
const cloudinary = require('../middlewares/cloudinary')
const { brevo } = require('../utils/brevo')
const bcrypt = require('bcrypt')
const emailTemplate = require('../email')
const jwt = require('jsonwebtoken');
const otpGenerator = require('otp-generator')

exports.create = async (req, res) => {
    try {
        console.log('hello')
    } catch (error) {
        console.log(error)
    }
}

exports.createUser = async (req, res) => {
    try {
        console.log()
        const { fullName, email, phoneNumber, password } = req.body;
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt)

        const user = {
            fullName,
            email,
            phoneNumber,
            password: hashedPassword,
            otp: otpGenerator.generate(6, { upperCaseAlphabets: false, specialChars: false }),

        }
        const users = await userModel.find()
        const newUser = new userModel(user)
        console.log(newUser)

        // brevo(newUser.email, newUser.fullName, emailTemplate(newUser.fullName, newUser.otp))


        await newUser.save()

        res.status(201).json({
            message: `User created sucessfully`,
            data: newUser,
            count: users.length

        })

    } catch (error) {
        console.log(error.message),
            res.status(500).json({
                message: `Something went wrong!`
            })
    }
}

exports.addProfileDetails = async (req, res) => {
    try {
        const { _id } = req.params
        const findUser = await userModel.findById(_id)

        if (!findUser) {
            return res.status(404).json({
                message: `User not found`
            })
        }

        const file = req.file
        const sendToCloudinaryResponse = await cloudinary.uploader.upload(file.path);
        console.log(sendToCloudinaryResponse)

        const { bankName, accountNumber } = req.body;

        const newUpdate = {
            bankName,
            accountNumber,
            profilePicture: {
                secureUrl: sendToCloudinaryResponse.secure_url,
                publicId: sendToCloudinaryResponse.public_id
            }
        }

        const updateProfile = await userModel.findOneAndUpdate(
            { _id },
            newUpdate,
            { new: true }
        );

        res.status(200).json({
            message: `User profile updated sucessfully`,
            data: updateProfile
        })
    } catch (error) {
        console.log(error.message),
            res.status(500).json({
                message: `Something went wrong`
            })
    }
}

exports.verifyEmail = async (req, res) => {
    try {
        const { email, otp } = req.body;
        const user = await userModel.findOne({ email: email })
        console.log(user)
        if (!user) {
            return res.status(404).json({
                message: 'User not found'
            })
        };

        if (user.otp !== otp) {
            return res.status(400).json({
                message: 'Invalid OTP Provided'
            })
        };

        user.isVerified = true;
        await user.save();
        res.status(200).json({
            message: 'OTP Verified successfully',
            data: user
        })
    } catch (error) {
        console.log(error.message),
            res.status(500).json({
                message: `Something went wrong`
            })
    }
};


exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await userModel.findOne({ email: email })

        if (!user) {
            return res.status(404).json({
                message: 'Invalid Credentials'
            })
        };

        const correcrtPassword = await bcrypt.compare(password, user.password);

        if (!correcrtPassword) {
            return res.status(400).json({
                message: 'Invalid Credentials'
            })
        };


        if (user.isVerified = false) {
            return res.status(400).json({
                message: 'Please verify your email'
            })
        };

        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.SECRET_KEY,
            { expiresIn: '1d' }
        );

        res.status(200).json({
            message: 'Login sucessfull',
            token,
            user
        })
    } catch (error) {
        console.log(error),
            res.status(500).json({
                message: `Something went wrong`
            })
    }
}

exports.forgetPassword = async(req, res) => {
    try {
        // extract the user email from the request body
        const { email } = req.body
        // find user
        const user = await userModel.findOne({email: email.toLowerCase() });
        // check if user exits
        if(user === null){
            return res.status(404).json({
                message: 'Invalid credentials'
            })
        }
        // generate otp
        const otp = Math.round(Math.random() * 1e4)
        .toString()
        .padStart(4, '0');

        user.otp = otp
        user.otpExpires = Date.now() + ((1000 * 60 * 30));
        const data = {
            name: user.fullName,
            otp: otp
        }
        brevo(user.email, user.fullName, resetPasswordTemplate(data))
        await user.save()
        res.status(200).json({
            message: 'OTP sent successfully'
        })
    } catch (error) {
        console.log(error.message)
        res.status(500).json({
            message: 'Something went wrong'
        })
    }
}

exports.resetPassword = async(req, res) => {
    try {
        const { otp, Password, email } = req.body;
        const user = await userModel.findOne({ email: email.toLowerCase() });

        if(user == null) {
            return res.status(404).json({
                message: 'Invaild credentials'
            })
        }
        console.log(Date.now() > user.otpExpires)
        
        console.log(user.otp)

        if(Date.now() > user.otpExpires || otp !== user.otp) {
            return res.status(400).json({
                message: 'Invalid OTP'
            })
        }

        const salt = await bcrypt.genSalt(10);
        const hashPassword = await bcrypt.hash(Password, salt);
        user.Password = hashPassword
        await user.save();
        brevo(user.email, user.fullName, resetPasswordSuccessfulTemplate(user.fullName))
        res.status(200).json({
            message: 'Password reset successful'
        })
    } catch (error) {
        console.log(error.message)
        res.status(500).json({
            message: 'Something went wrong'
        })
    }
}

exports.resetPassword = async(req, res) => {
    try {
        const { otp, Password, email } = req.body;
        const user = await userModel.findOne({ email: email.toLowerCase() });

        if(user == null) {
            return res.status(404).json({
                message: 'Invaild credentials'
            })
        }
        console.log(Date.now() > user.otpExpires)
        
        console.log(user.otp)

        if(Date.now() > user.otpExpires || otp !== user.otp) {
            return res.status(400).json({
                message: 'Invalid OTP'
            })
        }

        const salt = await bcrypt.genSalt(10);
        const hashPassword = await bcrypt.hash(Password, salt);
        user.Password = hashPassword
        await user.save();
        brevo(user.email, user.fullName, resetPasswordSuccessfulTemplate(user.fullName))
        res.status(200).json({
            message: 'Password reset successful'
        })
    } catch (error) {
        console.log(error.message)
        res.status(500).json({
            message: 'Something went wrong'
        })
    }
}

exports.loginWithGoogle = async (req, res) => {
    try {
        console.log('User', req.user)
        const token = await jwt.sign({id: req.user._id, role: req.user.role}, process.env.SECRET_KEY, { expiresIn: '1d'});

        res.status(200).json({
            message: 'Login successfully',
            data: req.user.fullname,
            token
        })
    } catch (error) {
        console.log(error.message)
        res.status(500).json({
            message: 'Something went wrong'
        })
    }
}