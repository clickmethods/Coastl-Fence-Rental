import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { QuoteForm } from "@/components/QuoteForm";
import contactMapImg from "@/assets/images/contact-map.png";
import pageHeaderFenceImg from "@/assets/images/page-header-fence-v2.png";

export default function Contact() {
  return (
    <div className="min-h-screen">
      <section className="relative text-white py-16 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={pageHeaderFenceImg} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-slate-900/75" />
        </div>
        <div className="container-width text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">Contact Us</h1>
          <p className="text-xl text-slate-300">Get in touch for quotes, support, or general inquiries.</p>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-slate-50">
        <div className="container-width">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Contact Info Column */}
            <div className="lg:col-span-1 space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-slate-900 mb-6">Get in Touch</h3>
                <p className="text-slate-600 mb-8">
                  Our team is available Monday through Friday to answer your questions and schedule deliveries.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-white p-3 rounded-lg shadow-sm border border-gray-100 text-primary">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Phone</h4>
                    <p className="text-sm text-slate-500 mb-1">Mon-Fri from 7am to 6pm</p>
                    <a href="tel:+15551234567" className="text-primary font-semibold hover:underline text-lg">(555) 123-4567</a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-white p-3 rounded-lg shadow-sm border border-gray-100 text-primary">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Email</h4>
                    <p className="text-sm text-slate-500 mb-1">Online support anytime</p>
                    <a href="mailto:Info@coastalfencerental.com" className="text-primary font-semibold hover:underline">Info@coastalfencerental.com</a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-white p-3 rounded-lg shadow-sm border border-gray-100 text-primary">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Main Office / Yard</h4>
                    <p className="text-slate-600">
                      123 Industrial Park Blvd<br />
                      Coastal City, CA 90210
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-white p-3 rounded-lg shadow-sm border border-gray-100 text-primary">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Hours of Operation</h4>
                    <div className="text-slate-600 text-sm space-y-1">
                      <p>Monday - Friday: 7:00 AM - 6:00 PM</p>
                      <p>Saturday: 8:00 AM - 12:00 PM</p>
                      <p>Sunday: Closed (Emergency Service Available)</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Form Column */}
            <div className="lg:col-span-2">
              <QuoteForm />
            </div>
          </div>
        </div>
      </section>
      
      {/* Map Section */}
      <section className="h-96 w-full bg-slate-200 relative">
        <img 
          src={contactMapImg} 
          alt="Service area map showing New Orleans, Baton Rouge, and surrounding areas" 
          className="w-full h-full object-cover"
        />
      </section>
    </div>
  );
}
