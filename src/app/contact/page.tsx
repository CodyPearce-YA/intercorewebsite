import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { ContactForm } from "../components/ContactForm";
import type { Metadata } from "next";
import { roboto, sofiaSans } from "@/data/fonts";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "INTERCORE | CONTACT",
    description:
      "Get in touch with Intercore - Contact us for inquiries about our high-quality audio equipment",
  };
}

export default function Contact() {
  return (
    <>
      <Navbar />
      <section className="bg-background text-foreground">
        <div className={`${sofiaSans.className} mb-20`}>
        {/* <div className={`${sofiaSans.className} grid grid-cols-2 mb-20`}></div> */}
          <ContactForm />
          {/* <div className="w-vw/50 h-full mt-50">
            <h1 className={`${roboto.className} text-3xl font-black text-foreground mb-2`}>Contact Us:</h1>
            <div className="contact-details">
              <div className="flex flex-row text-md">
                <h2 className={`${roboto.className} flex-1`}>Email</h2>
                <p className="flex-1">
                  <a href="mailto:info@intercorecable.com">info@intercorecable.com</a>
                </p>
              </div>
              <div className="flex flex-row text-md">
                <h2 className={`${roboto.className} flex-1`}>Phone</h2>
                <p className="flex-1">
                  <a href="tel:+493054707475">+49 30 5470 7475</a>
                </p>
              </div>
              <div className="flex flex-row text-md">
                <h2 className={`${roboto.className} flex-1`}>Find Us:</h2>
                <ul className="flex-1">
                  <li>Oberlandstr 13 - 14</li>
                  <li>12099 Berlin</li>
                  <li>Germnay</li>
                </ul>
              </div>  
            </div>
          </div> */}
        </div>
      </section>
      <Footer />
    </>
  );
}