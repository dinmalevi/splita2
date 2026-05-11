const express = require ( 'express')

const router = express.Router()

const {createGroup} = require( '../controller/groupController')
const { authenication } = require('../middlewares/auth')

router.post ('/group', authenication, createGroup)

module.exports = router