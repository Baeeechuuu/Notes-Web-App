import OpenAI from 'openai'

// Check if OpenAI API key is available
const hasOpenAIKey = !!process.env.OPENAI_API_KEY

const openai = hasOpenAIKey ? new OpenAI({
    apiKey: process.env.OPENAI_API_KEY!,
}) : null

export async function createEmbedding(text: string) {
    if (!openai) {
        // Return a mock embedding for development
        return Array(1536).fill(0).map(() => Math.random() - 0.5)
    }
    
    const response = await openai.embeddings.create({
        model: 'text-embedding-3-small',
        input: text
    })

    return response.data[0].embedding
}

export async function createManyEmbeddings(texts: string[]) {
    if (!openai) {
        // Return mock embeddings for development
        return texts.map(() => Array(1536).fill(0).map(() => Math.random() - 0.5))
    }
    
    const response = await openai.embeddings.create({
        model: 'text-embedding-3-small',
        input: texts
    })

    return response.data.map(item => item.embedding)
}

export async function chatWithAI(systemPrompt: string, userQuestion: string) {
    if (!openai) {
        // Return a mock response for development
        const mockResponses = [
            `Maaf, saya sedang dalam mode demo dan tidak dapat mengakses OpenAI API. Pertanyaan Anda tentang "${userQuestion}" menarik! Untuk menggunakan fitur AI penuh, silakan tambahkan OPENAI_API_KEY ke environment variables.`,
            `Saat ini saya dalam mode pengembangan tanpa akses ke OpenAI. Pertanyaan "${userQuestion}" akan dijawab dengan lebih baik setelah API key dikonfigurasi.`,
            `Demo mode aktif - pertanyaan Anda "${userQuestion}" telah diterima tetapi memerlukan konfigurasi OpenAI API untuk respons yang akurat.`,
            `Terima kasih atas pertanyaan "${userQuestion}". Dalam mode demo, saya memberikan respons contoh. Untuk fitur penuh, konfigurasikan OPENAI_API_KEY.`
        ]
        
        return mockResponses[Math.floor(Math.random() * mockResponses.length)]
    }
    
    const response = await openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
            {
                role: 'system',
                content: systemPrompt
            },
            {
                role: 'user',
                content: userQuestion
            }
        ],
        temperature: 0.7,
        max_tokens: 500
    })

    return response.choices[0].message.content || 'sorry, I could not generate a response.'
}