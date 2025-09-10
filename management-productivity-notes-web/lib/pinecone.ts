import { Pinecone } from '@pinecone-database/pinecone'

// Check if Pinecone credentials are available
const hasPineconeKey = !!process.env.PINECONE_API_KEY && !!process.env.PINECONE_INDEX_NAME

const pinecone = hasPineconeKey ? new Pinecone({
    apiKey: process.env.PINECONE_API_KEY!,
}) : null

const index = hasPineconeKey && pinecone ? pinecone.index(process.env.PINECONE_INDEX_NAME!) : null

export async function saveManyVectors(vectors: Array<{
    id: string
    embedding: number[]
    metadata: any
}>) {
    if (!index) {
        // In development mode without Pinecone, just log the operation
        console.log(`[DEMO] Would save ${vectors.length} vectors to Pinecone`)
        return
    }
    
    const upsertData = vectors.map(v => ({
        id: v.id,
        values: v.embedding,
        metadata: v.metadata
    }))

    await index.upsert(upsertData)
}

export async function searchVectors(
    embedding: number[],
    filter: any = {},
    topK: number = 5
) {
    if (!index) {
        // In development mode without Pinecone, return mock results
        console.log(`[DEMO] Would search vectors with filter:`, filter)
        return []
    }
    
    const result = await index.query({
        vector: embedding,
        filter,
        topK,
        includeMetadata: true
    })

    return result.matches || []
}

