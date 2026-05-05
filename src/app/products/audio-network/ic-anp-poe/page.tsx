import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import DownloadButton from "@/app/components/DownloadButton";
import AddToCartButton from "@/app/components/AddToCartButton";
import { products } from "@/data/data";
import type { Metadata } from "next";
import { roboto, sofiaSans } from "@/data/fonts";
import Image from "next/image";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "INTERCORE | IC-ANP-PoE",
    description: "IC-ANP-PoE Audio Network Player Datasheet and Product Page"
  };
}


export default function ICANPPoE() {
  const product = products.find((p) => p.key === "ic-anp-poe");
  return (
    <>
      <Navbar />
      <div className={`${sofiaSans.className} parent flex flex-col mt-60 h-fit pb-[110px]`}>
        <div className="content-left h-[600px] flex-1">

          <div className="content-container flex flex-col px-20">
            <h1 className={`${roboto.className} font-black text-3xl underline decoration-blue-500`}>IC-ANP-PoE</h1>
            <p className="text-gray-300 font-bold">Audio Network Player</p>
            <div className="description-parent flex flex-col pt-10">
              <p className="flex-1">
                Introducing the ANP-PoE – the ultimate audio network
                  player designed to elevate your music experience to
                  new heights. seamlessly connects to your home
                  network, allowing you to stream high-quality music in
                  any room. Immerse yourself in crystal-clear sound as
                  you effortlessly control your favorite tunes from your
                  smartphone or tablet. Whether you're hosting a party or
                  relaxing at home, the ANP-PoE ensures every beat is
                  delivered with precision and richness. Upgrade your
                  audio game with the ANP-PoE and discover a world of
                  immersive, wireless music enjoyment like never before.
              </p>
              <Image 
                className="flex-1 h-auto w-auto object-contain" 
                src="/products/anp-poe/IC-ANP-PoE_showcase01.png" 
                alt="IC-ANP-PoE Isometric View" 
                width={2000} 
                height={2000}
                priority={false}
              />
            </div>
          </div>
        </div>

        <div className="content-right h-[600px] flex-1 px-20 py-20 bg-white text-black">
          <h1 className={`${roboto.className} font-black text-3xl underline decoration-blue-500`}>Technical Data</h1>
          <div className="technical-data pt-11">
            <div className="flex flex-row bg-neutral-500/10">
              <h3 className={`${roboto.className} font-bold flex-1`}>Dimensions [WxHxD]</h3>
              <p className="flex-1">122 x 44,45 x 217 mm [4,41 x 1,75 x 8,54 inches]</p>
            </div>
            <div className="flex flex-row">
              <h3 className={`${roboto.className} font-bold flex-1`}>Weight</h3>
              <p className="flex-1">xx Kgs</p>
            </div>
            <div className="flex flex-row bg-neutral-500/10">
              <h3 className={`${roboto.className} font-bold flex-1`}>Accessories</h3>
              <ul className="flex-1">
                <li>Power Supply</li>
                <li>120V Lead</li>
                <li>230V Lead</li>
                <li>Ethernet cable</li>
                <li>Stereo-Cinch cable</li>
                <li>Quick Start Guide</li>
              </ul>
            </div>
            <div className="flex flex-row">
              <h3 className={`${roboto.className} font-bold flex-1`}>Power Requirements</h3>
              <p className="flex-1">TBA</p>
            </div>
            <div className="flex flex-row bg-neutral-500/10">
              <h3 className={`${roboto.className} font-bold flex-1`}>Supported Audio Formats</h3>
              <p className="flex-1">MP3, AAC, WMA, WMA-L, OGG, ALAC, OPUS, FLAC, MQA, WAV, AIFF, MPEG-4, SLS</p>
            </div>
            <div className="flex flex-row">
              <h3 className={`${roboto.className} font-bold flex-1`}>Connections</h3>
              <p className="flex-1">2x RCA</p>
            </div>
          </div>
          <div className="flex flex-row gap-4">
          <DownloadButton
            filePath="/downloads/IC-ANP-PoE_DS_00.pdf"
            downloadName="IC-ANP-PoE_Datasheet.pdf"
            className="btn-lg text-white"
          >
            Download Datasheet
          </DownloadButton>
          {product && (
            <AddToCartButton
              product={product}
              className="btn-lg bg-primary text-primary-foreground border-transparent hover:opacity-90"
            />
          )}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}