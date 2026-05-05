import Navbar from "@/app/components/Navbar"
import Footer from "@/app/components/Footer"
import { roboto, sofiaSans } from "@/data/fonts"

export default function AudioNetworkPlayers() {
  return (
    <>
      <Navbar />
      <div className={`${sofiaSans.className} px-20 flex justify-center`}>
        <div className="w-full my-10 h-200" id="hero">
          <h1 className={`${roboto.className} font-black text-2xl underline`}>Audio Network Players</h1>
          <p>We have a selection of audio network player suited to many needs</p>
          <p>Insert comparisons of ANP devices once recieved from Cody</p>
        </div> 
      </div>
      <Footer />
    </>
  )
}