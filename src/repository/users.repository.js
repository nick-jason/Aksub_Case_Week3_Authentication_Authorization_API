import { PrismaClient } from "../../generated/prisma/client.ts";
const prisma = new PrismaClient();

class UsersRepository {
    static async getUser(email){
        return prisma.users.findUnique({
            where : {
                email: email
            },
            omit: {
                refreshToken: true
            }
        })
    }

    static async registerUser(data){
        return prisma.users.create({
            data
        })
    }

    static async updateUser(email, data){
        return prisma.users.update({
            where: {
                email: email
            },
            data
        })
    }
}

export default UsersRepository;