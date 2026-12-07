export interface ChatModel {
    id: string;
    name: string;
    description: string;
}

export const chatModels: ChatModel[] = [
    {
        id: "openai/gpt-oss-120b",
        name: "GPT OSS 120B",
        description: "Powerful Reasoning And Advanced chat Model By Groq",
    },
    {
        id: "openai/gpt-oss-20b",
        name: "GPT OSS 20B",
        description: "Fast And Efficient Model For Everyday Conversations",
    },
    {
        id: "llama-3.3-70b-versatile",
        name: "Llama 3.3 70B",
        description: "Meta's Powerful Llama Model Hosted On Groq",
    },
    {
        id: "llama-3.1-8b-instant",
        name: "Llama 3.1 8B Instant",
        description: "Ultra-Fast Model For Quick Responses",
    },
    {
        id: "qwen/qwen3.8-27b",
        name: "Qwen 3.8 27B",
        description: "Advanced Reasoning Model Hosted On Groq",
    },
];

export const DEFAULT_MODEL_ID = "openai/gpt-oss-120b";

export const DEVELOPMENT_CHAT_MODEL = "openai/gpt-oss-20b";

export const MODEL_OPTIONS = chatModels.map((m) => ({
    value: m.id,
    label: m.name,
}));
