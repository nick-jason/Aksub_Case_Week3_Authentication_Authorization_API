import UsersRepository from "../repository/users.repository.js"

class UsersService{
    static async getUser(email){
        const user = await UsersRepository.getUser(email)

        if(!user || user.length === 0){
            const error = new Error(`Email not found`)
            error.statusCode = 404
            throw error
        }
        
        return user
    }

    static async logoutUser(email, refreshToken){
        const user = await UsersRepository.updateUser(email, refreshToken)

        if(!user || user.length === 0){
            const error = new Error(`Invalid Refresh Token`)
            error.statusCode = 404
            throw error
        }

        return user
    }

    static async registerUser(data){
        return UsersRepository.registerUser(data)
    }

    static async updateUser(email, data){
        return UsersRepository.updateUser(email, data)
    }
}

export default UsersService;