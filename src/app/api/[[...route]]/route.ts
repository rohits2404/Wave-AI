import { Hono } from "hono";
import { HTTPException } from "hono/http-exception";
import { noteRoute } from "./note";
import { getAuthUser } from "@/lib/hono/hono-middlware";
import { handle } from "@hono/vercel";
import { chatRoute } from "./chat";
import { subscriptionRoute } from "./subscription";

export const runtime = "nodejs";

const app = new Hono();

app.onError((err, c) => {
    if (err instanceof HTTPException) {
        return err.getResponse();
    }
    return c.json({
        error: "Internal Error",
    });
});

const routes = app
    .basePath("/api")
    .route("/note", noteRoute)
    .route("/chat", chatRoute)
    .route("/subscription", subscriptionRoute);

routes.get("/", getAuthUser, (c) => {
    return c.json({
        message: "Hello From Wave AI",
    });
});

export type AppType = typeof routes;

export const GET = handle(app);
export const POST = handle(app);
export const PATCH = handle(app);
export const PUT = handle(app);
export const DELETE = handle(app);
