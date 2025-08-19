import React, { useEffect, useState } from "react";
import { ChevronDown, ArrowRight, Mail, Phone, MapPin, ExternalLink, Star, Zap, Shield, Globe, Code, Palette, TrendingUp, Users, Check, Menu, X, Award, Clock, Target } from "lucide-react";

// Premium agency portfolio with professional design and enhanced UX

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Process", href: "#process" },
  { label: "Pricing", href: "#pricing" },
  { label: "Team", href: "#team" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

function useScrollSpy(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const handler = () => {
      const positions = ids.map((id) => {
        const el = document.getElementById(id);
        if (!el) return { id, top: Infinity };
        const rect = el.getBoundingClientRect();
        return { id, top: Math.abs(rect.top) };
      });
      positions.sort((a, b) => a.top - b.top);
      setActive(positions[0]?.id || ids[0]);
    };
    document.addEventListener("scroll", handler);
    handler();
    return () => document.removeEventListener("scroll", handler);
  }, [ids]);
  return active;
}

const Badge = ({ children, className = "" }) => (
  <span className={`inline-flex items-center rounded-2xl border px-4 py-2 text-xs font-semibold tracking-wide bg-slate-900/80 border-slate-700/50 backdrop-blur-sm text-slate-300 ${className}`}>
    {children}
  </span>
);

const SectionTitle = ({ eyebrow, title, subtitle, center = true }) => (
  <div className={center ? "mx-auto max-w-4xl text-center" : "max-w-4xl"}>
    {eyebrow && (
      <div className="relative inline-block mb-6">
        <span className="text-sm uppercase tracking-[0.25em] text-blue-400 font-bold">{eyebrow}</span>
        <div className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-blue-400/60 to-indigo-500/60 rounded-full"></div>
      </div>
    )}
    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight mb-6">
      {title}
    </h2>
    {subtitle && <p className="text-lg md:text-xl text-slate-400 leading-relaxed max-w-3xl mx-auto">{subtitle}</p>}
  </div>
);

const ServiceCard = ({ icon: Icon, title, desc, features, delay = 0 }) => (
  <div 
    className="group relative rounded-2xl bg-slate-900/50 border border-slate-800/50 p-8 shadow-xl backdrop-blur-sm hover:bg-slate-900/70 hover:border-slate-700/50 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/10 transform hover:-translate-y-1"
    style={{ animationDelay: `${delay}ms` }}
  >
    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-600/5 to-indigo-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    <div className="relative">
      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 p-4 mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-blue-500/25">
        <Icon className="w-full h-full text-white" />
      </div>
      <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-blue-300 transition-colors">{title}</h3>
      <p className="text-slate-400 mb-6 leading-relaxed">{desc}</p>
      <ul className="space-y-3">
        {features?.map((feature, i) => (
          <li key={i} className="flex items-start gap-3 text-sm text-slate-400">
            <Check className="w-4 h-4 text-blue-400 mt-1 flex-shrink-0" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

const PortfolioCard = ({ img, title, tags = [], metrics }) => (
  <div className="group relative rounded-2xl overflow-hidden border border-slate-800/50 bg-slate-900/30 shadow-xl hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500 hover:border-slate-700/50 transform hover:-translate-y-1">
    <div className="aspect-[16/10] w-full relative overflow-hidden">
      <img
        src={img}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300" />
      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:scale-110">
        <div className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center">
          <ExternalLink className="w-5 h-5 text-white" />
        </div>
      </div>
    </div>
    <div className="p-6">
      <h4 className="font-bold text-xl mb-3 text-white group-hover:text-blue-300 transition-colors">{title}</h4>
      {metrics && (
        <div className="mb-4 text-sm">
          <span className="text-emerald-400 font-semibold bg-emerald-400/10 px-3 py-1 rounded-full">{metrics}</span>
        </div>
      )}
      <div className="flex flex-wrap gap-2">
        {tags.map((tag, i) => (
          <Badge key={i} className="text-xs">
            {tag}
          </Badge>
        ))}
      </div>
    </div>
  </div>
);

const ProcessStep = ({ number, title, desc, icon: Icon }) => (
  <div className="relative group">
    <div className="flex items-start gap-6">
      <div className="relative flex-shrink-0">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center font-bold text-xl text-white group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-blue-500/25">
          {number}
        </div>
      </div>
      <div className="flex-1 pt-2">
        <div className="flex items-center gap-3 mb-3">
          <Icon className="w-6 h-6 text-blue-400" />
          <h4 className="font-bold text-xl text-white">{title}</h4>
        </div>
        <p className="text-slate-400 leading-relaxed">{desc}</p>
      </div>
    </div>
  </div>
);

const PricingCard = ({ name, price, period, features = [], highlighted, popular }) => (
  <div className={`relative rounded-2xl p-8 border shadow-2xl backdrop-blur-sm transition-all duration-500 transform hover:-translate-y-1 ${
    highlighted 
      ? "bg-white text-slate-900 border-slate-300/20 scale-105 shadow-blue-500/20" 
      : "bg-slate-900/50 border-slate-800/50 hover:bg-slate-900/70 hover:border-slate-700/50 hover:shadow-blue-500/10"
  }`}>
    {popular && (
      <div className="absolute -top-4 left-1/2 -translate-x-1/2">
        <Badge className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white border-0 font-bold text-xs">
          MOST POPULAR
        </Badge>
      </div>
    )}
    <div className="text-center mb-8">
      <h3 className={`text-2xl font-bold mb-3 ${highlighted ? "text-slate-900" : "text-white"}`}>{name}</h3>
      <div className="flex items-baseline justify-center gap-1">
        <span className={`text-4xl font-bold ${highlighted ? "text-slate-900" : "text-white"}`}>{price}</span>
        {period && <span className={`text-lg ${highlighted ? "text-slate-600" : "text-slate-400"}`}>/{period}</span>}
      </div>
    </div>
    <ul className="space-y-4 mb-8">
      {features.map((feature, i) => (
        <li key={i} className="flex items-start gap-3">
          <Check className={`w-5 h-5 mt-0.5 flex-shrink-0 ${highlighted ? "text-emerald-600" : "text-blue-400"}`} />
          <span className={`text-sm ${highlighted ? "text-slate-700" : "text-slate-400"}`}>{feature}</span>
        </li>
      ))}
    </ul>
    <button className={`w-full rounded-xl px-6 py-4 font-bold transition-all duration-300 ${
      highlighted 
        ? "bg-slate-900 text-white hover:bg-slate-800 hover:shadow-lg" 
        : "bg-gradient-to-r from-blue-500 to-indigo-600 text-white hover:shadow-lg hover:shadow-blue-500/25"
    }`}>
      {highlighted ? "Start Now" : "Get Started"}
    </button>
  </div>
);

const TeamCard = ({ name, role, img, social = {} }) => (
  <div className="group relative rounded-2xl overflow-hidden border border-slate-800/50 bg-slate-900/30 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1">
    <div className="aspect-square w-full relative overflow-hidden">
      <img 
        src={img} 
        alt={name} 
        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-transparent to-transparent opacity-80" />
    </div>
    <div className="p-6">
      <h4 className="font-bold text-lg mb-1 text-white">{name}</h4>
      <p className="text-blue-400 font-medium text-sm">{role}</p>
    </div>
  </div>
);

const TestimonialCard = ({ quote, name, role, rating = 5 }) => (
  <div className="relative rounded-2xl p-8 bg-slate-900/50 border border-slate-800/50 shadow-xl backdrop-blur-sm hover:bg-slate-900/70 hover:border-slate-700/50 transition-all duration-500">
    <div className="flex gap-1 mb-4">
      {[...Array(rating)].map((_, i) => (
        <Star key={i} className="w-5 h-5 text-amber-400 fill-current" />
      ))}
    </div>
    <blockquote className="text-lg italic text-slate-300 mb-6 leading-relaxed">"{quote}"</blockquote>
    <div className="flex items-center gap-4">
      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center font-bold text-white shadow-lg">
        {name.charAt(0)}
      </div>
      <div>
        <p className="font-semibold text-white">{name}</p>
        <p className="text-sm text-slate-400">{role}</p>
      </div>
    </div>
  </div>
);

const TechBadge = ({ label, popular }) => (
  <div className={`relative px-4 py-2 rounded-xl border text-sm font-medium transition-all duration-300 hover:scale-105 ${
    popular 
      ? "bg-gradient-to-r from-blue-500/20 to-indigo-500/20 border-blue-400/50 text-blue-300" 
      : "bg-slate-900/50 border-slate-800/50 text-slate-400 hover:bg-slate-900/70 hover:border-slate-700/50 hover:text-slate-300"
  }`}>
    <span className="relative">{label}</span>
  </div>
);

const scrollToHash = (e, href) => {
  e.preventDefault();
  const id = href.replace('#', '');
  const el = document.getElementById(id);
  if (el) {
    window.scrollTo({ top: el.offsetTop - 80, behavior: 'smooth' });
    window.history.pushState(null, '', href);
  }
};

const AnimatedCounter = ({ end, duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    if (!hasStarted) return;
    
    const startTime = Date.now();
    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const current = Math.floor(progress * end);
      setCount(current);
      
      if (progress === 1) clearInterval(timer);
    }, 16);

    return () => clearInterval(timer);
  }, [end, duration, hasStarted]);

  return (
    <div 
      className="observer-target"
      ref={(el) => {
        if (el && !hasStarted) {
          const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
              setHasStarted(true);
              observer.disconnect();
            }
          });
          observer.observe(el);
        }
      }}
    >
      {count}
    </div>
  );
};

export default function AgencyPortfolio() {
  const activeId = useScrollSpy([
    "home", "services", "portfolio", "process", "pricing", "team", "testimonials", "contact"
  ]);

  const [mobileOpen, setMobileOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '', email: '', platform: 'Shopify', budget: '$5,000 – $10,000', message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent('Project Inquiry from ' + formData.name);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nPlatform: ${formData.platform}\nBudget: ${formData.budget}\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:hello@astratech.studio?subject=${subject}&body=${body}`;
  };

  return (
    <div className="min-h-screen text-white bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 relative overflow-x-hidden">
      {/* Premium background effects */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-indigo-500/8 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-purple-500/6 rounded-full blur-3xl" />
        
        {/* Grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.03)_1px,transparent_1px)] bg-[size:64px_64px]" />
      </div>

      {/* Premium Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur-2xl border-b border-slate-800/50">
        <div className="absolute inset-0 bg-slate-950/80" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <a href="#home" onClick={(e) => scrollToHash(e, "#home")} className="flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center font-bold text-xl group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-blue-500/25">
              A
            </div>
            <span className="font-bold tracking-tight text-xl text-white hidden sm:block">
              AstraTech Studio
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => scrollToHash(e, item.href)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                  activeId === item.href.replace('#','')
                    ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg"
                    : "text-slate-400 hover:bg-slate-800/50 hover:text-white"
                }`}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => scrollToHash(e, "#contact")}
              className="ml-4 px-6 py-3 rounded-xl font-semibold bg-gradient-to-r from-blue-500 to-indigo-600 text-white hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300"
            >
              Get Quote
            </a>
          </nav>

          <button
            className="lg:hidden p-3 rounded-xl bg-slate-800/50 hover:bg-slate-700/50 transition-colors backdrop-blur-sm"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
        
        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-slate-950/95 backdrop-blur-2xl border-b border-slate-800/50">
            <div className="px-4 sm:px-6 py-4 space-y-2">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => { scrollToHash(e, item.href); setMobileOpen(false); }}
                  className={`block px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                    activeId === item.href.replace('#','')
                      ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white"
                      : "text-slate-400 hover:bg-slate-800/50 hover:text-white"
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Premium Hero */}
      <section id="home" className="relative min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-6">
              <Badge className="bg-blue-500/10 border-blue-400/50 text-blue-300">
                🚀 Premium Digital Solutions • Enterprise Ready
              </Badge>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight tracking-tight">
                <span className="text-white">
                  Professional
                </span>
                <br />
                <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                  digital experiences
                </span>
                <br />
                <span className="text-slate-300">that drive results.</span>
              </h1>
              
              <p className="text-lg sm:text-xl text-slate-400 leading-relaxed max-w-xl">
                We craft premium web solutions, e‑commerce platforms, and growth strategies for ambitious brands seeking excellence.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#contact" 
                onClick={(e) => scrollToHash(e, '#contact')} 
                className="group px-8 py-4 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold text-lg hover:shadow-xl hover:shadow-blue-500/25 transition-all duration-300 flex items-center justify-center gap-2"
              >
                Start Your Project
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#portfolio" 
                onClick={(e) => scrollToHash(e, '#portfolio')} 
                className="px-8 py-4 rounded-xl bg-slate-800/50 hover:bg-slate-700/50 text-white font-semibold text-lg border border-slate-700/50 backdrop-blur-sm transition-all duration-300 flex items-center justify-center"
              >
                View Our Work
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-blue-400 mb-1">
                  <AnimatedCounter end={150} />+
                </div>
                <p className="text-sm text-slate-500">Projects Delivered</p>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-indigo-400 mb-1">
                  <AnimatedCounter end={98} />%
                </div>
                <p className="text-sm text-slate-500">Client Satisfaction</p>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-emerald-400 mb-1">
                  <AnimatedCounter end={24} />h
                </div>
                <p className="text-sm text-slate-500">Response Time</p>
              </div>
            </div>
          </div>

          <div className="relative order-first lg:order-last">
            <div className="relative rounded-2xl overflow-hidden border border-slate-700/50 shadow-2xl bg-slate-800/30 backdrop-blur-sm">
              <img
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1470&auto=format&fit=crop"
                alt="Modern workspace"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
            </div>
            
            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-2xl shadow-blue-500/25 animate-pulse">
              <Zap className="w-10 h-10 text-white" />
            </div>
            <div className="absolute -bottom-4 -left-4 w-16 h-16 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center shadow-2xl shadow-indigo-500/25">
              <Shield className="w-8 h-8 text-white" />
            </div>
          </div>
        </div>
      </section>

      {/* Premium Services */}
      <section id="services" className="py-20 lg:py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="OUR SERVICES"
            title="Comprehensive digital solutions"
            subtitle="From concept to launch and beyond, we provide end-to-end services that scale with your business."
          />

          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            <ServiceCard
              icon={Globe}
              title="Shopify Development"
              desc="Enterprise-grade Shopify solutions with custom themes, performance optimization, and seamless integrations."
              features={[
                "Custom theme development & design",
                "Shopify Plus enterprise solutions", 
                "Third-party app integrations",
                "Performance optimization (98+ score)"
              ]}
              delay={0}
            />
            <ServiceCard
              icon={Code}
              title="WooCommerce Solutions"
              desc="Scalable WordPress e-commerce with advanced functionality, security, and performance optimization."
              features={[
                "Custom WooCommerce development",
                "Payment & shipping integrations",
                "Advanced plugin customization",
                "SEO & conversion optimization"
              ]}
              delay={100}
            />
            <ServiceCard
              icon={Users}
              title="Odoo ERP Integration"
              desc="Complete business management with ERP, CRM, and e-commerce integration for operational excellence."
              features={[
                "Full Odoo implementation",
                "Custom module development",
                "E-commerce integration",
                "Business process automation"
              ]}
              delay={200}
            />
            <ServiceCard
              icon={Palette}
              title="UI/UX Design"
              desc="User-centered design that converts visitors into customers with beautiful, intuitive interfaces."
              features={[
                "User experience research",
                "Interface design systems",
                "Prototype & user testing",
                "Responsive design standards"
              ]}
              delay={300}
            />
            <ServiceCard
              icon={TrendingUp}
              title="Digital Marketing"
              desc="Data-driven marketing strategies that increase visibility, traffic, and conversions across all channels."
              features={[
                "Search engine optimization",
                "Pay-per-click advertising",
                "Social media marketing",
                "Analytics & reporting"
              ]}
              delay={400}
            />
            <ServiceCard
              icon={Target}
              title="Growth Consulting"
              desc="Strategic guidance to scale your business with market analysis, optimization, and performance insights."
              features={[
                "Business growth strategy",
                "Market analysis & insights",
                "Performance optimization",
                "ROI tracking & reporting"
              ]}
              delay={500}
            />
          </div>
        </div>
      </section>

      {/* Premium Portfolio */}
      <section id="portfolio" className="py-20 lg:py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="OUR WORK"
            title="Featured projects & results"
            subtitle="Showcasing successful partnerships and measurable outcomes across various industries."
          />
          
          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            <PortfolioCard 
              img="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1470&auto=format&fit=crop" 
              title="Luxury Fashion E-commerce" 
              tags={["Shopify Plus", "Custom Design", "CRO"]} 
              metrics="+150% Revenue Growth"
            />
            <PortfolioCard 
              img="https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=1470&auto=format&fit=crop" 
              title="B2B Manufacturing Portal" 
              tags={["Odoo ERP", "Custom Portal", "Automation"]} 
              metrics="+80% Process Efficiency"
            />
            <PortfolioCard 
              img="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1470&auto=format&fit=crop" 
              title="Health & Wellness Store" 
              tags={["WooCommerce", "PWA", "Mobile-First"]} 
              metrics="+65% Mobile Conversions"
            />
            <PortfolioCard 
              img="https://images.unsplash.com/photo-1521198022873-af0f99e010d5?q=80&w=1470&auto=format&fit=crop" 
              title="SaaS Platform Dashboard" 
              tags={["React", "API Integration", "Analytics"]} 
              metrics="50k+ Active Users"
            />
            <PortfolioCard 
              img="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=1470&auto=format&fit=crop" 
              title="Financial Analytics Tool" 
              tags={["Data Visualization", "Real-time", "Security"]} 
              metrics="Enterprise Grade"
            />
            <PortfolioCard 
              img="https://images.unsplash.com/photo-1553484771-047a44eee27b?q=80&w=1470&auto=format&fit=crop" 
              title="Corporate Website" 
              tags={["Brand Identity", "SEO", "Performance"]} 
              metrics="+300% Organic Traffic"
            />
          </div>
          
          <div className="text-center mt-12">
            <a 
              href="#contact" 
              onClick={(e) => scrollToHash(e, '#contact')} 
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold hover:shadow-xl hover:shadow-blue-500/25 transition-all duration-300"
            >
              View More Projects
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* Premium Process */}
      <section id="process" className="py-20 lg:py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="OUR PROCESS"
            title="Structured approach to success"
            subtitle="A proven methodology that ensures quality deliverables, on-time completion, and exceptional results."
          />
          
          <div className="mt-16 grid lg:grid-cols-2 gap-12 lg:gap-16">
            <div className="space-y-12">
              <ProcessStep 
                number={1} 
                title="Discovery & Strategy" 
                desc="Comprehensive analysis of your business goals, target audience, and competitive landscape to create a tailored strategy."
                icon={Target}
              />
              <ProcessStep 
                number={2} 
                title="Design & Planning" 
                desc="User-centered design with detailed wireframes, prototypes, and technical specifications for seamless development."
                icon={Palette}
              />
            </div>
            <div className="space-y-12 lg:pt-24">
              <ProcessStep 
                number={3} 
                title="Development & Testing" 
                desc="Agile development with continuous integration, rigorous testing, and performance optimization throughout the process."
                icon={Code}
              />
              <ProcessStep 
                number={4} 
                title="Launch & Optimization" 
                desc="Smooth deployment with ongoing monitoring, optimization, and support to ensure sustained growth and performance."
                icon={TrendingUp}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Premium Pricing */}
      <section id="pricing" className="py-20 lg:py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="PRICING"
            title="Investment options for growth"
            subtitle="Transparent pricing structures designed to deliver maximum value for your investment."
          />
          
          <div className="mt-16 grid md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
            <PricingCard
              name="Essentials"
              price="$2,499"
              period="project"
              features={[
                "Professional website or landing page",
                "Responsive design & optimization",
                "Basic SEO & analytics setup",
                "Contact forms & integrations",
                "3-4 weeks delivery timeline",
                "30 days post-launch support"
              ]}
            />
            <PricingCard
              name="Professional"
              price="$5,999"
              period="project"
              highlighted
              popular
              features={[
                "Complete e-commerce or complex website",
                "Custom design & development",
                "Advanced SEO & performance optimization",
                "Third-party integrations & automation",
                "Content strategy & implementation",
                "6-8 weeks delivery timeline",
                "90 days ongoing optimization"
              ]}
            />
            <PricingCard
              name="Enterprise"
              price="Custom"
              features={[
                "Large-scale platforms & ERP systems",
                "Dedicated development team",
                "Custom integrations & APIs",
                "Advanced security & compliance",
                "Ongoing maintenance & support",
                "Service level agreements (SLA)"
              ]}
            />
          </div>
        </div>
      </section>

      {/* Premium Team */}
      <section id="team" className="py-20 lg:py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle 
            eyebrow="OUR TEAM" 
            title="Expert professionals" 
            subtitle="Experienced specialists dedicated to delivering exceptional results for your business."
          />
          
          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            <TeamCard 
              name="Arpit Rajput" 
              role="Founder & Strategy Director" 
              img="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1200&auto=format&fit=crop" 
            />
            <TeamCard 
              name="Priya Sharma" 
              role="Lead UX/UI Designer" 
              img="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1200&auto=format&fit=crop" 
            />
            <TeamCard 
              name="Aman Thakur" 
              role="Senior Full-Stack Developer" 
              img="https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=1200&auto=format&fit=crop" 
            />
            <TeamCard 
              name="Harini Vaidya" 
              role="Digital Marketing Specialist" 
              img="https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=1200&auto=format&fit=crop" 
            />
          </div>
        </div>
      </section>

      {/* Premium Testimonials */}
      <section id="testimonials" className="py-20 lg:py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle 
            eyebrow="CLIENT SUCCESS" 
            title="Trusted by industry leaders" 
            subtitle="Real testimonials from satisfied clients who have achieved remarkable growth with our solutions."
          />
          
          <div className="mt-16 grid md:grid-cols-3 gap-6 lg:gap-8">
            <TestimonialCard 
              quote="AstraTech transformed our online presence completely. The new platform increased our revenue by 150% in just six months." 
              name="Maya Patel" 
              role="CEO, Luxury Fashion Brand"
              rating={5}
            />
            <TestimonialCard 
              quote="Their expertise in Odoo implementation streamlined our entire business process. Exceptional team and outstanding results." 
              name="Rohit Kumar" 
              role="Operations Director, Manufacturing"
              rating={5}
            />
            <TestimonialCard 
              quote="The most professional development team we've worked with. They delivered exactly what we needed, on time and within budget." 
              name="Sarah Chen" 
              role="CTO, Technology Startup"
              rating={5}
            />
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-20 lg:py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle 
            eyebrow="TECHNOLOGY EXPERTISE" 
            title="Cutting-edge technologies" 
            subtitle="We leverage the latest technologies and frameworks to build future-proof solutions."
          />
          
          <div className="mt-16 flex flex-wrap gap-3 justify-center">
            {[
              { label: "Shopify Plus", popular: true },
              { label: "WooCommerce", popular: true },
              { label: "Odoo ERP", popular: true },
              { label: "React & Next.js", popular: true },
              { label: "Node.js", popular: false },
              { label: "Python & Django", popular: false },
              { label: "PostgreSQL", popular: false },
              { label: "MongoDB", popular: false },
              { label: "AWS Cloud", popular: true },
              { label: "Tailwind CSS", popular: true },
              { label: "TypeScript", popular: false },
              { label: "GraphQL", popular: false },
              { label: "Docker", popular: false },
              { label: "Kubernetes", popular: false },
              { label: "Stripe Payments", popular: true },
              { label: "Google Analytics", popular: false },
              { label: "Meta Business", popular: false }
            ].map((tech) => (
              <TechBadge key={tech.label} label={tech.label} popular={tech.popular} />
            ))}
          </div>
        </div>
      </section>

      {/* Premium Contact */}
      <section id="contact" className="py-20 lg:py-24 relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="START YOUR PROJECT"
            title="Let's build something amazing"
            subtitle="Ready to take your business to the next level? Get in touch for a free consultation and project assessment."
          />

          <div className="mt-16 grid lg:grid-cols-5 gap-8 lg:gap-12">
            <form onSubmit={handleSubmit} className="lg:col-span-3 rounded-2xl p-6 lg:p-8 border border-slate-800/50 bg-slate-900/50 shadow-2xl backdrop-blur-sm">
              <div className="grid gap-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <input 
                    name="name" 
                    required 
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({...prev, name: e.target.value}))}
                    className="px-4 py-3 rounded-xl bg-slate-800/50 border border-slate-700/50 outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all duration-300 placeholder-slate-400 text-white" 
                  />
                  <input 
                    name="email" 
                    type="email" 
                    required 
                    placeholder="Email address"
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({...prev, email: e.target.value}))}
                    className="px-4 py-3 rounded-xl bg-slate-800/50 border border-slate-700/50 outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all duration-300 placeholder-slate-400 text-white" 
                  />
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <select 
                    name="platform"
                    value={formData.platform}
                    onChange={(e) => setFormData(prev => ({...prev, platform: e.target.value}))}
                    className="px-4 py-3 rounded-xl bg-slate-800/50 border border-slate-700/50 outline-none focus:ring-2 focus:ring-blue-400 text-white"
                  >
                    <option value="Shopify">Shopify Development</option>
                    <option value="WooCommerce">WooCommerce Solutions</option>
                    <option value="Odoo">Odoo ERP Integration</option>
                    <option value="Custom">Custom Development</option>
                    <option value="Consulting">Strategy & Consulting</option>
                  </select>
                  <select 
                    name="budget"
                    value={formData.budget}
                    onChange={(e) => setFormData(prev => ({...prev, budget: e.target.value}))}
                    className="px-4 py-3 rounded-xl bg-slate-800/50 border border-slate-700/50 outline-none focus:ring-2 focus:ring-blue-400 text-white"
                  >
                    <option value="Under $5,000">Under $5,000</option>
                    <option value="$5,000 – $10,000">$5,000 – $10,000</option>
                    <option value="$10,000 – $25,000">$10,000 – $25,000</option>
                    <option value="$25,000 – $50,000">$25,000 – $50,000</option>
                    <option value="$50,000+">$50,000+</option>
                  </select>
                </div>
                <textarea 
                  name="message" 
                  rows={6} 
                  placeholder="Tell us about your project goals, timeline, and specific requirements..."
                  value={formData.message}
                  onChange={(e) => setFormData(prev => ({...prev, message: e.target.value}))}
                  className="px-4 py-3 rounded-xl bg-slate-800/50 border border-slate-700/50 outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all duration-300 placeholder-slate-400 text-white resize-none" 
                />
                <button 
                  type="submit"
                  className="group px-8 py-4 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold text-lg hover:shadow-xl hover:shadow-blue-500/25 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  Send Message
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </form>

            <div className="lg:col-span-2 space-y-6">
              <div className="rounded-2xl p-6 border border-slate-800/50 bg-slate-900/50 shadow-xl backdrop-blur-sm">
                <h4 className="font-bold text-xl mb-6 text-white">
                  Why partner with us?
                </h4>
                <ul className="space-y-4">
                  {[
                    "Free consultation & project roadmap",
                    "Transparent pricing with no surprises",
                    "Industry-leading performance standards",
                    "Dedicated project management",
                    "Ongoing support & optimization",
                    "100% satisfaction guarantee"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
                      <span className="text-slate-400 text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <div className="rounded-xl p-4 bg-gradient-to-r from-blue-500/10 to-indigo-500/10 border border-blue-400/20">
                  <div className="flex items-center gap-3 mb-2">
                    <Phone className="w-4 h-4 text-blue-400" />
                    <span className="font-semibold text-white text-sm">Direct Line</span>
                  </div>
                  <a href="tel:+919999999999" className="text-blue-400 font-semibold hover:underline">
                    +91-99999-99999
                  </a>
                </div>
                
                <div className="rounded-xl p-4 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border border-indigo-400/20">
                  <div className="flex items-center gap-3 mb-2">
                    <Mail className="w-4 h-4 text-indigo-400" />
                    <span className="font-semibold text-white text-sm">Email</span>
                  </div>
                  <a href="mailto:hello@astratech.studio" className="text-indigo-400 font-semibold hover:underline">
                    hello@astratech.studio
                  </a>
                </div>
                
                <div className="rounded-xl p-4 bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-400/20">
                  <div className="flex items-center gap-3 mb-2">
                    <MapPin className="w-4 h-4 text-purple-400" />
                    <span className="font-semibold text-white text-sm">Location</span>
                  </div>
                  <p className="text-slate-400 text-sm">Surat, Gujarat, India</p>
                  <p className="text-xs text-slate-500 mt-1">Mon–Fri • 9:00 AM – 6:00 PM IST</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Premium Footer */}
      <footer className="border-t border-slate-800/50 bg-slate-950/80 backdrop-blur-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center font-bold text-xl shadow-lg">
                A
              </div>
              <span className="font-bold text-xl text-white">AstraTech Studio</span>
            </div>
            <p className="text-slate-400 leading-relaxed text-sm">
              Premium digital solutions for ambitious brands. Building the future of web experiences with cutting-edge technology.
            </p>
          </div>
          
          <div>
            <h5 className="font-semibold mb-4 text-white">Services</h5>
            <ul className="space-y-2 text-sm text-slate-400">
              {["Shopify Development", "WooCommerce Solutions", "Odoo ERP Integration", "UI/UX Design", "Digital Marketing", "Growth Consulting"].map((service) => (
                <li key={service} className="hover:text-blue-400 transition-colors cursor-pointer">{service}</li>
              ))}
            </ul>
          </div>
          
          <div>
            <h5 className="font-semibold mb-4 text-white">Company</h5>
            <ul className="space-y-2 text-sm text-slate-400">
              {[
                { label: "Our Work", href: "#portfolio" },
                { label: "Our Team", href: "#team" },
                { label: "Process", href: "#process" },
                { label: "Pricing", href: "#pricing" }
              ].map((item) => (
                <li key={item.label}>
                  <a 
                    href={item.href} 
                    onClick={(e) => scrollToHash(e, item.href)}
                    className="hover:text-blue-400 transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h5 className="font-semibold mb-4 text-white">Contact</h5>
            <ul className="space-y-3 text-sm text-slate-400">
              <li>
                <a href="mailto:hello@astratech.studio" className="hover:text-blue-400 transition-colors flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  hello@astratech.studio
                </a>
              </li>
              <li>
                <a href="tel:+919999999999" className="hover:text-blue-400 transition-colors flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  +91-99999-99999
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                <span>Surat, Gujarat, India</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-800/50 py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-slate-500">
              © {new Date().getFullYear()} AstraTech Studio. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-slate-500">
              <a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-blue-400 transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}