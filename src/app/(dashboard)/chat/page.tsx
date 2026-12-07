import { ChatInterface } from "@/components/chat";
import { Header } from "@/components/dashboard/header";
import { generateUUID } from "@/lib/utils";
import React from "react";

const ChatPage = async () => {
    const id = generateUUID();
    return (
        <>
            <Header showActions />
            <div className="relative w-full">
                <ChatInterface
                    key={id}
                    chatId={id}
                    initialMessages={[]}
                    initialLoading={false}
                    onlyInput={false}
                />
            </div>
        </>
    );
};

export default ChatPage;
