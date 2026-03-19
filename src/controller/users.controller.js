import UserService from "../service/users.service.js";
import { UserValidateSchema } from "../validator/users.validator.js";
import bcrypt from 'bcrypt'
import jwt from "jsonwebtoken";
import { generateAccessToken } from "../../middleware/auth/generateToken.js";

class UserController{
    static async getUser(req, res){
        try{
            const user = await UserService.getUser(req.user.email)

            res.status(200).json({
                message: `Login as ${user.username}`,
                data: user 
            })
        } catch(error) {
            res.status(error.statusCode || 500).json({
                message: error.message
            })
        }
    }

    static async loginUser(req, res){
        try{
            const {email, password} = req.body
            const user = await UserService.getUser(email)
            const isMatch = await bcrypt.compare(password, user.password)

            if(!isMatch){
                return res.status(403).json({
                    message: "Wrong password"
                })
            }

            const payload = {
                email: user.email,
                role: user.role
            }

            const accessToken = generateAccessToken(payload)
            const refreshToken = jwt.sign(payload, process.env.REFRESH_TOKEN_SECRET)
            const data = {
                ...user,
                refreshToken: refreshToken
            }
            UserService.updateUser(user.email, data)

            res.status(200).json({
                message: "Login success",
                data: {
                    username: data.username,
                    email: data.email,
                    role: data.role
                },
                accessToken: accessToken,
                refreshToken: refreshToken
            })

        } catch(error) {
            res.status(error.statusCode || 500).json({
                message: error.message
            })
        }
    }

    static async logoutUser(req, res){
        try{
            const {email} = req.body
            const refreshToken = null
            await UserService.logoutUser(email, {refreshToken})

            res.status(200).json({
                message: "Logout success"
            })

        } catch(error){
            res.status(error.statusCode || 500).json({
                message: error.message
            })
        }
    }

    static async registerUser(req, res){
        try{
            const {error, value} = UserValidateSchema.validate(req.body)
            if(error){
                return res.status(400).json({
                    message: error.details[0].message
                })
            }

            const hash = await bcrypt.hash(value.password, 13)
            const data = {
                ...value,
                password: hash,
            }

            const user = await UserService.registerUser(data)

            res.status(201).json({
                message: "User registerd",
                data: {
                    username: user.username,
                    email: user.email,
                    role: user.role,
                    dateOfBirth: user.dateOfBirth
                }
            })

        } catch(error){
            res.status(error.statusCode || 500).json({
                message: error.message
            })
        }
    }

    static async token(req, res){
        try{
            const {refreshToken} = req.body            
            jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET, (error, user) => {
                if(error) {
                    return res.status(403).json({
                        message: error.message
                    })
                }

                const payload = {
                    email: user.email,
                    role: user.role
                }

                const accessToken = generateAccessToken(payload)

                res.status(200).json({
                    data: {
                        email: user.email,
                        role: user.role
                    },
                    accessToken: accessToken
                })
            })

        } catch(error){
            res.status(error.statusCode || 500).json({
                message: error.message
            })
        }
    }

    static async AssignUserRole(req, res){
        try{
            const {email, role} = req.body
            const userData = await UserService.getUser(email)

            const {error} = UserValidateSchema.extract('role').validate(role)
            if(error){
                return res.status(400).json({
                    message: error.details[0].message
                })
            }

            const data = {
                ...userData,
                role: role
            }
            
            const user = await UserService.updateUser(email, data)

            res.status(200).json({
                message: "User role updated",
                data: {
                    username: user.username,
                    email: user.email,
                    role: user.role
                }
            })

        } catch(error){
            res.status(error.statusCode || 500).json({
                message: error.message
            })
        }
    }
}

export default UserController