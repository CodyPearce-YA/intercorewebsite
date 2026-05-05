"use client";

import { roboto, sofiaSans } from "@/data/fonts";
import Link from "next/link";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useMemo } from "react";
import { SignUp } from "@/app/components/ContactForm";

const date = new Date();
const year =  date.getFullYear();

export default function Footer() {
  const position = [52.46532392833768, 13.417142183605172];

  const Map = useMemo(
    () =>
      dynamic(() => import("./Map"), {
        loading: () => <p>A map is loading</p>,
        ssr: false,
      }),
    []
  );

  return (
    <footer>
      <div className="w-full grid grid-flow-col grid-cols-2 gap-8 px-20 py-10">
        <div className="flex flex-col gap-4">
          {/* Top Left: Address */}
          <div className="w-full">
            <Image
              src="/logo.png"
              alt="Intercore Logo"
              width={300}
              height={50}
            />
            <div className={`${sofiaSans.className} grid grid-cols-2`}>
              <div>
                <ul>
                  <li>Oberlandstr 13 - 14</li>
                  <li>12099 Berlin</li>
                  <li>Germany</li>
                </ul>
              </div>
              <div>
                <ul>
                  <li className="hover:text-ic-blue-600 hover:underline underline-offset-4 transition-all duration-600">
                    <Link 
                      href="https://www.google.com/maps/dir//Oberlandstra%C3%9Fe+13-14,+12099+Berlin,+Germany/@52.4652095,13.4145351,17z/data=!4m8!4m7!1m0!1m5!1m1!1s0x47a84f8dfa422521:0x5df680a8a535fb0b!2m2!1d13.41711!2d52.4652063?entry=ttu&g_ep=EgoyMDI1MDYxMS4wIKXMDSoASAFQAw%3D%3D"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Get Directions
                    </Link>
                  </li>
                  <li className="hover:text-ic-blue-600 hover:underline underline-offset-4 transition-all duration-600">
                    <Link
                      href="https://www.google.com/maps/place/Oberlandstra%C3%9Fe+13-14,+12099+Berlin,+Germany/@52.4652095,13.4145351,17z/data=!3m1!4b1!4m6!3m5!1s0x47a84f8dfa422521:0x5df680a8a535fb0b!8m2!3d52.4652063!4d13.41711!16s%2Fg%2F11c19y4zcq?entry=ttu&g_ep=EgoyMDI1MDYxMS4wIKXMDSoASAFQAw%3D%3D"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View on Maps
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          {/* Bottom Left: Map */}
          <div className="h-[300px] w-full">
            <Map position={position} zoom={17} />
          </div>
        </div>
        <div className="">
          {/* Top Right: Links */}
          <div className={`${sofiaSans.className} w-full grid grid-cols-3`}>
            <div>
              <h3 className={`${roboto.className} text-lg font-black`}>
                Products
              </h3>
              <ul>
                <li className="hover:text-ic-blue-600 hover:underline underline-offset-4 transition-all duration-600">
                  <Link href="#">Loudspeakers</Link>
                </li>
                <li className="hover:text-ic-blue-600 hover:underline underline-offset-4 transition-all duration-600">
                  <Link href="#">Sub-woofers</Link>
                </li>
                <li className="hover:text-ic-blue-600 hover:underline underline-offset-4 transition-all duration-600">
                  <Link href="#">Amplifiers</Link>
                </li>
                <li className="hover:text-ic-blue-600 hover:underline underline-offset-4 transition-all duration-600">
                  <Link href="#">Audio Devices</Link>
                </li>
                <li className="hover:text-ic-blue-600 hover:underline underline-offset-4 transition-all duration-600">
                  <Link href="#">Cables</Link>
                </li>
                <li className="hover:text-ic-blue-600 hover:underline underline-offset-4 transition-all duration-600">
                  <Link href="#">Termination</Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className={`${roboto.className} text-lg font-black`}>
                Support
              </h3>
              <ul>
                <li className="hover:text-ic-blue-600 hover:underline underline-offset-4 transition-all duration-600">
                  <Link href="#">Software Download</Link>
                </li>
                <li className="hover:text-ic-blue-600 hover:underline underline-offset-4 transition-all duration-600">
                  <Link href="#">Resource Center</Link>
                </li>
                <li className="hover:text-ic-blue-600 hover:underline underline-offset-4 transition-all duration-600">
                  <Link href="#">Feedback</Link>
                </li>
                <li className="hover:text-ic-blue-600 hover:underline underline-offset-4 transition-all duration-600">
                  <Link href="/contact">Contact Us</Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className={`${roboto.className} text-lg font-black`}>
                Company
              </h3>
              <ul>
                <li className="hover:text-ic-blue-600 hover:underline underline-offset-4 transition-all duration-600">
                  <Link href="/terms">Terms & Conditions</Link>
                </li>
                <li className="hover:text-ic-blue-600 hover:underline underline-offset-4 transition-all duration-600">
                  <Link href="#">Shipping Rates & Policies</Link>
                </li>
                <li className="hover:text-ic-blue-600 hover:underline underline-offset-4 transition-all duration-600">
                  <Link href="#">Returns & Replacements</Link>
                </li>
                <li className="hover:text-ic-blue-600 hover:underline underline-offset-4 transition-all duration-600">
                  <Link href="/privacy">Privacy</Link>
                </li>
                <li className="hover:text-ic-blue-600 hover:underline underline-offset-4 transition-all duration-600">
                  <Link href="#">Accessibility</Link>
                </li>
                <li className="hover:text-ic-blue-600 hover:underline underline-offset-4 transition-all duration-600">
                  <Link href="#">Trademark</Link>
                </li>
                <li className="hover:text-ic-blue-600 hover:underline underline-offset-4 transition-all duration-600">
                  <Link href="#">Help</Link>
                </li>
              </ul>
            </div>
          </div>
          {/* Bottom Right: Signup */}
          <SignUp />
          {/* Socials */}
        </div>
      </div>
      <div
        className={`${sofiaSans.className} mt-20 flex justify-center p-10 flex-col items-center`}
      >
        <p>
          &copy;{" "}
          <span className={`${roboto.className} font-black`}>INTERCORE</span>{" "}
          All Rights Reserved
        </p>
        <p>
          &copy; {year}{" "}
          <span className={`${roboto.className} font-black`}>INTERCORE</span>
        </p>
      </div>
    </footer>
  );
}