import { Link } from "wouter";
import { ArrowRight, Check, ShieldCheck, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { QuoteForm } from "@/components/QuoteForm";
import emergencyFencingImg from "@/assets/images/emergency-fencing.png";
import constructionSiteFencingImg from "@/assets/images/construction-site-fencing.png";
import servicesAreaMapImg from "@assets/Screenshot_2026-02-13_at_3.18.07_PM_1771021837819.png";
import fenceAddonsImg from "@assets/Coastal_Fence_Rental_Screen_Adv_1770752776019.png";
import semiPermanentFenceImg from "@/assets/images/semi-permanent-fence.png";
import pageHeaderFenceImg from "@/assets/images/page-header-fence-v2.png";

interface ServiceDetailProps {
  title: string;
  description: string;
  features: string[];
  image: string;
  reversed?: boolean;
}

function ServiceDetail({ title, description, features, image, reversed = false }: ServiceDetailProps) {
  return (
    <div className={`flex flex-col ${reversed ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-8 lg:gap-12 items-center py-10 md:py-12 border-b border-gray-100 last:border-0`}>
      <div className="flex-1 space-y-6">
        <h3 className="text-3xl font-bold text-slate-900">{title}</h3>
        <p className="text-lg text-slate-600 leading-relaxed">{description}</p>
        <ul className="space-y-3">
          {features.map((feature, i) => (
            <li key={i} className="flex items-start gap-3">
              <div className="mt-1 bg-green-100 p-1 rounded-full">
                <Check className="w-4 h-4 text-green-600" />
              </div>
              <span className="text-slate-700 font-medium">{feature}</span>
            </li>
          ))}
        </ul>
        <div className="pt-4">
          <Link href="/contact">
            <Button className="bg-primary text-white hover:bg-primary/90">
              Get a Quote for {title}
            </Button>
          </Link>
        </div>
      </div>
      <div className="flex-1 w-full">
        <img 
          src={image} 
          alt={title} 
          className="rounded-2xl shadow-xl w-full h-[400px] object-cover"
        />
      </div>
    </div>
  );
}

export default function Services() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="relative text-white py-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={pageHeaderFenceImg} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-slate-900/75" />
        </div>
        <div className="container-width text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white">Our Services</h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Comprehensive temporary fencing solutions tailored to your specific project needs.
          </p>
        </div>
      </section>

      {/* Services List */}
      <section className="py-12">
        <div className="container-width">
          <ServiceDetail
            title="Construction Site Fencing"
            description="Secure your job site against theft, vandalism, and liability. Our heavy-duty construction panels are industry standard for active work zones, providing a reliable perimeter that keeps the public out and your equipment safe."
            features={[
              "6ft and 8ft height options available",
              "Post-driven installation for long-term projects",
              "Panel stands with sandbags for versatile placement",
              "Vehicle access gates (swing and rolling)"
            ]}
            image={constructionSiteFencingImg}
          />

          <ServiceDetail
            reversed
            title="Event & Festival Fencing"
            description="Manage crowds and designate areas effectively with our clean, presentable event fencing. Perfect for concerts, festivals, parades, and outdoor gatherings where aesthetics and safety go hand in hand."
            features={[
              "Crowd control barricades (bike rack style)",
              "Privacy screened panels for VIP areas",
              "Rapid deployment and removal",
              "ADA compliant gate options"
            ]}
            image="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1000&auto=format&fit=crop"
          />

          <ServiceDetail
            title="Emergency & Disaster Response"
            description="When disaster strikes, immediate security is critical. We provide 24/7 emergency fencing services to secure damaged properties, fire scenes, and hazard zones quickly."
            features={[
              "24/7 Rapid response availability",
              "Immediate site containment",
              "Insurance claim coordination assistance",
              "Short-term emergency rentals"
            ]}
            image={emergencyFencingImg}
          />

          <ServiceDetail
            reversed
            title="Semi-Permanent Fence"
            description="For projects lasting 18-36 months with no perimeter shape changes, a semi-permanent post-driven fence is the ideal solution. Posts are driven approximately two feet into the ground, spaced about ten feet apart, with chain link mesh attached to create a strong, breach-resistant perimeter — no concrete required. When your project is complete, the fencing is simply uninstalled and can be reused at future job sites."
            features={[
              "Ideal for 18-36 month projects — the middle ground between temporary and permanent",
              "Post-driven installation with no concrete needed",
              "Strong, breach-resistant chain link perimeter",
              "Cost-effective and reusable at future job sites",
              "Posts spaced ~10ft apart, driven ~2ft into the ground"
            ]}
            image={semiPermanentFenceImg}
          />

          <ServiceDetail
            title="Fence Add-Ons"
            description="We offer a range of temporary fence add-on options to best fit your project's budget and requirements. Enhance privacy, security, and stability with our versatile accessories."
            features={[
              "Windscreen (Scrim) - Hide tools and equipment from theft, reduce wind impact, and create a streamlined appearance",
              "Sandbags - Anchor fence panels for extra stability in high-wind areas with durable woven nylon fabric",
              "Fence Weights - High-visibility, low-profile solution for added stability without tripping hazards"
            ]}
            image={fenceAddonsImg}
          />
        </div>
      </section>

      {/* Service Areas Section */}
      <section className="py-12 md:py-16 bg-slate-50">
        <div className="container-width">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <span className="text-primary font-bold text-sm tracking-widest uppercase mb-2 block">Coverage</span>
              <h2 className="text-4xl font-bold text-slate-900 mb-6">Service Areas</h2>
              <p className="text-lg text-slate-600 mb-8">We proudly serve:</p>
              
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {[
                  "New Orleans, LA",
                  "Metairie, LA",
                  "Kenner, LA",
                  "Slidell, LA",
                  "Baton Rouge, LA",
                  "Hammond, LA",
                  "Bay St. Louis, MS",
                  "Gulfport, MS",
                  "Biloxi, MS",
                  "Hattiesburg, MS",
                  "And surrounding communities!"
                ].map((area, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-secondary shrink-0" />
                    <span className="text-slate-700 font-medium">{area}</span>
                  </li>
                ))}
              </ul>

              <Link href="/contact">
                <Button size="lg" className="bg-primary text-white hover:bg-primary/90">
                  Check Availability in Your Area
                </Button>
              </Link>
            </div>

            <div>
              <img 
                src={servicesAreaMapImg} 
                alt="Service Area Map - New Orleans, Baton Rouge, and surrounding areas" 
                className="rounded-2xl shadow-xl w-full"
              />
            </div>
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
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Not sure what you need?</h2>
              <p className="text-xl text-slate-300 mb-10 leading-relaxed">
                Our experts can assess your site and recommend the perfect fencing solution for your specific requirements.
              </p>
              
              <ul className="space-y-6">
                {[
                  "Free site assessment available",
                  "Custom solutions for any project",
                  "Competitive daily, weekly, and monthly rates",
                  "Professional installation included"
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
