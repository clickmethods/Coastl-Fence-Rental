import { motion } from "framer-motion";
import { Link } from "wouter";
import { 
  ShieldCheck, 
  Construction, 
  CalendarCheck, 
  MapPin, 
  ArrowRight,
  Eye,
  Truck,
  FileText,
  CheckCircle,
  Wrench
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ServiceCard } from "@/components/ServiceCard";
import { QuoteForm } from "@/components/QuoteForm";
import { CompactQuoteForm } from "@/components/CompactQuoteForm";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import constructionFencingImg from "@/assets/images/construction-fencing.png";
import eventBarricadesImg from "@/assets/images/event-barricades.png";
import semiPermanentFenceImg from "@/assets/images/semi-permanent-fence.png";
import privacyScreeningImg from "@/assets/images/privacy-screening.png";
import serviceAreaMapImg from "@assets/Screenshot_2026-02-13_at_3.18.07_PM_1771021753531.png";
import heroFenceImg from "@/assets/images/hero-fence.png";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Image - Construction Site */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroFenceImg}
            alt="Temporary chain link fence panels at construction site" 
            className="w-full h-full object-cover object-top"
          />
          {/* Blue Overlay */}
          <div className="absolute inset-0 bg-slate-900/45 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/70 to-transparent" />
        </div>

        <div className="container-width relative z-10 text-white text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block px-4 py-1 border border-secondary text-secondary rounded-full font-bold text-sm mb-4 tracking-wider uppercase bg-black/30 backdrop-blur-sm">Temporary Fence Rental Services</div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-white drop-shadow-lg">
              Secure Your Site <br />
              <span className="text-secondary">With Confidence</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 max-w-2xl mx-auto mb-10 leading-relaxed">Fast delivery, competitive pricing on temporary fencing solutions for construction, events, and emergency services.</p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="bg-secondary text-white hover:bg-secondary/90 font-bold px-8 h-14 text-lg border-2 border-secondary">
                  Get a Free Quote
                </Button>
              </Link>
              <Link href="/services">
                <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10 hover:text-white font-bold px-8 h-14 text-lg">Our Services</Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
      {/* Compact Quote Form */}
      <section className="py-5 bg-slate-100 -mt-1">
        <div className="container-width max-w-4xl mx-auto">
          <CompactQuoteForm />
        </div>
      </section>
      {/* Value Props */}
      <section className="py-12 md:py-16 bg-slate-50">
        <div className="container-width">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                icon: <Truck className="w-10 h-10 text-secondary" />, 
                title: "Fast Delivery & Setup", 
                text: "We understand that time is money. Our team ensures rapid deployment to secure your site immediately."
              },
              { 
                icon: <ShieldCheck className="w-10 h-10 text-secondary" />, 
                title: "Durable & Secure", 
                text: "Our fencing materials are high-quality, weather-resistant, and built to withstand tough job site conditions."
              },
              { 
                icon: <CalendarCheck className="w-10 h-10 text-secondary" />, 
                title: "Flexible Rental Terms", 
                text: "Whether you need fencing for a weekend event or a multi-year project, we offer terms that fit your timeline."
              }
            ].map((prop, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
              >
                <div className="bg-primary/5 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                  {prop.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{prop.title}</h3>
                <p className="text-slate-600 leading-relaxed">{prop.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* Services Overview */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container-width">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-primary font-bold text-sm tracking-widest uppercase mb-2 block">Our Expertise</span>
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Complete Perimeter Solutions</h2>
            <p className="text-slate-600 text-lg">From residential renovations to large-scale infrastructure projects, we have the temporary fence inventory to cover it all.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <ServiceCard 
              title="Construction Fence Rental"
              description="Heavy-duty chain link panels and post-driven fences for active job sites."
              icon={<Construction className="w-6 h-6 text-primary" />}
              imageUrl={constructionFencingImg}
              href="/services"
            />
            <ServiceCard 
              title="Event Barricades"
              description="Crowd control barriers and attractive fencing for festivals and concerts."
              icon={<CalendarCheck className="w-6 h-6 text-primary" />}
              imageUrl={eventBarricadesImg}
              href="/services"
            />
            <ServiceCard 
              title="Semi-Permanent Fence"
              description="Post-driven chain link fencing for 18-36 month projects — cost-effective and reusable."
              icon={<ShieldCheck className="w-6 h-6 text-primary" />}
              imageUrl={semiPermanentFenceImg}
              href="/services"
            />
            <ServiceCard 
              title="Privacy Screen & Gates"
              description="Privacy screen and temporary gates are available for temporary fence rentals."
              icon={<Eye className="w-6 h-6 text-primary" />}
              imageUrl={privacyScreeningImg}
              href="/services"
            />
          </div>
          
          <div className="mt-12 text-center">
            <Link href="/services">
              <Button size="lg" className="bg-primary text-white hover:bg-primary/90">
                View All Services <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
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
                src={serviceAreaMapImg} 
                alt="Service Area Map - New Orleans, Metairie, Kenner, Slidell, Baton Rouge" 
                className="rounded-2xl shadow-xl w-full"
              />
            </div>
          </div>
        </div>
      </section>
      {/* Rental Process & FAQ Section */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container-width">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-primary font-bold text-sm tracking-widest uppercase mb-2 block">How It Works</span>
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Rental Process & FAQ</h2>
            <p className="text-slate-600 text-lg">We make securing your site simple. Here's how our rental process works from start to finish.</p>
          </div>

          {/* Process Steps */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-8 mb-16 relative">
            {/* Connecting Line */}
            <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-slate-200 z-0" />
            
            {[
              { 
                icon: <FileText className="w-8 h-8 text-primary" />, 
                title: "1. Request Quote", 
                text: "Fill out our online form or call us with your project details and timeline."
              },
              { 
                icon: <CheckCircle className="w-8 h-8 text-primary" />, 
                title: "2. Confirmation", 
                text: "Review and approve our competitive proposal. We schedule your delivery."
              },
              { 
                icon: <Truck className="w-8 h-8 text-primary" />, 
                title: "3. Delivery & Setup", 
                text: "Our professional crew arrives and installs the fencing to your specifications."
              },
              { 
                icon: <Wrench className="w-8 h-8 text-primary" />, 
                title: "4. Pickup", 
                text: "When you're done, just call us. We'll dismantle and remove everything."
              }
            ].map((step, i) => (
              <div key={i} className="relative z-10 bg-white p-6 rounded-xl border border-gray-100 shadow-sm text-center">
                <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4 border-4 border-white shadow-sm">
                  {step.icon}
                </div>
                <h3 className="font-bold text-lg mb-2">{step.title}</h3>
                <p className="text-sm text-slate-600">{step.text}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
            <div>
              <h3 className="text-3xl font-bold mb-6 text-slate-900">Frequently Asked Questions</h3>
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger className="text-lg font-semibold text-slate-800">Do you offer same-day delivery?</AccordionTrigger>
                  <AccordionContent className="text-slate-600 leading-relaxed">
                    Yes, we offer emergency and same-day delivery services depending on inventory availability and location. Additional rush fees may apply. Contact us immediately for urgent requests.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                  <AccordionTrigger className="text-lg font-semibold text-slate-800">Is there a minimum rental period?</AccordionTrigger>
                  <AccordionContent className="text-slate-600 leading-relaxed">
                    Our standard minimum rental period is one week. However, we are flexible for special events (weekend rentals). Monthly rates offer the best value for longer projects.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3">
                  <AccordionTrigger className="text-lg font-semibold text-slate-800">Do you provide installation?</AccordionTrigger>
                  <AccordionContent className="text-slate-600 leading-relaxed">
                    Absolutely. All of our quotes include professional delivery, setup, and removal. Our crews are experienced in installing fencing on various terrains including pavement, dirt, and grass.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-4">
                  <AccordionTrigger className="text-lg font-semibold text-slate-800">Are you insured?</AccordionTrigger>
                  <AccordionContent className="text-slate-600 leading-relaxed">
                    Yes, Coastal Fence Rentals is fully licensed, bonded, and insured. We can provide COI (Certificate of Insurance) upon request for commercial projects.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>

            <div className="bg-slate-900 text-white p-8 rounded-2xl">
              <h3 className="text-2xl font-bold mb-6 text-white">Rental Terms Overview</h3>
              <ul className="space-y-4">
                <li className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-secondary shrink-0" />
                  <span className="text-slate-300">Rental period starts on the day of delivery</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-secondary shrink-0" />
                  <span className="text-slate-300">Customer is responsible for site access clearance</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-secondary shrink-0" />
                  <span className="text-slate-300">Lost or damaged panels incur replacement fees</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-secondary shrink-0" />
                  <span className="text-slate-300">Extension of rental period is available with notice</span>
                </li>
              </ul>
              
              <div className="mt-8 pt-8 border-t border-white/10">
                <p className="text-sm text-slate-400 mb-4">Have specific questions about terms?</p>
                <Link href="/contact">
                  <Button className="w-full bg-secondary text-white hover:bg-white hover:text-primary font-bold">Contact Us Today!</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Quote Section */}
      <section className="py-12 md:py-16 bg-slate-900 relative overflow-hidden">
        {/* Abstract Background shapes */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-800/30 skew-x-12 transform origin-top-right" />
        <div className="absolute bottom-0 left-0 w-1/3 h-full bg-slate-800/20 -skew-x-12 transform origin-bottom-left" />

        <div className="container-width relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="text-white">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-[#ffffff]">Ready to secure your project?</h2>
              <p className="text-xl text-slate-300 mb-10 leading-relaxed">
                Get a free, no-obligation quote today. Our team will assess your needs and provide a customized solution that fits your budget and timeline.
              </p>
              
              <ul className="space-y-6">
                {[
                  "Competitive daily, weekly, and monthly rates",
                  "Includes delivery, setup, and removal",
                  "24/7 emergency response available",
                  "Licensed and insured tailored service"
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
