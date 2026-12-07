import { PricingSection } from "@/components/dashboard/billing/pricing-section";
import { Header } from "@/components/dashboard/header";
import React from "react";

const Billing = () => {
    return (
        <>
            <Header title="Billings" />
            <div className="w-full max-w-6xl mx-auto">
                <div className="w-full">
                    <PricingSection />
                </div>
            </div>
        </>
    );
};

export default Billing;
