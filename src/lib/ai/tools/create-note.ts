import { prisma } from "@/lib/prisma";
import { tool } from "ai";
import z from "zod";

export const createNote = (userId: string) =>
    tool({
        description:
            "Create a Note Or Save to Note With Title And Content .  Use This When The User Asks To Create, Save, Or Make a Note.",
        inputSchema: z.object({
            title: z.string().describe("The Title Of The Note"),
            content: z.string().describe("The Content/Body Of The Note"),
        }),
        execute: async ({ title, content }) => {
            console.log("CREATE NOTE TOOL CALL");
            try {
                const note = await prisma.note.create({
                    data: {
                        userId,
                        title: title,
                        content: content,
                    },
                });

                return {
                    success: true,
                    message: `Note "${title}" Created Successfully With ID: ${note.id}`,
                    noteId: note.id,
                    title: note.title,
                    content: note.content,
                };
            } catch (error) {
                return {
                    success: false,
                    message: "Failed To Create Note..",
                    error:
                        error instanceof Error ? error.message : "Unknow Error",
                };
            }
        },
    });
