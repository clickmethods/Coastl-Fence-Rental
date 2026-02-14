import { motion } from "framer-motion";
import { Link } from "wouter";
import { CheckCircle2, Trophy, Users, Map, MapPin, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { QuoteForm } from "@/components/QuoteForm";
import residentialFenceImg from "@/assets/images/residential-fence.png";
import pageHeaderFenceImg from "@/assets/images/page-header-fence-v2.png";

export default function About() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="relative text-white py-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={pageHeaderFenceImg} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-primary/80" />
        </div>
        <div className="container-width relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white">About Us</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Building trust through reliability. The coast's premier partner for site security and temporary fencing.
          </p>
        </div>
      </section>
      {/* Story Section */}
      <section className="py-12 md:py-16">
        <div className="container-width">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <span className="text-secondary font-bold tracking-widest uppercase mb-2 block">Our Story</span>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Protecting What Matters</h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  Coastal Fence Rentals started with a single truck and 500 feet of fencing. Today, we manage miles of temporary barriers across major construction projects, festivals, and emergency zones throughout the region.
                </p>
                <p>
                  We were founded on a simple principle: show up on time, do the job right, and keep our customers' sites secure. In an industry where delays cost money, we pride ourselves on our operational efficiency and responsiveness.
                </p>
                <p>
                  Our team consists of industry veterans who understand the nuances of site logistics, local regulations, and safety compliance. When you hire us, you're not just renting a fence; you're hiring a partner in site management.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-secondary/10 rounded-2xl transform rotate-3" />
              <img 
                src={residentialFenceImg} 
                alt="Temporary fence around residential construction site" 
                className="relative rounded-xl shadow-xl w-full"
              />
            </div>
          </div>
        </div>
      </section>
      {/* Our Mission */}
      <section className="bg-slate-900 text-white py-16">
        <div className="container-width">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-3xl font-bold mb-6 text-[#ffffff]">Our Mission</h3>
            <p className="text-xl text-slate-300 italic font-serif">
              "To provide peace of mind through secure, reliable, and professional perimeter solutions, ensuring the safety of people and property in our community."
            </p>
          </div>
        </div>
      </section>
      {/* Service Areas */}
      <section id="areas" className="py-12 md:py-16 bg-slate-50">
        <div className="container-width">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Service Areas</h2>
            <p className="text-slate-600">We proudly serve the entire coastal region and inland metro areas.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              "New Orleans, LA",
              "Metairie, LA",
              "Kenner, LA",
              "Gretna, LA",
              "Harahan, LA",
              "River Ridge, LA",
              "Slidell, LA",
              "Chalmette, LA",
              "Bay St. Louis, MS",
              "Baton Rouge, LA",
              "Denham Springs, LA",
              "Prairieville, LA",
              "Gonzales, LA"
            ].map((area, i) => (
              <div key={i} className="bg-white p-4 rounded-lg shadow-sm flex items-center gap-3 border border-gray-100">
                <MapPin className="w-5 h-5 text-primary" />
                <span className="font-semibold text-slate-700">{area}</span>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="/contact">
              <Button size="lg" className="bg-primary text-white hover:bg-primary/90">
                Check Availability in Your Area
              </Button>
            </Link>
          </div>
        </div>
      </section>
      {/* Quote Section */}
      <section className="py-12 md:py-16 bg-slate-900 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-800/30 skew-x-12 transform origin-top-right" />
        <div className="absolute bottom-0 left-0 w-1/3 h-full bg-slate-800/20 -skew-x-12 transform origin-bottom-left" />

        <div className="container-width relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="text-white">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-[#ffffff]">Contact Us Today!</h2>
              <p className="text-xl text-slate-300 mb-10 leading-relaxed">
                Get a free, no-obligation quote today. Our team will assess your needs and provide a customized solution.
              </p>
              
              <ul className="space-y-6">
                {[
                  "18+ years of industry experience",
                  "Licensed and fully insured",
                  "Fast delivery and professional setup",
                  "Competitive rates for any project size"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-4">
                    <div className="bg-secondary/20 p-2 rounded-full">
                      <ShieldCheck className="w-5 h-5 text-secondary" />
                    </div>
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:pl-10">
              <QuoteForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
