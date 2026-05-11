const router = require('express').Router();
const { createUser, verifyEmail, login, forgetPassword, resetPassword, changePassword, loginWithGoogle } = require('../controller/user');
const { upload } = require('../middlewares/multer');
const { profile, loginProfile } = require('../middlewares/passport')
const { authentication } = require('../middlewares/auth')


router.post('/create-user', createUser)
router.post('/user/:id', upload.single('profilePicture'), createUser);
router.post('/verify-email', verifyEmail);

router.post('/login', login);
router.post('/forget-password', forgetPassword);

router.post('/reset-password', resetPassword);
// router.post('/change-password', authentication, changePassword);

router.get('/auth/google', profile);
router.get('/auth/google/callback', loginProfile, loginWithGoogle)

module.exports = router;