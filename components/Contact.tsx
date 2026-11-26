import ContactForm from "../islands/ContactForm.tsx";

export default function Contact() {
  return (
    <div id="contact" className="py-16 bg-blue-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <div className="text-white">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Get in touch
            </h2>
            <p className="text-xl text-yellow-300 mb-6">
              Get in touch to discuss your project.
            </p>
            <p className="text-blue-50 mb-4">
              Whether you run a community energy company, are starting one, or
              fund clean energy for communities, we'd love to hear from you.
            </p>
            <p className="text-blue-100">
              Unit 21a, Easton Business Centre, Felix Road, Easton, Bristol, BS5
              0HE
            </p>
          </div>
          <ContactForm className="bg-white rounded-2xl p-8 shadow-lg" />
        </div>
      </div>
    </div>
  );
}
