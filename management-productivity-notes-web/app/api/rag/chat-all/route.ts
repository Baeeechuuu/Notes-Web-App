import { prisma } from "@/lib/db";
import { chatWithAllMeetings } from "@/lib/rag";
import { auth } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
    try {
        const { question, userId: slackUserId } = await request.json()

        if (!question) {
            return NextResponse.json({ error: 'missing question' }, { status: 400 })
        }

        // For development - return mock response if database is not available
        if (!process.env.DATABASE_URL || process.env.DATABASE_URL === "file:./dev.db") {
            // Mock AI response for note-taking
            const mockResponses = [
                `Saya dapat membantu Anda mencari dan mengorganisir catatan. Pertanyaan Anda tentang "${question}" menarik! Saat ini saya dalam mode demo, jadi saya memberikan respons contoh.`,
                `Berdasarkan pertanyaan "${question}", biasanya saya akan mencari melalui semua dokumen dan catatan Anda. Untuk fungsionalitas penuh, silakan hubungkan database Anda.`,
                `Saya dirancang untuk membantu mencari informasi di catatan Anda menggunakan AI. Pertanyaan tentang "${question}" akan dijawab lebih detail setelah database terhubung.`,
                `Terima kasih atas pertanyaan tentang "${question}". Dalam pengaturan lengkap, saya akan menganalisis dokumen Anda dan memberikan wawasan yang detail.`
            ]
            
            const randomResponse = mockResponses[Math.floor(Math.random() * mockResponses.length)]
            
            return NextResponse.json({
                answer: randomResponse,
                sources: [],
                timestamp: new Date().toISOString()
            })
        }

        let targetUserId = slackUserId

        if (!slackUserId) {
            const { userId: clerkUserId } = await auth()
            if (!clerkUserId) {
                return NextResponse.json({ error: 'not logged in' }, { status: 401 })
            }

            targetUserId = clerkUserId
        } else {
            const user = await prisma.user.findUnique({
                where: {
                    id: slackUserId
                },
                select: {
                    clerkId: true
                }
            })

            if (!user) {
                return NextResponse.json({ error: 'user not found' }, { status: 404 })
            }

            targetUserId = user.clerkId
        }

        const response = await chatWithAllMeetings(targetUserId, question)

        return NextResponse.json(response)
    } catch (error) {
        console.error('error in chat:', error)
        return NextResponse.json({
            error: 'failed to process question',
            answer: "I encountered an error while searching your notes. Please try again or check your connection."
        }, { status: 500 })
    }
}