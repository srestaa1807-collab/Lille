import React, { useState } from 'react';
import { 
  MapPin, 
  Target, 
  Layout, 
  TrendingUp, 
  Palette, 
  Code, 
  MessageSquare, 
  Search, 
  Calendar, 
  Clock, 
  IndianRupee,
  ChevronRight,
  Menu,
  X,
  Image as ImageIcon
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const sections = [
  { id: 'context', title: 'Business Context & Goals', icon: Target },
  { id: 'sitemap', title: 'Full Site Map', icon: Layout },
  { id: 'conversion', title: 'High-Conversion Strategy', icon: TrendingUp },
  { id: 'design', title: 'Visual Design Direction', icon: Palette },
  { id: 'gallery', title: 'Proposed Gallery Showcase', icon: ImageIcon },
  { id: 'tech', title: 'Tech Stack', icon: Code },
  { id: 'prompts', title: 'Ready-to-Use Gemini Prompts', icon: MessageSquare },
  { id: 'seo', title: 'SEO & Local Discovery', icon: Search },
  { id: 'timeline', title: '6-Phase Build Timeline', icon: Calendar },
  { id: 'workflow', title: 'Monthly AI Content Workflow', icon: Clock },
  { id: 'budget', title: 'Budget Estimate', icon: IndianRupee },
];

export default function App() {
  const [activeSection, setActiveSection] = useState(sections[0].id);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-stone-800 font-sans flex flex-col md:flex-row selection:bg-[#B76E79] selection:text-white">
      
      {/* Mobile Header */}
      <div className="md:hidden sticky top-0 z-50 bg-[#FDFBF7]/90 backdrop-blur-md border-b border-stone-200 p-4 flex justify-between items-center">
        <div className="font-serif font-bold text-xl tracking-tight text-stone-900">Lille.</div>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 text-stone-600">
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden fixed inset-0 z-40 bg-[#FDFBF7] pt-20 px-6 overflow-y-auto pb-8"
          >
            <nav className="space-y-2">
              {sections.map((section) => {
                const Icon = section.icon;
                return (
                  <button
                    key={section.id}
                    onClick={() => scrollToSection(section.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-colors ${
                      activeSection === section.id 
                        ? 'bg-stone-100 text-stone-900 font-medium' 
                        : 'text-stone-500 hover:bg-stone-50 hover:text-stone-800'
                    }`}
                  >
                    <Icon size={18} className={activeSection === section.id ? 'text-[#B76E79]' : ''} />
                    <span className="text-sm">{section.title}</span>
                  </button>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-72 h-screen sticky top-0 border-r border-stone-200 bg-white/50 backdrop-blur-xl p-6 overflow-y-auto">
        <div className="mb-10">
          <h1 className="font-serif text-3xl font-bold text-stone-900 tracking-tight mb-2">Lille.</h1>
          <p className="text-xs font-medium tracking-widest uppercase text-stone-400 flex items-center gap-1">
            <MapPin size={12} /> 18A Park Street, Kolkata
          </p>
        </div>
        
        <nav className="flex-1 space-y-1.5">
          {sections.map((section) => {
            const Icon = section.icon;
            return (
              <button
                key={section.id}
                onClick={() => scrollToSection(section.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all duration-200 ${
                  activeSection === section.id 
                    ? 'bg-stone-100 text-stone-900 font-medium shadow-sm' 
                    : 'text-stone-500 hover:bg-stone-50 hover:text-stone-800'
                }`}
              >
                <Icon size={16} className={activeSection === section.id ? 'text-[#B76E79]' : 'opacity-70'} />
                <span className="text-sm">{section.title}</span>
              </button>
            );
          })}
        </nav>

        <div className="mt-8 pt-6 border-t border-stone-200">
          <p className="text-xs text-stone-400 leading-relaxed">
            Prepared for Google AI Studio + Gemini 2.5 Pro implementation.
          </p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-6 md:p-12 lg:p-20 scroll-smooth">
        <div className="max-w-3xl mx-auto space-y-24 pb-24">
          
          <header className="space-y-6">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#B76E79]/10 text-[#B76E79] text-xs font-semibold tracking-wide uppercase mb-6">
                Website Build Plan
              </div>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-stone-900 leading-[1.1] mb-6">
                A digital patisserie experience for <span className="italic text-[#B76E79]">Lille</span>.
              </h1>
              <p className="text-lg text-stone-500 leading-relaxed max-w-2xl">
                This comprehensive document outlines the strategy, design, and technical architecture for Lille Dessert Bar's new web presence, optimized for local discovery and high conversion.
              </p>
            </motion.div>
          </header>

          {/* 1. Business Context & Goals */}
          <section id="context" className="scroll-mt-24">
            <SectionHeader icon={Target} title="Business Context & Goals" />
            <div className="grid sm:grid-cols-2 gap-4 mt-8">
              <GoalCard title="Drive Footfall" desc="Increase walk-ins to the 18A Park Street location through local SEO and clear directions." />
              <GoalCard title="Reservations" desc="Streamline table bookings for high-tea and evening dessert experiences." />
              <GoalCard title="Seasonal Urgency" desc="Highlight limited-time festive menus and special chef creations." />
              <GoalCard title="Gifting Enquiries" desc="Capture corporate and personal gifting leads with automated forms." />
            </div>
          </section>

          {/* 2. Full Site Map */}
          <section id="sitemap" className="scroll-mt-24">
            <SectionHeader icon={Layout} title="Full Site Map" />
            <div className="mt-8 bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm">
              <div className="divide-y divide-stone-100">
                <SitemapItem path="/" name="Home" desc="Hero, featured items, visual gallery, quick visit info, primary CTA." />
                <SitemapItem path="/menu" name="Menu" desc="Categorized dessert menu, seasonal specials, dietary tags." />
                <SitemapItem path="/visit" name="Visit" desc="Location, hours, interactive map, parking information." />
                <SitemapItem path="/events" name="Events" desc="High-tea bookings, tasting events, private party enquiries." />
                <SitemapItem path="/about" name="About" desc="The Lille story, chef profile, ingredient philosophy, creation gallery." />
                <SitemapItem path="/journal" name="Journal" desc="SEO blog, recipes, behind-the-scenes content." />
              </div>
            </div>
          </section>

          {/* 3. High-Conversion Strategy */}
          <section id="conversion" className="scroll-mt-24">
            <SectionHeader icon={TrendingUp} title="High-Conversion Strategy" />
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
              <ul className="space-y-4">
                <ListItem text="WhatsApp float for instant reservations & queries" />
                <ListItem text="Seasonal countdown timer for limited-edition items" />
                <ListItem text="Google Maps embed for seamless navigation" />
                <ListItem text="Live Instagram feed to showcase visual appeal" />
                <ListItem text="Sticky 'Book a Table' header button" />
              </ul>
              <ul className="space-y-4">
                <ListItem text="Gifting inquiry form with automated replies" />
                <ListItem text="Social proof (customer reviews & press features)" />
                <ListItem text="Clear, above-the-fold opening hours" />
                <ListItem text="Mobile-first, thumb-friendly menu navigation" />
                <ListItem text="Fast-loading image optimization (WebP)" />
              </ul>
            </div>
          </section>

          {/* 4. Visual Design Direction */}
          <section id="design" className="scroll-mt-24">
            <SectionHeader icon={Palette} title="Visual Design Direction" />
            <div className="mt-8 space-y-8">
              <p className="text-stone-600 leading-relaxed">
                The aesthetic will reflect a warm, Parisian patisserie—elegant, inviting, and focused on the artistry of the desserts.
              </p>
              
              <div>
                <h4 className="text-sm font-semibold text-stone-900 uppercase tracking-wider mb-4">Color Palette</h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <ColorSwatch color="bg-[#FDFBF7]" name="Cream" hex="#FDFBF7" border />
                  <ColorSwatch color="bg-[#B76E79]" name="Rose Gold" hex="#B76E79" text="text-white" />
                  <ColorSwatch color="bg-[#333333]" name="Charcoal" hex="#333333" text="text-white" />
                  <ColorSwatch color="bg-[#9DC183]" name="Sage Green" hex="#9DC183" text="text-white" />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-8 pt-4">
                <div>
                  <h4 className="text-sm font-semibold text-stone-900 uppercase tracking-wider mb-3">Typography</h4>
                  <div className="p-5 bg-stone-50 rounded-xl border border-stone-200">
                    <div className="font-serif text-2xl text-stone-900 mb-2">Playfair Display</div>
                    <div className="text-xs text-stone-500 mb-4">Primary Headings & Accents</div>
                    <div className="font-sans text-lg text-stone-800 mb-1">Inter</div>
                    <div className="text-xs text-stone-500">Body Copy & UI Elements</div>
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-stone-900 uppercase tracking-wider mb-3">Photography</h4>
                  <div className="p-5 bg-stone-50 rounded-xl border border-stone-200 h-full">
                    <ul className="space-y-2 text-sm text-stone-600">
                      <li>• High-contrast, macro texture shots</li>
                      <li>• Warm, natural lighting</li>
                      <li>• Lifestyle shots of Park Street ambiance</li>
                      <li>• Consistent styling and props</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Proposed Gallery Showcase */}
          <section id="gallery" className="scroll-mt-24">
            <SectionHeader icon={ImageIcon} title="Proposed Gallery Showcase" />
            <div className="mt-8 space-y-6">
              <p className="text-stone-600 leading-relaxed">
                To fully capture the Parisian patisserie aesthetic, we recommend integrating a masonry-style image gallery into the <strong>Home</strong> or <strong>About</strong> pages. This will serve as a visual feast, showcasing the intricate details, textures, and artistry of Lille's creations.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div className="space-y-4">
                  <img src="https://picsum.photos/seed/macaron/600/800" alt="Macarons" className="w-full h-auto rounded-2xl object-cover shadow-sm hover:shadow-md transition-shadow" referrerPolicy="no-referrer" />
                  <img src="https://picsum.photos/seed/coffee/600/500" alt="Coffee and pastry" className="w-full h-auto rounded-2xl object-cover shadow-sm hover:shadow-md transition-shadow" referrerPolicy="no-referrer" />
                </div>
                <div className="space-y-4">
                  <img src="https://picsum.photos/seed/patisserie/600/500" alt="Patisserie interior" className="w-full h-auto rounded-2xl object-cover shadow-sm hover:shadow-md transition-shadow" referrerPolicy="no-referrer" />
                  <img src="https://picsum.photos/seed/cake/600/800" alt="Artisanal cake" className="w-full h-auto rounded-2xl object-cover shadow-sm hover:shadow-md transition-shadow" referrerPolicy="no-referrer" />
                </div>
                <div className="space-y-4 hidden md:block">
                  <img src="https://picsum.photos/seed/tart/600/800" alt="Fruit tart" className="w-full h-auto rounded-2xl object-cover shadow-sm hover:shadow-md transition-shadow" referrerPolicy="no-referrer" />
                  <img src="https://picsum.photos/seed/croissant/600/500" alt="Croissant" className="w-full h-auto rounded-2xl object-cover shadow-sm hover:shadow-md transition-shadow" referrerPolicy="no-referrer" />
                </div>
              </div>
            </div>
          </section>

          {/* 5. Tech Stack */}
          <section id="tech" className="scroll-mt-24">
            <SectionHeader icon={Code} title="Tech Stack" />
            <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <TechCard title="AI & Logic" desc="Google AI Studio, Gemini 2.5 Pro" />
              <TechCard title="Hosting" desc="Firebase Hosting (Fast, Secure)" />
              <TechCard title="CMS" desc="Google Sheets (Easy menu updates)" />
              <TechCard title="Comms" desc="WhatsApp Business API" />
              <TechCard title="Analytics" desc="Google Analytics 4 (GA4)" />
              <TechCard title="Frontend" desc="React, Tailwind CSS, Vite" />
            </div>
          </section>

          {/* 6. Ready-to-Use Gemini Prompts */}
          <section id="prompts" className="scroll-mt-24">
            <SectionHeader icon={MessageSquare} title="Ready-to-Use Gemini Prompts" />
            <div className="mt-8 space-y-4">
              <PromptCard 
                title="Homepage Copy" 
                prompt="Write a warm, inviting hero section for a Parisian-style dessert bar in Kolkata named Lille. Focus on artisanal quality and the vibrant Park Street location." 
              />
              <PromptCard 
                title="Menu Descriptions" 
                prompt="Describe this raspberry choux pastry in a way that highlights its crisp texture, creamy filling, and premium ingredients. Keep it under 40 words." 
              />
              <PromptCard 
                title="Visit Page" 
                prompt="Draft clear, friendly directions to 18A Park Street, Kolkata. Include tips for parking and the nearest metro station." 
              />
              <PromptCard 
                title="SEO Blog Post" 
                prompt="Write a 500-word blog post about the history of macarons, optimized for the keyword 'best macarons in Kolkata'. Adopt an elegant, knowledgeable tone." 
              />
              <PromptCard 
                title="Social Media" 
                prompt="Create 3 engaging Instagram captions for our new winter hot chocolate collection. Include relevant hashtags for Kolkata foodies." 
              />
            </div>
          </section>

          {/* 7. SEO & Local Discovery */}
          <section id="seo" className="scroll-mt-24">
            <SectionHeader icon={Search} title="SEO & Local Discovery" />
            <div className="mt-8 bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-6">
              <div>
                <h4 className="font-medium text-stone-900 mb-3">Target Keywords</h4>
                <div className="flex flex-wrap gap-2">
                  {['Best dessert in Kolkata', 'Park Street cafes', 'French patisserie Kolkata', 'Custom cakes Park Street'].map(kw => (
                    <span key={kw} className="px-3 py-1.5 bg-stone-100 text-stone-700 text-sm rounded-lg border border-stone-200">{kw}</span>
                  ))}
                </div>
              </div>
              <div className="grid sm:grid-cols-3 gap-6 pt-4 border-t border-stone-100">
                <div>
                  <h4 className="font-medium text-stone-900 mb-2 text-sm">Google Business</h4>
                  <p className="text-sm text-stone-500">Fully optimized profile with menu, high-res photos, and weekly updates.</p>
                </div>
                <div>
                  <h4 className="font-medium text-stone-900 mb-2 text-sm">Schema Markup</h4>
                  <p className="text-sm text-stone-500">LocalBusiness, Restaurant, and Menu JSON-LD schema for rich snippets.</p>
                </div>
                <div>
                  <h4 className="font-medium text-stone-900 mb-2 text-sm">Local Listings</h4>
                  <p className="text-sm text-stone-500">Consistent NAP across Zomato, Swiggy, and TripAdvisor.</p>
                </div>
              </div>
            </div>
          </section>

          {/* 8. 6-Phase Build Timeline */}
          <section id="timeline" className="scroll-mt-24">
            <SectionHeader icon={Calendar} title="6-Phase Build Timeline" />
            <div className="mt-8 relative border-l border-stone-200 ml-3 space-y-8">
              <TimelineItem week="1" title="Discovery & AI Prompting" desc="Content generation using Gemini 2.5 Pro, asset collection." />
              <TimelineItem week="2" title="UI/UX Design & Prototyping" desc="Wireframes and high-fidelity mockups approval." />
              <TimelineItem week="3" title="Frontend Development" desc="Building the responsive React/Tailwind application." />
              <TimelineItem week="4" title="CMS & Integrations" desc="Google Sheets CMS setup, WhatsApp Business API connection." />
              <TimelineItem week="5" title="SEO & Performance" desc="On-page SEO, GA4 setup, image optimization, speed testing." />
              <TimelineItem week="6" title="Launch & Handover" desc="Final QA, client training, and public launch." isLast />
            </div>
          </section>

          {/* 9. Monthly AI Content Workflow */}
          <section id="workflow" className="scroll-mt-24">
            <SectionHeader icon={Clock} title="Monthly AI Content Workflow" />
            <div className="mt-8 bg-[#333333] text-white p-8 rounded-2xl shadow-lg">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-white/10 rounded-lg">
                  <Clock size={20} className="text-[#B76E79]" />
                </div>
                <h3 className="font-serif text-xl">The 30-Minute Routine</h3>
              </div>
              <ul className="space-y-4 text-stone-300">
                <li className="flex items-start gap-3">
                  <ChevronRight size={18} className="text-[#B76E79] mt-0.5 shrink-0" />
                  <span>Use Gemini to generate <strong>4 blog posts</strong> based on seasonal trends and local events.</span>
                </li>
                <li className="flex items-start gap-3">
                  <ChevronRight size={18} className="text-[#B76E79] mt-0.5 shrink-0" />
                  <span>Generate <strong>12 Instagram captions</strong> from new menu photos.</span>
                </li>
                <li className="flex items-start gap-3">
                  <ChevronRight size={18} className="text-[#B76E79] mt-0.5 shrink-0" />
                  <span>Draft an engaging <strong>email newsletter</strong> for subscribers.</span>
                </li>
                <li className="flex items-start gap-3">
                  <ChevronRight size={18} className="text-[#B76E79] mt-0.5 shrink-0" />
                  <span>Update <strong>Google Business Profile</strong> with new offers and announcements.</span>
                </li>
              </ul>
            </div>
          </section>

          {/* 10. Budget Estimate */}
          <section id="budget" className="scroll-mt-24">
            <SectionHeader icon={IndianRupee} title="Budget Estimate" />
            <div className="mt-8 grid sm:grid-cols-2 gap-6">
              <div className="p-6 bg-white rounded-2xl border border-stone-200 shadow-sm">
                <div className="text-sm font-semibold text-stone-500 uppercase tracking-wider mb-2">One-Time Setup</div>
                <div className="font-serif text-3xl text-stone-900 mb-4">₹9,600 <span className="text-lg text-stone-400 font-sans font-normal">– ₹17,000</span></div>
                <ul className="space-y-2 text-sm text-stone-600">
                  <li>• UI/UX Design</li>
                  <li>• Frontend Development</li>
                  <li>• CMS & WhatsApp Setup</li>
                  <li>• Basic SEO Implementation</li>
                </ul>
              </div>
              <div className="p-6 bg-white rounded-2xl border border-stone-200 shadow-sm">
                <div className="text-sm font-semibold text-stone-500 uppercase tracking-wider mb-2">Ongoing Monthly</div>
                <div className="font-serif text-3xl text-stone-900 mb-4">₹800 <span className="text-lg text-stone-400 font-sans font-normal">– ₹1,500</span></div>
                <ul className="space-y-2 text-sm text-stone-600">
                  <li>• Firebase Hosting</li>
                  <li>• Custom Domain Renewal</li>
                  <li>• WhatsApp API Usage</li>
                  <li>• Routine Maintenance</li>
                </ul>
              </div>
            </div>
          </section>

        </div>
      </main>
    </div>
  );
}

// Helper Components

function SectionHeader({ icon: Icon, title }: { icon: any, title: string }) {
  return (
    <div className="flex items-center gap-4 border-b border-stone-200 pb-4">
      <div className="p-2.5 bg-white rounded-xl shadow-sm border border-stone-100">
        <Icon size={24} className="text-[#B76E79]" />
      </div>
      <h2 className="font-serif text-2xl md:text-3xl font-semibold text-stone-900">{title}</h2>
    </div>
  );
}

function GoalCard({ title, desc }: { title: string, desc: string }) {
  return (
    <div className="p-5 bg-white rounded-xl border border-stone-200 shadow-sm hover:shadow-md transition-shadow">
      <h3 className="font-semibold text-stone-900 mb-2">{title}</h3>
      <p className="text-sm text-stone-500 leading-relaxed">{desc}</p>
    </div>
  );
}

function SitemapItem({ path, name, desc }: { path: string, name: string, desc: string }) {
  return (
    <div className="p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 hover:bg-stone-50 transition-colors">
      <div className="w-24 shrink-0">
        <span className="font-mono text-xs font-medium text-[#B76E79] bg-[#B76E79]/10 px-2 py-1 rounded">{path}</span>
      </div>
      <div>
        <h4 className="font-medium text-stone-900">{name}</h4>
        <p className="text-sm text-stone-500">{desc}</p>
      </div>
    </div>
  );
}

function ListItem({ text }: { text: string }) {
  return (
    <li className="flex items-start gap-3">
      <div className="mt-1 w-1.5 h-1.5 rounded-full bg-[#B76E79] shrink-0" />
      <span className="text-stone-700">{text}</span>
    </li>
  );
}

function ColorSwatch({ color, name, hex, border = false, text = "text-stone-900" }: { color: string, name: string, hex: string, border?: boolean, text?: string }) {
  return (
    <div className="group">
      <div className={`h-24 rounded-xl mb-2 ${color} ${border ? 'border border-stone-200' : ''} shadow-inner flex items-end p-3`}>
        <span className={`text-xs font-mono opacity-0 group-hover:opacity-100 transition-opacity ${text}`}>{hex}</span>
      </div>
      <div className="text-sm font-medium text-stone-800">{name}</div>
    </div>
  );
}

function TechCard({ title, desc }: { title: string, desc: string }) {
  return (
    <div className="p-4 bg-white rounded-xl border border-stone-200 shadow-sm">
      <h4 className="font-medium text-stone-900 mb-1">{title}</h4>
      <p className="text-sm text-stone-500">{desc}</p>
    </div>
  );
}

function PromptCard({ title, prompt }: { title: string, prompt: string }) {
  return (
    <div className="p-5 bg-stone-50 rounded-xl border border-stone-200">
      <h4 className="text-sm font-semibold text-stone-900 uppercase tracking-wider mb-3">{title}</h4>
      <div className="font-mono text-sm text-stone-600 bg-white p-4 rounded-lg border border-stone-100 shadow-sm">
        "{prompt}"
      </div>
    </div>
  );
}

function TimelineItem({ week, title, desc, isLast = false }: { week: string, title: string, desc: string, isLast?: boolean }) {
  return (
    <div className="relative pl-8">
      <div className="absolute left-[-5px] top-1 w-2.5 h-2.5 rounded-full bg-[#B76E79] ring-4 ring-[#FDFBF7]" />
      <div className="text-xs font-bold text-[#B76E79] uppercase tracking-wider mb-1">Week {week}</div>
      <h4 className="font-medium text-stone-900 mb-1">{title}</h4>
      <p className="text-sm text-stone-500">{desc}</p>
    </div>
  );
}

