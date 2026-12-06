export const PLAN_ENUM = {
    FREE: "free",
    PLUS: "plus",
    PREMIUM: "premium",
} as const;

export type PlanEnumType = (typeof PLAN_ENUM)[keyof typeof PLAN_ENUM];

export type PaidPlanEnumType = Exclude<PlanEnumType, "free">;

export const UPGRADEABLE_PLANS = [PLAN_ENUM.PLUS, PLAN_ENUM.PREMIUM];

const PLUS_PRICE_ID = process.env.STRIPE_PLUS_PLAN_ID!;
const PREMIUM_PRICE_ID = process.env.STRIPE_PREMIUM_PLAN_ID!;

export const PLANS = [
    {
        id: 1,
        name: PLAN_ENUM.FREE,
        price: 0,
        priceId: undefined,
        features: [
            "20 AI Generations Per Month",
            "Basic Support",
            "Limited Notes Creation",
            "Access To Core Features",
            "Community Access",
            "Single User Only",
        ],
        limits: {
            generations: 10,
        },
    },
    {
        id: 2,
        name: PLAN_ENUM.PLUS,
        price: 12,
        priceId: PLUS_PRICE_ID,
        features: [
            "300 AI Generations Per Month",
            "Unlimited Notes Creation",
            "Priority Support",
            "Access To All Features",
            "AI Advanced Search",
        ],
        limits: {
            generations: 300,
        },
    },
    {
        id: 3,
        name: PLAN_ENUM.PREMIUM,
        price: 24,
        priceId: PREMIUM_PRICE_ID,
        features: [
            "Unlimited AI Generations",
            "Unlimited Notes Creation",
            "Priority Support",
            "Early Access To New Features",
            "AI Advanced Search",
            "Advanced Admin & Analytics",
            "Custom Integrations & API Access",
        ],
        limits: {
            generations: Infinity,
        },
    },
];
