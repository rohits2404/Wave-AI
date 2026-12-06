"use client";

import { authClient } from "@/lib/auth-client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import z from "zod";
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

const signUpSchema = z.object({
    name: z.string().min(2, "Name Must Be At Least 2 Char"),
    email: z.email("Invalid email").min(1, "Email Required"),
    password: z.string().min(6, "Password Must Be At Least 6 Chars"),
});

type SignUpFormValues = z.infer<typeof signUpSchema>;

export const SignUpForm = () => {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const form = useForm<SignUpFormValues>({
        resolver: zodResolver(signUpSchema),
        defaultValues: {
            name: "",
            email: "",
            password: "",
        },
    });

    async function onSubmit(values: SignUpFormValues) {
        await authClient.signUp.email(
            {
                name: values.name,
                email: values.email,
                password: values.password,
                callbackURL: "/home",
            },
            {
                onRequest: () => {
                    setIsLoading(true);
                },
                onSuccess: () => {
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
                    <CardTitle className="text-xl">Create An Account</CardTitle>
                    <CardDescription>Create a Wave.AI Account</CardDescription>
                </CardHeader>
                <CardContent>
                    <Form {...form}>
                        <form
                            onSubmit={form.handleSubmit(onSubmit)}
                            className="space-y-6"
                        >
                            <FormField
                                control={form.control}
                                name="name"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Name</FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="John Doe"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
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
                                Sign Up
                            </Button>
                            <div className="text-center text-sm">
                                Already Have An Account?{" "}
                                <Link
                                    href="/sign-in"
                                    className="underline underline-offset-4"
                                >
                                    Sign in
                                </Link>
                            </div>
                        </form>
                    </Form>
                </CardContent>
            </Card>
        </div>
    );
};
