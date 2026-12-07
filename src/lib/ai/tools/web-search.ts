import { tool } from "ai";
import { z } from "zod";
import { tavily } from "@tavily/core";

const tvly = tavily({ apiKey: process.env.TAVILY_API_KEY });

export const webSearch = () =>
    tool({
        description:
            "Search The Web For Current Information. Use When You Need Up-To-Date Info Or When The User Asks To Search The Internet.",
        inputSchema: z.object({
            query: z.string().describe("Search Web Query"),
        }),
        execute: async ({ query }) => {
            try {
                const response = await tvly.search(query, {
                    includeAnswer: true,
                    includeFavicon: true,
                    includeImages: false,
                    maxResults: 3,
                });

                const results = (response.results || []).map((r: any) => ({
                    title: r.title,
                    url: r.url,
                    content: r.content,
                    favicon: r.favicon || null,
                }));

                return {
                    success: true,
                    answser: response.answer || "No Summary Available",
                    results: results,
                    response_time: response.responseTime,
                };
            } catch (error) {
                return {
                    success: false,
                    message: "Web Search Failed",
                    error:
                        error instanceof Error
                            ? error.message
                            : "Unknown Error",
                };
            }
        },
    });
