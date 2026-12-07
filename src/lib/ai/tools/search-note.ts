import { prisma } from "@/lib/prisma";
import { tool } from "ai";
import z from "zod";

export const searchNote = (userId: string) =>
    tool({
        description:
            "Search Through The User's Notes By Keywords In Title Or Content. Use This When The User Asks To Find, Search, Or Look Up Notes.",
        inputSchema: z.object({
            query: z.string().describe("Search Query To Find In Notes"),
            limit: z
                .number()
                .optional()
                .describe("Maximum Number Of Resultes (Default 10)"),
        }),
        execute: async ({ query, limit = 10 }) => {
            try {
                const notes = await prisma.note.findMany({
                    where: {
                        userId,
                        OR: [
                            {
                                title: {
                                    contains: query,
                                    mode: "insensitive",
                                },
                                content: {
                                    contains: query,
                                    mode: "insensitive",
                                },
                            },
                        ],
                    },
                    orderBy: { createdAt: "desc" },
                    take: limit,
                    select: {
                        id: true,
                        title: true,
                        content: true,
                        createdAt: true,
                    },
                });
                return {
                    success: true,
                    message: `Found ${notes.length} Notes Matching "${query}"`,
                    notes: notes,
                };
            } catch (error) {
                return {
                    success: false,
                    message: "Failed To Search Notes..",
                    error:
                        error instanceof Error
                            ? error.message
                            : "Unknown Error",
                };
            }
        },
    });
