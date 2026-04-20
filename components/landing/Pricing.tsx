"use client";

import Card from "../ui/Card";
import Link from "next/link";
import Button from "../ui/Button";

export default function Pricing() {
  return (
    <section className="px-8 py-24 bg-transparent text-center">
      <div className="max-w-5xl mx-auto">
        <h3 className="text-3xl font-extrabold text-[#F9FAFB]">Simple Pricing</h3>
        <p className="text-[#9CA3AF] mt-3 text-lg">
          Zero hidden fees. Start building for free today.
        </p>

        <div className="grid md:grid-cols-2 gap-8 mt-16 max-w-4xl mx-auto">

          {/* FREE */}
          <Card className="flex flex-col items-center p-10 border-[#2A3344] relative overflow-hidden group">
            <h4 className="font-bold text-xl text-[#F9FAFB]">Intro</h4>
            <p className="text-[#9CA3AF] mt-2">1 full resume generation</p>
            <div className="mt-8 mb-8">
              <span className="text-4xl font-extrabold text-[#F9FAFB]">$0</span>
              <span className="text-[#9CA3AF]">/lifetime</span>
            </div>

            <Link href="/builder" className="w-full">
              <Button variant="secondary" className="w-full py-3">
                Get Started
              </Button>
            </Link>
          </Card>

          {/* PRO */}
          <Card className="flex flex-col items-center p-10 border-[#3B82F6] bg-[#1F2937]/30 shadow-2xl shadow-blue-500/10 relative overflow-hidden group">
            <div className="absolute top-0 right-0 px-3 py-1 bg-[#3B82F6] text-white text-[10px] font-bold uppercase rounded-bl-lg">
              Popular
            </div>
            
            <h4 className="font-bold text-xl text-[#F9FAFB]">Pro Access</h4>
            <p className="text-[#9CA3AF] mt-2">Unlimited ATS optimization</p>
            <div className="mt-8 mb-8">
              <span className="text-4xl font-extrabold text-[#F9FAFB]">$9</span>
              <span className="text-[#9CA3AF]">/month</span>
            </div>

            <Button 
              className="w-full py-3"
              onClick={() => {
                alert("Stripe coming next 🚀");
              }}
            >
              Upgrade to Pro
            </Button>
          </Card>

        </div>
      </div>
    </section>
  );
}