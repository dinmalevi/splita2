const express = require ( 'express')

const router = express.Router()

const {createGroup} = require( '../controller/groupController')

router.post ('/group', createGroup)

module.exports = router