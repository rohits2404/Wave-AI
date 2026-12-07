import { customProvider } from "ai";
import { createGroq } from "@ai-sdk/groq";
import { chatModels, DEVELOPMENT_CHAT_MODEL } from "./models";

const NODE_ENV = process.env.NODE_ENV!;

export const isProduction = NODE_ENV === "production";

const groq = createGroq({
    apiKey: process.env.GROQ_API_KEY,
});

const createLanguageModels = () => {
    const models: Record<string, any> = {};

    chatModels.forEach((model) => {
        models[model.id] = groq(model.id);
    });

    models[DEVELOPMENT_CHAT_MODEL] = groq(DEVELOPMENT_CHAT_MODEL);

    models["title-model"] = groq(DEVELOPMENT_CHAT_MODEL);

    return models;
};

export const myProvider = customProvider({
    languageModels: createLanguageModels(),
});
