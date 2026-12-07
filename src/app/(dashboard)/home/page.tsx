import { MainSection } from "@/components/dashboard/home/main-section";
import { generateUUID } from "@/lib/utils";
import React from "react";

const Home = async () => {
    const id = generateUUID();

    return <MainSection key={id} id={id} />;
};

export default Home;
