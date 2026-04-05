"use client";

import Image from "next/image";
import { 
  ClipboardCheck, 
  MessageCircle, 
  Users, 
  CheckCircle2, 
  Phone,
  Clock,
  Camera,
  Zap
} from "lucide-react";

export default function Home() {
  const features = [
    {
      title: "Order Management",
      description: "Create and update orders with ease. Track status from placed to delivered.",
      icon: ClipboardCheck,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "WhatsApp Notifications",
      description: "Automated updates sent to customers instantly. No more manual typing.",
      icon: MessageCircle,
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Customer Database",
      description: "Save and manage customer details. Reuse data for repeat orders.",
      icon: Users,
      color: "bg-pink-100 text-pink-600",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-blue-100 selection:text-blue-900">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-xl border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="relative">
              <div className="absolute inset-0 bg-blue-400 blur-lg opacity-20 group-hover:opacity-40 transition-opacity"></div>
              <Image
                src="/images/logo-icon.png"
                alt="OrderPulse Logo Icon"
                width={38}
                height={38}
                className="relative rounded-xl shadow-sm"
              />
            </div>
            <span className="text-2xl font-bold tracking-tight bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              OrderPulse
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#features" className="hover:text-blue-600 transition-colors">Features</a>
            <a href="#about" className="hover:text-blue-600 transition-colors">About</a>
            <a href="#contact" className="hover:text-blue-600 transition-colors">Contact</a>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 text-slate-500 text-xs font-bold uppercase tracking-wider border border-slate-200">
              <Clock className="w-3 h-3" />
              Coming Soon
            </div>
          </div>
        </div>
      </nav>

      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute top-0 right-0 -z-10 w-full h-full opacity-40 overflow-hidden">
          <div className="absolute top-[-10%] right-[-5%] w-[60%] h-[80%] bg-gradient-to-br from-blue-200 via-indigo-200 to-pink-200 blur-[120px] rounded-full animate-pulse"></div>
          <div className="absolute bottom-[-20%] left-[-10%] w-[50%] h-[70%] bg-gradient-to-tr from-cyan-100 via-blue-100 to-purple-100 blur-[100px] rounded-full"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/50 backdrop-blur-sm border border-blue-100 text-blue-700 text-sm font-semibold mb-8 shadow-sm">
                <Camera className="w-4 h-4" />
                #1 Solution for Instagram Sellers
              </div>
              <h1 className="text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 mb-8 leading-[1.1]">
                Simplify Your <br />
                <span className="text-blue-600 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent italic">Instagram Sales</span>
              </h1>
              <p className="text-xl lg:text-2xl text-slate-600 max-w-xl mb-12 leading-relaxed">
                Easily manage and track your orders with automated WhatsApp updates for your customers. Stop the manual follow-ups today.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center gap-5">
                <div className="w-full sm:w-auto flex items-center justify-center gap-3 bg-blue-600 text-white px-10 py-5 rounded-2xl text-lg font-bold shadow-[0_20px_50px_rgba(37,99,235,0.3)] hover:shadow-[0_20px_50px_rgba(37,99,235,0.4)] transition-all cursor-not-allowed group">
                  <Clock className="w-6 h-6 animate-spin" />
                  In Progress
                </div>
                <div className="flex items-center gap-4 text-slate-500 font-medium">
                  <div className="flex -space-x-3">
                    {[1,2,3,4].map(i => (
                      <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-[10px] font-bold">
                        {String.fromCharCode(64 + i)}
                      </div>
                    ))}
                  </div>
                  <span className="text-sm">Join 100+ sellers waiting</span>
                </div>
              </div>
            </div>

            <div className="relative group">
               <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-[3rem] blur-2xl opacity-10 group-hover:opacity-20 transition duration-1000"></div>
               <div className="relative bg-white/40 backdrop-blur-md p-4 rounded-[2.5rem] border border-white/50 shadow-2xl">
                 <Image
                    src="/images/hero-mockup.png"
                    alt="OrderPulse Hero Mockup"
                    width={800}
                    height={600}
                    className="rounded-[2rem] shadow-sm w-full h-auto"
                 />
               </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="mb-8 opacity-40 grayscale hover:grayscale-0 transition-all duration-500 inline-block">
             <Image
                src="/images/logo-full.png"
                alt="OrderPulse Full Logo"
                width={200}
                height={100}
                className="mx-auto"
             />
          </div>
          <p className="text-slate-400 font-medium tracking-widest uppercase text-xs">The heartbeat of your business</p>
        </div>
      </section>

      <section id="features" className="py-24 lg:py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-24">
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">Everything You Need to Manage Your Orders</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">Modern tools built for the fast-paced world of social commerce.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {features.map((feature, idx) => (
              <div key={idx} className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] transition-all hover:-translate-y-2 group">
                <div className={`w-16 h-16 ${feature.color} rounded-2xl flex items-center justify-center mb-8 shadow-sm group-hover:scale-110 transition-transform`}>
                  <feature.icon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed text-lg">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="py-24 lg:py-32 bg-slate-900 text-white rounded-[3rem] mx-4 lg:mx-8 mb-24 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
           <Zap className="w-[500px] h-[500px] absolute -right-20 -top-20 text-blue-400" />
        </div>
        <div className="max-w-7xl mx-auto px-8 lg:px-16 relative z-10">
          <div className="lg:flex items-center justify-between gap-20">
            <div className="lg:max-w-2xl">
              <h2 className="text-4xl lg:text-6xl font-bold mb-10 leading-tight">Built for Instagram & WhatsApp Sellers</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                 {[
                   "Saves hours of manual work",
                   "Professional tracking experience",
                   "Instant WhatsApp updates",
                   "Never lose a customer again"
                 ].map((item, i) => (
                   <div key={i} className="flex items-center gap-4 text-xl font-medium">
                     <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">
                       <CheckCircle2 className="w-5 h-5" />
                     </div>
                     {item}
                   </div>
                 ))}
              </div>
            </div>
            <div className="mt-16 lg:mt-0">
               <div className="bg-white/5 backdrop-blur-2xl border border-white/10 p-12 rounded-[3rem] text-center">
                  <h3 className="text-3xl font-bold mb-8">Early Access?</h3>
                  <p className="text-slate-400 mb-10 text-lg">Be the first to know when we launch and get an exclusive founder's discount.</p>
                  <div className="bg-blue-600 px-8 py-4 rounded-2xl font-bold text-xl inline-flex items-center gap-3">
                    <Clock className="w-5 h-5" />
                    Launching Soon
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="py-24 relative overflow-hidden">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Have Questions?</h2>
          <p className="text-slate-600 text-xl mb-12">
            We're building the future of social commerce order management. Get in touch to learn more.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
            <a href="tel:+918618659995" className="flex items-center gap-3 text-2xl font-bold hover:text-blue-600 transition-colors">
              <Phone className="w-6 h-6 text-blue-600" />
              +91 8618659995
            </a>
            <a href="https://wa.me/918618659995" className="flex items-center gap-3 text-2xl font-bold text-green-600 hover:text-green-700 transition-colors">
              <MessageCircle className="w-6 h-6" />
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      <footer className="py-12 border-t border-slate-100 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8 text-slate-500">
          <div className="flex items-center gap-3">
            <Image src="/images/logo-icon.png" alt="OrderPulse" width={32} height={32} />
            <span className="text-xl font-bold text-slate-900">OrderPulse</span>
          </div>
          <p className="font-medium">© 2026 OrderPulse. Elevating Social Commerce.</p>
          <div className="flex gap-8 font-medium">
            <a href="#" className="hover:text-blue-600 transition-colors">Privacy</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
