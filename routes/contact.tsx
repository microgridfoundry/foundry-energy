import { Head } from "fresh/runtime";
import Nav from "../components/Nav.tsx";
import Footer from "../components/Footer.tsx";
import PageHeader from "../components/PageHeader.tsx";
import ContactForm from "../islands/ContactForm.tsx";

export default function ContactPage() {
  return (
    <div className="relative min-h-screen flex flex-col bg-white">
      <Head>
        <title>Get in touch | Foundry</title>
      </Head>
      <Nav />
      <PageHeader
        title="Get in touch"
        intro="Whether you run a community energy organisation, are starting one, or want to fund outcomes in communities, we'd like to hear from you."
        image="/hazelmead-people.jpg"
        alt="The Hazelmead project team on site in hard hats and hi-vis"
        position="center 30%"
      />
      <section className="py-20">
        <div className="wrap grid lg:grid-cols-2 gap-12">
          <div>
            <ContactForm />
          </div>
          <div className="space-y-6">
            <div className="bg-ink text-mist rounded-md p-8">
              <h2 className="text-white text-2xl font-bold">
                Head office and operations
              </h2>
              <p className="mt-3 text-lg">
                Unit 21a, Easton Business Centre, Felix Road, Easton, Bristol,
                BS5 0HE
              </p>
            </div>
            <div className="rounded-md overflow-hidden h-[420px] bg-gray-100">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2486.115673119996!2d-2.549885084261516!3d51.45645097962549!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48718e7a6e2d5c9f%3A0x3d7a3f3f3f3f3f3f!2sEaston%20Business%20Centre%2C%20Felix%20Rd%2C%20Easton%2C%20Bristol%20BS5%200HE!5e0!3m2!1sen!2suk!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Foundry location"
                className="w-full h-full"
              >
              </iframe>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
