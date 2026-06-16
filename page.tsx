import Navbar          from '@/components/Navbar'
import Hero            from '@/components/Hero'
import Services        from '@/components/Services'
import WhyUs           from '@/components/WhyUs'
import Process         from '@/components/Process'
import Contact         from '@/components/Contact'
import Footer          from '@/components/Footer'
import WhatsAppButton  from '@/components/WhatsAppButton'

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero     />
        <Services />
        <WhyUs    />
        <Process  />
        <Contact  />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
