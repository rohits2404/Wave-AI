import { ChatHistory } from "./chat-history";

type Props = {
    children: React.ReactNode;
};

export const MainContent = ({ children }: Props) => {
    return (
        <>
            <main className="relative w-full h-auto overflow-hidden">
                {children}
            </main>
            <ChatHistory />
        </>
    );
};
