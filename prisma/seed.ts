import "dotenv/config";
import { PrismaClient, Role } from "../generated/prisma/client";
import bcrypt from 'bcrypt'

const prisma = new PrismaClient();

async function main() {
    await prisma.news.deleteMany()

    const news = await prisma.news.createMany({
        data: [
            {
                title: "The Future of Quantum Computing",
                content: "Exploring how qubits are set to redefine the limits of modern processing power and cryptography.",
                writer: "Dr. Aris Thorne",
                thumbnail: "quantum.jpg",
                publishedStatus: false,
            },
            {
                title: "AI in Healthcare: A New Era",
                content: "Artificial intelligence is transforming diagnostics, drug discovery, and patient care worldwide.",
                writer: "Dr. Maya Patel",
                thumbnail: "ai-health.jpg",
                publishedStatus: true,
            },
            {
                title: "Climate Change and Renewable Energy",
                content: "How solar and wind power are becoming the backbone of the global energy transition.",
                writer: "James Hartwell",
                thumbnail: "renewable.jpg",
                publishedStatus: false,
            },
            {
                title: "The Rise of Electric Vehicles",
                content: "EV adoption is accelerating globally as battery technology improves and prices drop.",
                writer: "Sara Nguyen",
                thumbnail: "ev.jpg",
                publishedStatus: false,
            },
            {
                title: "Cybersecurity in the Age of AI",
                content: "As AI becomes more powerful, so do the threats it enables — and the defenses it can provide.",
                writer: "Kevin Black",
                thumbnail: "cyber.jpg",
                publishedStatus: true,
            },
            {
                title: "Space Tourism: The Next Frontier",
                content: "Private companies are making space travel a reality for civilians, not just astronauts.",
                writer: "Elena Marsh",
                thumbnail: "space.jpg",
                publishedStatus: true,
            },
            {
                title: "Blockchain Beyond Cryptocurrency",
                content: "From supply chains to voting systems, blockchain is finding new applications every day.",
                writer: "Dr. Aris Thorne",
                thumbnail: "blockchain.jpg",
                publishedStatus: false,
            },
            {
                title: "The Mental Health Crisis in Tech",
                content: "High-pressure work environments in the tech industry are fueling a surge in burnout and anxiety.",
                writer: "Lisa Monroe",
                thumbnail: "mental-health.jpg",
                publishedStatus: true,
            },
            {
                title: "5G and the Internet of Things",
                content: "Ultra-fast 5G networks are enabling a new wave of connected devices and smart infrastructure.",
                writer: "Tom Reeves",
                thumbnail: "5g.jpg",
                publishedStatus: true,
            },
            {
                title: "The Ethics of Artificial Intelligence",
                content: "As AI systems grow more capable, questions of bias, accountability, and fairness become urgent.",
                writer: "Dr. Maya Patel",
                thumbnail: "ai-ethics.jpg",
                publishedStatus: false,
            },
        ]
    })

    await prisma.users.deleteMany()

    const users = [
        {
            username: "Admin",
            email: "sawitwowo@gmail.com",
            password: "adminsukasawit@123",
            role: Role.admin,
            dateOfBirth: new Date("2000-01-10")
        },
        {
            username: "Writer User",
            email: "writer@gmail.com",
            password: "Writer123",
            role: Role.writer,
            dateOfBirth: new Date("1995-05-20")
        },
        {
            username: "Editor User",
            email: "editor@gmail.com",
            password: "Editor123",
            role: Role.editor,
            dateOfBirth: new Date("1998-08-15")
        },
        {
            username: "Reader User",
            email: "reader@gmail.com",
            password: "Reader123",
            role: Role.reader,
            dateOfBirth: new Date("2000-03-25")
        }
    ]

    const hashedUsers = await Promise.all(
        users.map(async (user) => ({
            ...user,
            password: await bcrypt.hash(user.password, 13)
        }))
    )

    await prisma.users.createMany({
        data: hashedUsers
    })
        
    console.log({
        news, 
        users
    });
}
main()
  .catch((error) => {
        console.error("Seed failed:", error)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })