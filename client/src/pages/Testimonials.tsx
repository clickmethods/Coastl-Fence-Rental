import { Star, Quote, ShieldCheck } from "lucide-react";
import { QuoteForm } from "@/components/QuoteForm";
import pageHeaderFenceImg from "@/assets/images/page-header-fence-v2.png";

const REVIEWS = [
  {
    name: "Michael Ross",
    role: "Project Manager, Urban Builders",
    text: "Coastal Fence Rentals has been our go-to for three years running. Their drivers are prompt, the fences are in great condition, and their billing is transparent. Highly recommended for any commercial GC.",
    rating: 5
  },
  {
    name: "Sarah Jenkins",
    role: "Event Coordinator, Coastal Music Fest",
    text: "We needed 2 miles of fencing set up overnight for our festival. The team pulled it off flawlessly. The crowd control barriers looked professional and kept our attendees safe.",
    rating: 5
  },
  {
    name: "David Chen",
    role: "Homeowner",
    text: "I needed temporary fencing during my pool installation. They were the only company that treated my small residential job with the same priority as a big construction site. Fair price and nice people.",
    rating: 5
  },
  {
    name: "Roberts Demolition",
    role: "Commercial Client",
    text: "Safety is our #1 priority. Coastal understands that. Their fencing is sturdy and their crews wear proper PPE and follow site protocols. A professional operation through and through.",
    rating: 4
  }
];

export default function Testimonials() {
  return (
    <div className="min-h-screen">
      <section className="relative py-20 text-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={pageHeaderFenceImg} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-primary/80" />
        </div>
        <div className="container-width relative z-10">
          <h1 className="text-4xl font-bold mb-4 text-white">Client Testimonials</h1>
          <p className="text-xl text-blue-100">Don't just take our word for it. Here's what our partners say.</p>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-slate-50">
        <div className="container-width">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {REVIEWS.map((review, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col h-full">
                <div className="flex text-secondary mb-4">
                  {[...Array(5)].map((_, idx) => (
                    <Star 
                      key={idx} 
                      className={`w-5 h-5 ${idx < review.rating ? "fill-current" : "text-gray-300"}`} 
                    />
                  ))}
                </div>
                <div className="mb-6 relative">
                  <Quote className="absolute -top-2 -left-2 w-8 h-8 text-primary/10 transform -scale-x-100" />
                  <p className="text-slate-600 text-lg italic relative z-10 pl-6">
                    "{review.text}"
                  </p>
                </div>
                <div className="mt-auto border-t border-gray-100 pt-4">
                  <p className="font-bold text-slate-900">{review.name}</p>
                  <p className="text-sm text-slate-500">{review.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="container-width text-center">
          <p className="text-slate-400 font-bold uppercase tracking-widest text-sm mb-8">Trusted by Local Industry Leaders</p>
          <div className="flex flex-wrap justify-center gap-12 opacity-50 grayscale">
            <div className="h-12 w-32 bg-slate-200 rounded flex items-center justify-center font-bold text-slate-400">BUILD CORP</div>
            <div className="h-12 w-32 bg-slate-200 rounded flex items-center justify-center font-bold text-slate-400">CITY EVENTS</div>
            <div className="h-12 w-32 bg-slate-200 rounded flex items-center justify-center font-bold text-slate-400">DEMO PROS</div>
            <div className="h-12 w-32 bg-slate-200 rounded flex items-center justify-center font-bold text-slate-400">WEST CONST.</div>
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
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Join our satisfied clients</h2>
              <p className="text-xl text-slate-300 mb-10 leading-relaxed">
                Experience the Coastal Fence difference. Get a free quote and see why construction professionals and event planners trust us.
              </p>
              
              <ul className="space-y-6">
                {[
                  "5,000+ successful projects completed",
                  "Same-day emergency service available",
                  "Trusted by top contractors and venues",
                  "Satisfaction guaranteed"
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
