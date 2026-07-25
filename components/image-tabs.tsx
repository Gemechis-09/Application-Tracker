"use client"
import { Button } from '../components/ui/button'
import Image from "next/image";
import { useState } from "react";

export default function ImageTabs(){
    const [activeTab, setActiveTab] = useState("organize");
    return(
        <section className="border-t bg-white py-16">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-6xl">
              <div className="flex justify-center gap-2 mb-8">
                <Button onClick={()=>setActiveTab("organize")} className={`rounded-lg px-3 text-sm font-medium transition-colors ${activeTab === "organize" ? "bg-primary text-white" : "bg-grey-100 text-grey-700 hover:bg-grey-200"}`}>Organize Application</Button>
                <Button onClick={()=>setActiveTab("hired")} className={`rounded-lg px-3 text-sm font-medium transition-colors ${activeTab === "hired" ? "bg-primary text-white" : "bg-grey-100 text-grey-700 hover:bg-grey-200"}`}>Get Hired</Button>
                <Button onClick={()=>setActiveTab("boards")} className={`rounded-lg px-3 text-sm font-medium transition-colors ${activeTab === "boards" ? "bg-primary text-white" : "bg-grey-100 text-grey-700 hover:bg-grey-200"}`}>Manage Boards</Button>
              </div>
              <div className="relative mx-auto max-w-5xl overflow-hidden rounded-lg border border-grey-200 shadow-xl">
                {activeTab === "organize" && <Image src="/hero-images/hero1.png" alt="Organize Application" width={1200} height={800} />}
                {activeTab === "hired" && <Image src="/hero-images/hero2.png" alt="Get Hired" width={1200} height={800} />}
                {activeTab === "boards" && <Image src="/hero-images/hero3.png" alt="Manage Boards" width={1200} height={800} />}
              </div>
            </div>
          </div>
        </section>
    )
}