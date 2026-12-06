"use client";

import { useAuthToken } from "@/hooks/use-auth-token";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "../ui/card";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "../ui/form";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { RiLoader2Line } from "@remixicon/react";
import Link from "next/link";

const signInSchema = z.object({
    email: z.email("Invalid Email").min(1, "Email Required"),
    password: z.string().min(6, "Password Must Be At Least 6 Chars"),
});

type SignInFormValues = z.infer<typeof signInSchema>;

export const SignInForm = () => {
    const router = useRouter();
    const { setBearerToken } = useAuthToken();

    const [isLoading, setIsLoading] = useState<boolean>(false);

    const form = useForm<SignInFormValues>({
        resolver: zodResolver(signInSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    });

    async function onSubmit(values: SignInFormValues) {
        await authClient.signIn.email(
            {
                email: values.email,
                password: values.password,
                callbackURL: "/home",
            },
            {
                onRequest: () => {
                    setIsLoading(true);
                },
                onSuccess: (ctx) => {
                    const token = ctx.response.headers.get("set-auth-token");
                    if (token) {
                        setBearerToken(token);
                    }
                    router.replace("/home");
                    setIsLoading(false);
                },
                onError: (ctx) => {
                    setIsLoading(false);
                    toast.error(ctx.error.message);
                },
            },
        );
    }

    return (
        <div className="flex flex-col gap-6">
            <Card className="bg-transparent! border-0">
                <CardHeader className="text-center">
                    <CardTitle className="text-xl">Welcome Back</CardTitle>
                    <CardDescription>
                        Login With Your Wave-AI Account
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Form {...form}>
                        <form
                            onSubmit={form.handleSubmit(onSubmit)}
                            className="space-y-6"
                        >
                            <FormField
                                control={form.control}
                                name="email"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Email</FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="johndoe@example.com"
                                                type="email"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="password"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Password</FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="*****"
                                                type="password"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <Button
                                type="submit"
                                disabled={isLoading}
                                className="w-full text-white"
                            >
                                {isLoading && (
                                    <RiLoader2Line className="w-4 h-4 animate-spin" />
                                )}
                                Sign In
                            </Button>
                            <div className="text-center text-sm">
                                Dont Have An Account?{" "}
                                <Link
                                    href="/sign-up"
                                    className="underline underline-offset-4"
                                >
                                    Sign Up
                                </Link>
                            </div>
                        </form>
                    </Form>
                </CardContent>
            </Card>
        </div>
    );
};
