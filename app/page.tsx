import { Navbar } from "@/components/navbar"
import HeroSection from "@/components/hero-section"
import { EnquiryBox } from "@/components/enquiry-box"
import { AboutUs } from "@/components/about-us"
import { SisterList } from "@/components/sister-list"
import { ClientList } from "@/components/client-list"
import { ContactSection } from "@/components/ContactSection"
import { CopyrightNote } from "@/components/CopyrightNote"
import { Footer } from "@/components/Footer"
import { Testimonials } from "@/components/testimonials"
export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <SisterList/>
      {/* <EnquiryBox /> */}
      <AboutUs />
      <ClientList />
      <Testimonials />
      <ContactSection />
      <Footer />
        <CopyrightNote />
    </main>
  )
}
