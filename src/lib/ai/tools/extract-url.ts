import { tool } from "ai";
import { z } from "zod";
import { tavily } from "@tavily/core";

const tvly = tavily({ apiKey: process.env.TAVILY_API_KEY });

export const extractWebUrl = () =>
    tool({
        description:
            "Extract Content From One Or More URLs. Use This To Retrieve, Summarize, Or Analyze Page Content. Returns Structured Data Per Page Including URL, Title, Content, And Favicon.",
        inputSchema: z.object({
            urls: z.array(z.url().describe("Website URL")),
        }),
        execute: async ({ urls }) => {
            try {
                const response = await tvly.extract(urls, {
                    includeFavicon: true,
                    includeImages: false,
                    topic: "general",
                    format: "markdown",
                    extractDepth: "basic",
                });

                const results = (response?.results || [])?.map((r: any) => ({
                    url: r.url,
                    content: r.rawContent || "No Content Extracted",
                    favicon: r.favicon || null,
                }));

                return {
                    success: true,
                    urls: urls,
                    results: results,
                    response_time: response.responseTime,
                };
            } catch (error) {
                return {
                    success: false,
                    message: "Extract URL Content Failed",
                    error:
                        error instanceof Error
                            ? error.message
                            : "Unknown Error",
                };
            }
        },
    });
