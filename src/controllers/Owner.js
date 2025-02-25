const Owner = require('../models/owner')
const bcryptjs = require('bcryptjs')
const jwt = require('jsonwebtoken')
const asyncHandler = require('express-async-handler')




const addOwner = asyncHandler(async(req, res) => {

    try {
        const salt = await bcryptjs.genSalt(10);
        const hashedPassword = await bcryptjs.hash(req.body.password, salt)

        const owner = new Owner({ ...req.body, password:hashedPassword})

        await owner.save()

        res.status(201).json({
            error: false,
            message: "successfully created",
            owner
        })
    } catch (e) {
        res.status(500).json({
            error: true,
            message: e.message,
          });
    }
})
const loginOwner = asyncHandler(async(req, res) => { 

    try {
        const { username, password } = req.body

        const owner = await Owner.findOne({ username })
        if(owner  && (await bcryptjs.compare(password, owner.password))){
            if(owner.isLocked){
                res.status(500).json({
                    state: false,
                    message: "Votre compte a été bloqué. Veuillez contacter l'administrateur"
                })

            }else{

                const token = generateToken(owner._id)

                res.status(200).json({
                    error: true,
                    message: "Connexion reussie",
                    owner, 
                    token 
                })
            }
        }else {
            res.status(500).json({
                error: false,
                message: "Vos identifiants sont erronés"
            })
        }
    }catch (e) {
        res.status(401).json({
            error: true,
            message: e.message
        })
    }
})

const getAllOwners = asyncHandler(async(req, res)  => {
    try {
        const owners = await Owner.find({ isLocked: false })

        res.status(200).json({
            error: false,
            data: owners
        })
    } catch (e) {
        res.status(500).json({
            error: true,
            message: e.message,
          });
    }
})

const getOwner = asyncHandler(async(req, res) => {
    try {
        const owner = await Owner.findById(req.params.id)

        res.status(200).json({
            error: false,
            owner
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
        const owner  = await Owner.findById(req.owner._id)

        res.status(200).json({
            error: false,
            owner
        })
    } catch (e) {
        res.status(500).json({
            error: true,
            message: e.message
        })
    }
})

const blockOwner = asyncHandler(async(req, res) => {
    try {
        const owner = await Owner.findById(req.params.id)

        
        if(owner.isLocked === true ){    
       
            console.log(owner.isLocked)

            await Owner.findByIdAndUpdate(req.params.id, { isLocked: false }, { new: true })

            res.status(201).json({
                error: false,
                message: "Le compte de l'utilisateur a été débloqué"
            })

        }else{
            await Owner.findByIdAndUpdate(req.params.id, { isLocked: true }, { new: true })
            res.status(201).json({
                error: false,
                message: "Le compte de l'utilisateur a été bloqué"
            })
        }
    } catch (e) {
        res.status(500).json({
            error: true,
            message: e.message
        })
    }
})


module.exports = { addOwner, loginOwner, getAllOwners, getOwner, blockOwner, profile }


const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET)
}