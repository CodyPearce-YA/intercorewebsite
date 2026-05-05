// TODO:
// - Add mobile opts + layouts for store

import { products } from "@/data/data";
import { roboto, sofiaSans } from "@/data/fonts";
import Footer from "@/app/components/Footer";
import Navbar from "@/app/components/Navbar";
import type { Metadata } from "next";
import Image from "next/image";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "INTERCORE | HOME",
    description:
      "Home to the highest quality audio equipment",
  };
}

export default function Home() {
  let cables = [];
  let speaker = [];
  for (const item of products) {
    if (item.mainCat.includes("Cables")) {
      cables.push(item);
    } else if (item.mainCat.includes("Speaker")) {
      speaker.push(item);
    }
  }
  return (
    <>
      <main className="min-h-screen">
        {/* NAVBAR - Outside of hero container so it can stick properly */}
        <Navbar />
        
        {/* HERO SECTION WITH BACKGROUND */}
        <div className="relative w-full h-screen overflow-hidden">
          {/* Background Image */}
          <div className="absolute right-0 top-0 opacity-20 z-0 transform translate-x-1/4">
            <Image
              src="/products/IC-HEIB-01_TopView_00.png"
              alt="HEIB Plate"
              width={1920}
              height={1080}
              className="h-screen w-auto object-contain"
              priority={true}
            />
          </div>
          
          {/* HERO CONTENT */}
          <div
            className={`${roboto.className} relative z-10 w-full h-full flex flex-col items-center justify-center px-30`}
          >
            <h1 className="text-5xl font-black text-center">WELCOME TO INTERCORE</h1>
            <p className={`${sofiaSans.className} text-lg text-center mt-4`}>
              Home to the highest quality audio equipment
            </p>
          </div>
        </div>

        {/* ABOUT */}
        <section id="about" className="my-50">
          <h1 className={`${roboto.className} font-black text-2xl px-30 underline decoration-custom-blue-400`}>ABOUT INTERCORE</h1>
          <div className="flex px-30 gap-x-8 md:flex-row flex-col">
            {/* Left: Text */}
            <div className="flex-1 flex items-start">
              <div className={`${sofiaSans.className}`}>
                <p className="py-2">
                  Expertise and craftsmanship. These are perhaps the expressions
                  that best sum up the astonishing quality and finish of our
                  speakers. When unpacking the speakers, it's the impeccable German
                  craftsmanship that inevitably catches the eye.
                </p>
                <p className="py-2">
                  Every single one of our speakers is built by hand at
                  ourstate-of-the-art head quarters and manufacturing facility at
                  the home of Intercore in Berlin, Germany.
                </p>
                <p className="py-2">
                  Today even some high-end speakers are assembled in a matter of
                  hours, however, we work in a more meticulous way.
                </p>
                <p className="py-2">
                  Our speed of working is set to the focus, the detail and the
                  commitment that every craftsman and woman at Intercore brings to
                  their job. Quality and perfection sets the pace at Intercore.
                </p>
                <p className="py-2">
                  We are proud to say that Intercore speakers are both powerful and
                  yet also sophisticated.
                </p>
              </div>
            </div>
            {/* Right: Stacked Images */}
            <div className="flex flex-col w-[350px] min-w-[250px] gap-y-4">
              <div className="flex-1 min-h-[150px]">
                <Image
                  src="/products/anp-poe/IC-ANP-PoE_rear.png"
                  alt="Intercore Speaker Rear"
                  width={600}
                  height={400}
                  className="w-full h-full object-contain border"
                  priority={false}
                />
              </div>
              <div className="flex-1 min-h-[150px]">
                <Image
                  src="/products/anp-poe/IC-ANP-PoE_front.png"
                  alt="Intercore Speaker Front"
                  width={600}
                  height={400}
                  className="w-full h-full object-contain border"
                  priority={false}
                />
              </div>
            </div>
          </div>
        </section>
        
        {/* CLIENTS */}
        <section id="clients" className="">
          <div className="w-full h-50 bg-white flex items-center justify-evenly ">
            <Image
              className="grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-600"
              src="/clients/Crestron_Logo.jpg"
              alt="Crestron Logo"
              width={200}
              height={300} />
            <Image 
              className="grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-600"
              src="/clients/Dante_logo_spacing.png"
              alt="Dante Logo"
              width={150}
              height={150} />
            <Image 
              className="grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-600"
              src="/clients/NGTC_Logo.webp"
              alt="Nexgentec Audio Logo"
              width={150}
              height={150} />
          </div>
        </section>
        
        {/* Footer */}
        <Footer />
      </main>
    </>
  );
}