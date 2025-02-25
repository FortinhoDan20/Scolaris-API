const User = require('../models/user')
const Account = require('../models/account')
const bcryptjs = require('bcryptjs')
const asyncHandler = require('express-async-handler')




const addUser = asyncHandler(async(req, res) => {

    try {

        const { username, role, address, schoolName, slug }= req.body
        const salt = await bcryptjs.genSalt(10);
        const hashedPassword = await bcryptjs.hash(req.body.password, salt)

        const user = new User(req.body)
        const account = new Account({ username: username, role: role,  user: user._id, isPromoter: true, password:hashedPassword})

        await user.save()
        await account.save()

        res.status(201).json({
            error: false,
            message: "successfully created user",
            user,
            account,
        })
    } catch (e) {
        res.status(500).json({
            error: true,
            message: e.message,
          });
    }
})

const getAllUsers = asyncHandler(async(req, res)  => {
    try {
        const users = await User.find()

        res.status(200).json({
            error: false,
            users
        })
    } catch (e) {
        res.status(500).json({
            error: true,
            message: e.message,
          });
    }
})

const getUser = asyncHandler(async(req, res) => {
    try {
        const user = await User.findById(req.params.id)

        res.status(200).json({
            error: false,
            user
        })
    } catch (e) {
        res.status(500).json({
            error: true,
            message: e.message
        })
    }
})

const profile = asyncHandler(async(req, res) => {
    try {
        const account  = await Account.findById(req.account._id).populate(['user'])

        res.status(200).json({
            error: false,
            account
        })
    } catch (e) {
        res.status(500).json({
            error: true,
            message: e.message
        })
    }
})




module.exports = { addUser, getAllUsers, getUser, profile }


