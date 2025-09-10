module.exports = {

"[project]/.next-internal/server/app/api/rag/chat-all/route/actions.js [app-rsc] (server actions loader, ecmascript)": (function(__turbopack_context__) {

var { g: global, __dirname, m: module, e: exports } = __turbopack_context__;
{
}}),
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)": (function(__turbopack_context__) {

var { g: global, __dirname, m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)": (function(__turbopack_context__) {

var { g: global, __dirname, m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)": (function(__turbopack_context__) {

var { g: global, __dirname, m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)": (function(__turbopack_context__) {

var { g: global, __dirname, m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)": (function(__turbopack_context__) {

var { g: global, __dirname, m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}}),
"[externals]/@prisma/client [external] (@prisma/client, cjs)": (function(__turbopack_context__) {

var { g: global, __dirname, m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("@prisma/client", () => require("@prisma/client"));

module.exports = mod;
}}),
"[project]/lib/db.ts [app-route] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname } = __turbopack_context__;
{
__turbopack_context__.s({
    "prisma": (()=>prisma)
});
var __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/@prisma/client [external] (@prisma/client, cjs)");
;
const globalForPrisma = global;
const prisma = globalForPrisma.prisma || new __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$29$__["PrismaClient"]({
    datasourceUrl: process.env.DATABASE_URL
});
if ("TURBOPACK compile-time truthy", 1) globalForPrisma.prisma = prisma;
}}),
"[project]/lib/openai.ts [app-route] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname } = __turbopack_context__;
{
__turbopack_context__.s({
    "chatWithAI": (()=>chatWithAI),
    "createEmbedding": (()=>createEmbedding),
    "createManyEmbeddings": (()=>createManyEmbeddings)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$openai$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$module__evaluation$3e$__ = __turbopack_context__.i("[project]/node_modules/openai/index.mjs [app-route] (ecmascript) <module evaluation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$openai$2f$client$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__OpenAI__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/openai/client.mjs [app-route] (ecmascript) <export OpenAI as default>");
;
// Check if OpenAI API key is available
const hasOpenAIKey = !!process.env.OPENAI_API_KEY;
const openai = hasOpenAIKey ? new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$openai$2f$client$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__OpenAI__as__default$3e$__["default"]({
    apiKey: process.env.OPENAI_API_KEY
}) : null;
async function createEmbedding(text) {
    if (!openai) {
        // Return a mock embedding for development
        return Array(1536).fill(0).map(()=>Math.random() - 0.5);
    }
    const response = await openai.embeddings.create({
        model: 'text-embedding-3-small',
        input: text
    });
    return response.data[0].embedding;
}
async function createManyEmbeddings(texts) {
    if (!openai) {
        // Return mock embeddings for development
        return texts.map(()=>Array(1536).fill(0).map(()=>Math.random() - 0.5));
    }
    const response = await openai.embeddings.create({
        model: 'text-embedding-3-small',
        input: texts
    });
    return response.data.map((item)=>item.embedding);
}
async function chatWithAI(systemPrompt, userQuestion) {
    if (!openai) {
        // Return a mock response for development
        const mockResponses = [
            `Maaf, saya sedang dalam mode demo dan tidak dapat mengakses OpenAI API. Pertanyaan Anda tentang "${userQuestion}" menarik! Untuk menggunakan fitur AI penuh, silakan tambahkan OPENAI_API_KEY ke environment variables.`,
            `Saat ini saya dalam mode pengembangan tanpa akses ke OpenAI. Pertanyaan "${userQuestion}" akan dijawab dengan lebih baik setelah API key dikonfigurasi.`,
            `Demo mode aktif - pertanyaan Anda "${userQuestion}" telah diterima tetapi memerlukan konfigurasi OpenAI API untuk respons yang akurat.`,
            `Terima kasih atas pertanyaan "${userQuestion}". Dalam mode demo, saya memberikan respons contoh. Untuk fitur penuh, konfigurasikan OPENAI_API_KEY.`
        ];
        return mockResponses[Math.floor(Math.random() * mockResponses.length)];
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
    });
    return response.choices[0].message.content || 'sorry, I could not generate a response.';
}
}}),
"[externals]/node:stream [external] (node:stream, cjs)": (function(__turbopack_context__) {

var { g: global, __dirname, m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("node:stream", () => require("node:stream"));

module.exports = mod;
}}),
"[externals]/fs [external] (fs, cjs)": (function(__turbopack_context__) {

var { g: global, __dirname, m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("fs", () => require("fs"));

module.exports = mod;
}}),
"[externals]/path [external] (path, cjs)": (function(__turbopack_context__) {

var { g: global, __dirname, m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}}),
"[project]/lib/pinecone.ts [app-route] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname } = __turbopack_context__;
{
__turbopack_context__.s({
    "saveManyVectors": (()=>saveManyVectors),
    "searchVectors": (()=>searchVectors)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$pinecone$2d$database$2f$pinecone$2f$dist$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@pinecone-database/pinecone/dist/index.js [app-route] (ecmascript)");
;
// Check if Pinecone credentials are available
const hasPineconeKey = !!process.env.PINECONE_API_KEY && !!process.env.PINECONE_INDEX_NAME;
const pinecone = hasPineconeKey ? new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$pinecone$2d$database$2f$pinecone$2f$dist$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Pinecone"]({
    apiKey: process.env.PINECONE_API_KEY
}) : null;
const index = hasPineconeKey && pinecone ? pinecone.index(process.env.PINECONE_INDEX_NAME) : null;
async function saveManyVectors(vectors) {
    if (!index) {
        // In development mode without Pinecone, just log the operation
        console.log(`[DEMO] Would save ${vectors.length} vectors to Pinecone`);
        return;
    }
    const upsertData = vectors.map((v)=>({
            id: v.id,
            values: v.embedding,
            metadata: v.metadata
        }));
    await index.upsert(upsertData);
}
async function searchVectors(embedding, filter = {}, topK = 5) {
    if (!index) {
        // In development mode without Pinecone, return mock results
        console.log(`[DEMO] Would search vectors with filter:`, filter);
        return [];
    }
    const result = await index.query({
        vector: embedding,
        filter,
        topK,
        includeMetadata: true
    });
    return result.matches || [];
}
}}),
"[project]/lib/text-chunker.ts [app-route] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname } = __turbopack_context__;
{
__turbopack_context__.s({
    "chunkTranscript": (()=>chunkTranscript),
    "extractSpeaker": (()=>extractSpeaker)
});
function chunkTranscript(transcript) {
    const maxChunkSize = 500;
    const chunks = [];
    const speakerLines = transcript.split('\n').filter((line)=>line.trim());
    let currentChunk = '';
    let chunkIndex = 0;
    for (const line of speakerLines){
        if (currentChunk.length + line.length > maxChunkSize && currentChunk.length > 0) {
            chunks.push({
                content: currentChunk.trim(),
                chunkIndex: chunkIndex
            });
            chunkIndex++;
            currentChunk = line + '\n';
        } else {
            currentChunk += line + '\n';
        }
    }
    if (currentChunk.trim()) {
        chunks.push({
            content: currentChunk.trim(),
            chunkIndex: chunkIndex
        });
    }
    return chunks;
}
function extractSpeaker(text) {
    const match = text.match(/^([A-Za-z\s]+):\s*/);
    return match ? match[1].trim() : null;
}
}}),
"[project]/lib/rag.ts [app-route] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname } = __turbopack_context__;
{
__turbopack_context__.s({
    "chatWithAllMeetings": (()=>chatWithAllMeetings),
    "chatWithMeeting": (()=>chatWithMeeting),
    "processTranscript": (()=>processTranscript)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/db.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$openai$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/openai.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$pinecone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/pinecone.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$text$2d$chunker$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/text-chunker.ts [app-route] (ecmascript)");
;
;
;
;
async function processTranscript(meetingId, userId, transcript, meetingTitle) {
    const chunks = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$text$2d$chunker$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["chunkTranscript"])(transcript);
    const texts = chunks.map((chunk)=>chunk.content);
    const embeddings = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$openai$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createManyEmbeddings"])(texts);
    const dbChunks = chunks.map((chunk)=>({
            meetingId,
            chunkIndex: chunk.chunkIndex,
            content: chunk.content,
            speakerName: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$text$2d$chunker$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["extractSpeaker"])(chunk.content),
            vectorId: `${meetingId}_chunk_${chunk.chunkIndex}`
        }));
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].transcriptChunk.createMany({
        data: dbChunks,
        skipDuplicates: true
    });
    const vectors = chunks.map((chunk, index)=>({
            id: `${meetingId}_chunk_${chunk.chunkIndex}`,
            embedding: embeddings[index],
            metadata: {
                meetingId,
                userId,
                chunkIndex: chunk.chunkIndex,
                content: chunk.content,
                speakerName: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$text$2d$chunker$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["extractSpeaker"])(chunk.content),
                meetingTitle: meetingTitle || 'Untitled Meeting'
            }
        }));
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$pinecone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["saveManyVectors"])(vectors);
}
async function chatWithMeeting(userId, meetingId, question) {
    const questionEmbedding = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$openai$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createEmbedding"])(question);
    const results = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$pinecone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["searchVectors"])(questionEmbedding, {
        userId,
        meetingId
    }, 5);
    const meeting = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].meeting.findUnique({
        where: {
            id: meetingId
        }
    });
    const context = results.map((result)=>{
        const speaker = result.metadata?.speakerName || 'Unknown';
        const content = result.metadata?.content || '';
        return `${speaker}: ${content}`;
    }).join('\n\n');
    const systemPrompt = `You are helping someone understand their meeting.
    Meeting: ${meeting?.title || 'Untitled Meeting'}
    Date: ${meeting?.createdAt ? new Date(meeting.createdAt).toDateString() : 'Unknown'}

    Here's what was discussed:
    ${context}

    Answer the user's question based only on the meeting content above. If the answer isn't in the meeting, say so`;
    const answer = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$openai$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["chatWithAI"])(systemPrompt, question);
    return {
        answer,
        sources: results.map((result)=>({
                meetingId: result.metadata?.meetingId,
                content: result.metadata?.content,
                speakerName: result.metadata?.speakerName,
                confidence: result.score
            }))
    };
}
async function chatWithAllMeetings(userId, question) {
    const questionEmbedding = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$openai$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createEmbedding"])(question);
    const results = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$pinecone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["searchVectors"])(questionEmbedding, {
        userId
    }, 8);
    const context = results.map((result)=>{
        const meetingTitle = result.metadata?.meetingTitle || 'Untitled Meeting';
        const speaker = result.metadata?.speakerName || 'Unknown';
        const content = result.metadata?.content || '';
        return `Meeting: ${meetingTitle}\n${speaker}: ${content}`;
    }).join('\n\n---\n\n');
    const systemPrompt = `You are helping someone understand their meeting history.
    
    Here's what was discussed across their meetings:
    ${context}

    Answer the user's question based only on the meeting content above. When you reference something, mention which meetings its from.`;
    const answer = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$openai$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["chatWithAI"])(systemPrompt, question);
    return {
        answer,
        sources: results.map((result)=>({
                meetingId: result.metadata?.meetingId,
                meetingTitle: result.metadata?.meetingTitle,
                content: result.metadata?.content,
                speakerName: result.metadata?.speakerName,
                confidence: result.score
            }))
    };
}
}}),
"[externals]/node:crypto [external] (node:crypto, cjs)": (function(__turbopack_context__) {

var { g: global, __dirname, m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("node:crypto", () => require("node:crypto"));

module.exports = mod;
}}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)": (function(__turbopack_context__) {

var { g: global, __dirname, m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)": (function(__turbopack_context__) {

var { g: global, __dirname, m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}}),
"[project]/app/api/rag/chat-all/route.ts [app-route] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname } = __turbopack_context__;
{
__turbopack_context__.s({
    "POST": (()=>POST)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/db.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$rag$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/rag.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$clerk$2f$nextjs$2f$dist$2f$esm$2f$app$2d$router$2f$server$2f$auth$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@clerk/nextjs/dist/esm/app-router/server/auth.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
;
;
;
;
async function POST(request) {
    try {
        const { question, userId: slackUserId } = await request.json();
        if (!question) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'missing question'
            }, {
                status: 400
            });
        }
        // For development - return mock response if database is not available
        if (!process.env.DATABASE_URL || process.env.DATABASE_URL === "file:./dev.db") {
            // Mock AI response for note-taking
            const mockResponses = [
                `Saya dapat membantu Anda mencari dan mengorganisir catatan. Pertanyaan Anda tentang "${question}" menarik! Saat ini saya dalam mode demo, jadi saya memberikan respons contoh.`,
                `Berdasarkan pertanyaan "${question}", biasanya saya akan mencari melalui semua dokumen dan catatan Anda. Untuk fungsionalitas penuh, silakan hubungkan database Anda.`,
                `Saya dirancang untuk membantu mencari informasi di catatan Anda menggunakan AI. Pertanyaan tentang "${question}" akan dijawab lebih detail setelah database terhubung.`,
                `Terima kasih atas pertanyaan tentang "${question}". Dalam pengaturan lengkap, saya akan menganalisis dokumen Anda dan memberikan wawasan yang detail.`
            ];
            const randomResponse = mockResponses[Math.floor(Math.random() * mockResponses.length)];
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                answer: randomResponse,
                sources: [],
                timestamp: new Date().toISOString()
            });
        }
        let targetUserId = slackUserId;
        if (!slackUserId) {
            const { userId: clerkUserId } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$clerk$2f$nextjs$2f$dist$2f$esm$2f$app$2d$router$2f$server$2f$auth$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["auth"])();
            if (!clerkUserId) {
                return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                    error: 'not logged in'
                }, {
                    status: 401
                });
            }
            targetUserId = clerkUserId;
        } else {
            const user = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].user.findUnique({
                where: {
                    id: slackUserId
                },
                select: {
                    clerkId: true
                }
            });
            if (!user) {
                return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                    error: 'user not found'
                }, {
                    status: 404
                });
            }
            targetUserId = user.clerkId;
        }
        const response = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$rag$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["chatWithAllMeetings"])(targetUserId, question);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(response);
    } catch (error) {
        console.error('error in chat:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'failed to process question',
            answer: "I encountered an error while searching your notes. Please try again or check your connection."
        }, {
            status: 500
        });
    }
}
}}),

};

//# sourceMappingURL=%5Broot-of-the-server%5D__05270488._.js.map