"use server";

import { generateText, UIMessage } from "ai";
import { myProvider } from "./ai/providers";
import { prisma } from "./prisma";
import { PLAN_ENUM, PLANS } from "./constant";
import { HTTPException } from "hono/http-exception";

export async function generateTitleForUserMessage({
    message,
}: {
    message: UIMessage;
}) {
    try {
        const { text } = await generateText({
            model: myProvider.languageModel("title-model"),
            system: `\n
    - you will generate a short title based on the first message a user begins a conversation with
    - ensure it is not more than 80 characters long
    - the title should be a summary of the user's message
    - do not use quotes or colons`,
            prompt: JSON.stringify(message),
        });
        return text;
    } catch (error) {
        console.log("Tile AI Error", error);
        return "Untitled";
    }
}

export async function createDefaultSubscription(
    userId: string,
    stripeCustomerId: string,
) {
    try {
        const existingSubscription = await prisma.subscription.findFirst({
            where: {
                referenceId: userId,
            },
        });
        if (existingSubscription) {
            return {
                success: true,
                subscription: existingSubscription,
            };
        }

        const subscription = await prisma.subscription.create({
            data: {
                referenceId: userId,
                plan: PLAN_ENUM.FREE,
                stripeCustomerId: stripeCustomerId,
                status: "active",
            },
        });

        return { success: true, subscription };
    } catch (error) {
        console.log(error);
        return {
            success: false,
            error: "Failed To Create Subscription",
        };
    }
}

export async function checkGenerationLimit(userId: string) {
    const subscription = await prisma.subscription.findFirst({
        where: {
            referenceId: userId,
            status: "active",
        },
    });

    if (!subscription) {
        throw new HTTPException(404, { message: "No Active Subscription" });
    }

    const plan = PLANS.find((p) => p.name === subscription.plan);
    if (!plan)
        throw new HTTPException(400, {
            message: "No Subscription Or Invalid Plan",
        });

    const periodStart = subscription.periodStart ?? new Date(0);
    const periodEnd = subscription.periodEnd ?? new Date();

    const generationCount = await prisma.message.count({
        where: {
            chat: { userId },
            role: "assistant",
            createdAt: {
                gte: periodStart,
                lte: periodEnd,
            },
        },
    });

    const isAllowed =
        plan.limits.generations === Infinity ||
        generationCount < plan.limits.generations;

    const maxLimit = Math.max(0, plan.limits.generations - generationCount);

    const hasPaidSubscription = !!subscription.stripeSubscriptionId;

    return {
        isAllowed,
        hasPaidSubscription,
        plan: subscription.plan,
        generationsUsed: generationCount,
        generationsLimit:
            plan.limits.generations === Infinity
                ? null
                : plan.limits.generations,
        remainingGenerations:
            plan.limits.generations === Infinity ? "Unlimited" : maxLimit,
    };
}
