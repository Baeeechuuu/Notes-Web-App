import { useChatCore } from "@/app/hooks/chat/useChatCore"

const chatSuggestions = [
    "Apa catatan terpenting saya minggu ini?",
    "Rangkum ide proyek saya dan urutkan berdasarkan prioritas",
    "Temukan semua catatan tentang pembelajaran dan pengembangan",
    "Apa wawasan utama dari ringkasan buku saya?",
    "Bantu saya mengatur catatan berdasarkan topik dan tema",
    "Apa saja tugas yang harus saya lakukan dari semua catatan?"
]

export default function useChatAll() {
    const chat = useChatCore({
        apiEndpoint: '/api/rag/chat-all',
        getRequestBody: (input) => ({ question: input })
    })

    return {
        ...chat,
        chatSuggestions
    }
}