const router = require('express').Router()

const { initializePayment, verifyPayment } = require('../controller/paymentController')
const { authenication } = require('../middlewares/auth')

router.post('/make-payment/:groupId', authenication, initializePayment)
router.get('/verify-payment', authenication, verifyPayment)

module.exports = router 