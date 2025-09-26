const express = require('express')
const Route = express.Router()
const { userRegister, getRegister } = require('../controller/RegController')



Route.get('/register', getRegister)
Route.post('/register', userRegister)

module.exports = Route