'use client';

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { 
  ShieldCheck, Zap, Globe, GraduationCap, 
  Award, BookOpen, Cpu, Gamepad2, Lightbulb,
  Code2, Server, BarChart3, Binary, User,
  Database, Layout, Languages, Briefcase, Mail, MapPin,
  Linkedin, Facebook, Instagram, MessageCircle
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React, { useRef } from 'react';

// --- TikTok İkonu ---
const TikTokIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

const XIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const WikidataIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M0 6h2.4v12H0zm3.6 0H6v12H3.6zm3.6 0h2.4v12H7.2zm3.6 0h2.4v12h-2.4zm3.6 0h2.4v12H14.4zm3.6 0h2.4v12H18zm3.6 0H24v12h-2.4z"/>
  </svg>
);

const TedIcon = ({ size = 18 }) => (
  <span className="font-black text-xs text-red-500 font-sans tracking-tight">TED</span>
);

const MediumIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <circle cx="6.5" cy="12" r="5" />
    <ellipse cx="14.5" cy="12" rx="2.8" ry="4.8" />
    <ellipse cx="20.5" cy="12" rx="1.2" ry="4.5" />
  </svg>
);

// --- 3D Yüzen Nesne Bileşeni ---
const Floating3DObject = ({ children, x, y, translateZ, rotate }: any) => (
  <motion.div
    style={{ x, y, translateZ, rotateZ: rotate, transformStyle: "preserve-3d" }}
    className="absolute z-20 p-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl text-amber-500"
  >
    {children}
  </motion.div>
);

export default function ShaheenSafiFullExpertBio() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 80, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 80, damping: 20 });

  const rotateX = useTransform(springY, [-0.5, 0.5], ["12deg", "-12deg"]);
  const rotateY = useTransform(springX, [-0.5, 0.5], ["-12deg", "12deg"]);
  
  const moveX = useTransform(springX, [-0.5, 0.5], [-30, 30]);
  const moveY = useTransform(springY, [-0.5, 0.5], [-30, 30]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  // Doğrulanmış Bilgi Grafiği ve Sosyal Medya Bağlantıları
  const mySocials = [
    { name: "Wikidata", icon: <WikidataIcon size={18} />, href: "https://www.wikidata.org/wiki/Q138427366", color: "hover:text-emerald-400" },
    { name: "TED", icon: <TedIcon size={18} />, href: "https://www.ted.com/profiles/51476914", color: "hover:text-red-400" },
    { name: "Medium", icon: <MediumIcon size={18} />, href: "https://medium.com/@shaheensafi09", color: "hover:text-white" },
    { name: "X", icon: <XIcon size={18} />, href: "https://x.com/safi_sahib01", color: "hover:text-white" },
    { name: "LinkedIn", icon: <Linkedin size={20} />, href: "https://www.linkedin.com/in/shaheen-safi-b73a30299", color: "hover:text-[#0A66C2]" },
    { name: "Instagram", icon: <Instagram size={20} />, href: "https://www.instagram.com/top_g_official1", color: "hover:text-[#E4405F]" },
    { name: "Facebook", icon: <Facebook size={20} />, href: "https://www.facebook.com/share/1H1vuV1i9Z/", color: "hover:text-[#1877F2]" },
    { name: "TikTok", icon: <TikTokIcon size={20} />, href: "https://www.tiktok.com/@safi_sahib6", color: "hover:text-white" },
    { name: "WhatsApp", icon: <MessageCircle size={20} />, href: "https://Wa.me/+19342032497", color: "hover:text-[#25D366]" },
    { name: "E-posta", icon: <Mail size={20} />, href: "mailto:shaheen@safipay.net", color: "hover:text-amber-400" },
  ];

  return (
    <div className="min-h-screen bg-[#020202] text-white pb-20 font-sans overflow-x-hidden selection:bg-amber-500 selection:text-black" dir="ltr" onMouseMove={handleMouseMove}>
      
      {/* Arkaplan Efektleri */}
      <div className="fixed inset-0 z-0">
        <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-amber-600/10 blur-[140px] rounded-full" />
        <div className="absolute bottom-[-5%] left-[-5%] w-[40%] h-[40%] bg-blue-900/5 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10">
        
        {/* --- HERO BÖLÜMÜ --- */}
        <section ref={containerRef} className="relative pt-32 pb-20 flex flex-col items-center">
          <motion.div style={{ rotateX, rotateY, transformStyle: "preserve-3d" }} className="relative">
            <div className="relative w-64 h-64 md:w-80 md:h-80 z-10">
              <div className="absolute inset-0 bg-amber-500/30 blur-[100px] rounded-full opacity-50" />
              <div className="relative h-full w-full rounded-[4rem] overflow-hidden border-2 border-amber-500/30 p-2 bg-[#050505]">
                <Image src="/shaheen.jpeg" alt="Shaheen Safi" fill className="object-cover rounded-[3.5rem]" priority />
              </div>
            </div>

            {/* Hareketli 3D İkonlar */}
            <Floating3DObject x={moveX} y={moveY} translateZ={120} rotate="10deg">
              <Code2 size={30} />
            </Floating3DObject>
            <motion.div style={{ x: moveY, y: moveX, translateZ: 180 }} className="absolute -right-16 top-10">
                <div className="bg-amber-500 text-black p-4 rounded-3xl shadow-2xl font-black italic">DİREKTÖR & KURUCU</div>
            </motion.div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mt-12 px-6">
            <h1 className="text-7xl md:text-9xl font-black italic tracking-tighter text-white uppercase">Shaheen <span className="text-amber-500">Safi</span></h1>
            <p className="text-amber-500 font-bold tracking-[0.2em] text-xl mt-4 uppercase">SafiPay Direktörü & Kurucusu | IT Uzmanı</p>
            
            {/* Sosyal Medya Bağlantıları */}
            <div className="flex flex-wrap justify-center gap-3 mt-8 max-w-2xl">
              {mySocials.map((social, idx) => (
                <Link 
                  key={idx} 
                  href={social.href} 
                  target="_blank"
                  title={social.name}
                  aria-label={social.name}
                  className={`w-11 h-11 flex items-center justify-center rounded-2xl bg-white/5 border border-white/10 text-gray-400 hover:border-amber-500 ${social.color} transition-all duration-300 shadow-xl backdrop-blur-md`}
                >
                  {social.icon}
                </Link>
              ))}
            </div>

            <div className="flex justify-center gap-6 mt-10 text-gray-500 text-sm">
               <span className="flex items-center gap-2"><MapPin size={16}/> Global Merkez • Uluslararası</span>
               <a href="mailto:shaheen@safipay.net" className="flex items-center gap-2 hover:text-amber-400 transition-colors"><Mail size={16}/> shaheen@safipay.net</a>
            </div>
          </motion.div>
        </section>

        {/* --- HAKKIMDA (ABOUT ME) --- */}
        <section className="py-20 container mx-auto max-w-5xl px-6">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="bg-[#080808] border border-white/5 p-10 md:p-16 rounded-[4rem] shadow-2xl">
            <h2 className="text-4xl font-black mb-10 border-l-8 border-amber-500 pl-6 uppercase">Hakkımda</h2>
            <div className="space-y-8 text-gray-300 text-xl leading-[2.3] text-justify font-light">
              <p>
                Ben Shaheen Safi; bilişim teknolojileri uzmanı, yenilikçi, dinamik ve teknoloji ile online ticaret dünyasına tutkuyla bağlı bir profesyonelim. Bilişim teknolojileri (IT) eğitimi ve yönetimi konusundaki geniş tecrübemle, her zaman yeni projeler geliştirmeye ve öğrenmeye odaklandım.
              </p>
              <p>
                Lisans eğitimimi Bilgisayar Mühendisliği alanında Türkiye'nin köklü kurumlarından <span className="text-white font-bold underline decoration-amber-500">İstanbul Teknik Üniversitesi'nde (İTÜ)</span> tamamladım. Eğitimim süresince yazılım mimarisi, ağ güvenliği ve FinTech sistemleri üzerine yoğunlaştım.
              </p>
              <div className="bg-amber-500/10 p-8 rounded-[2.5rem] italic border-l-8 border-amber-500 text-amber-100">
                "Kariyerimdeki en büyük dönüm noktası, SafiPro markasını kurup başarıyla devretmek ve tüm enerjimi dijital bankacılığı dönüştürmeyi hedefleyen SafiPay sistemini geliştirmeye adamak oldu."
              </div>
            </div>
          </motion.div>
        </section>

        {/* --- TEKNİK YETENEKLER (SKILLS) --- */}
        <section className="py-20 bg-amber-500/[0.02]">
          <div className="container mx-auto max-w-6xl px-6">
            <h2 className="text-center text-4xl font-black mb-20 italic uppercase">Teknik Yetkinlikler</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="p-8 bg-black border border-white/5 rounded-[3rem] hover:border-amber-500/40 transition-all group">
                <Code2 className="text-amber-500 mb-6 group-hover:scale-110 transition-transform" size={40} />
                <h3 className="text-xl font-bold mb-4 uppercase">Programlama</h3>
                <p className="text-gray-500 text-sm leading-relaxed font-mono">Python, Java, C++, JavaScript, HTML/CSS, PHP, C#, SQL, Node.js, React, Angular</p>
              </div>
              <div className="p-8 bg-black border border-white/5 rounded-[3rem] hover:border-amber-500/40 transition-all group">
                <Server className="text-amber-500 mb-6 group-hover:scale-110 transition-transform" size={40} />
                <h3 className="text-xl font-bold mb-4 uppercase">Ağ ve Güvenlik</h3>
                <p className="text-gray-500 text-sm leading-relaxed font-mono">Routing & Switching, Firewall, VPN, Ağ Güvenliği, Cisco, Mikrotik, Kablosuz Ağlar</p>
              </div>
              <div className="p-8 bg-black border border-white/5 rounded-[3rem] hover:border-amber-500/40 transition-all group">
                <Database className="text-amber-500 mb-6 group-hover:scale-110 transition-transform" size={40} />
                <h3 className="text-xl font-bold mb-4 uppercase">Veritabanı</h3>
                <p className="text-gray-500 text-sm leading-relaxed font-mono">MySQL, MongoDB, PostgreSQL, Microsoft SQL Server</p>
              </div>
              <div className="p-8 bg-black border border-white/5 rounded-[3rem] hover:border-amber-500/40 transition-all group">
                <Layout className="text-amber-500 mb-6 group-hover:scale-110 transition-transform" size={40} />
                <h3 className="text-xl font-bold mb-4 uppercase">Ticaret ve Tasarım</h3>
                <p className="text-gray-500 text-sm leading-relaxed font-mono">Amazon, Shopify, TikTok Shop, Trading, CorelDRAW, Premiere, After Effects</p>
              </div>
            </div>
          </div>
        </section>

        {/* --- DENEYİM VE EĞİTİM --- */}
        <section className="py-20">
          <div className="container mx-auto max-w-6xl px-6 grid md:grid-cols-2 gap-12">
            <div className="space-y-10">
              <h2 className="text-3xl font-black flex items-center gap-4 italic uppercase"><Briefcase className="text-amber-500"/> İş Deneyimi</h2>
              <div className="space-y-8 border-l-2 border-white/10 pl-8">
                <div className="relative">
                  <div className="absolute -left-[41px] top-2 w-4 h-4 bg-amber-500 rounded-full" />
                  <h4 className="text-xl font-bold text-white">IT & Altyapı Uzmanı</h4>
                  <p className="text-amber-500 text-sm mb-2">Uluslararası Spor & Teknoloji Kuruluşları (2019-2024)</p>
                  <p className="text-gray-500 text-sm">Bilişim sistemleri ve ağ altyapısının yönetimi konusunda 1.5 yıllık deneyim.</p>
                </div>
                <div className="relative">
                  <div className="absolute -left-[41px] top-2 w-4 h-4 bg-white/20 rounded-full" />
                  <h4 className="text-xl font-bold text-white">Bilgisayar Bilimleri Eğitmeni</h4>
                  <p className="text-amber-500 text-sm mb-2">Çeşitli Eğitim Merkezleri (2019-2024)</p>
                  <p className="text-gray-500 text-sm">Bilgisayar teknolojileri üzerine profesyonel eğitim ve 3 yıllık akademik deneyim.</p>
                </div>
              </div>
            </div>

            <div className="space-y-10">
              <h2 className="text-3xl font-black flex items-center gap-4 italic uppercase"><GraduationCap className="text-amber-500"/> Eğitim</h2>
              <div className="space-y-8 border-l-2 border-white/10 pl-8">
                <div className="relative">
                  <div className="absolute -left-[41px] top-2 w-4 h-4 bg-amber-500 rounded-full" />
                  <h4 className="text-xl font-bold text-white">İstanbul Teknik Üniversitesi (İTÜ)</h4>
                  <p className="text-amber-500 text-sm uppercase">Bilgisayar Mühendisliği Lisans (2019-2023)</p>
                </div>
                <div className="relative">
                  <div className="absolute -left-[41px] top-2 w-4 h-4 bg-white/20 rounded-full" />
                  <h4 className="text-xl font-bold text-white">İşletme ve Pazarlama Yönetimi</h4>
                  <p className="text-amber-500 text-sm italic">E-ticaret ve dijital girişimcilik üzerine odaklanmıştır.</p>
                </div>
              </div>
              <div className="pt-10">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-3"><Languages size={20} className="text-amber-500"/> Diller</h3>
                <div className="flex gap-4">
                  {['İngilizce', 'Darice', 'Peştuca', 'Türkçe'].map(lang => (
                    <span key={lang} className="px-4 py-2 bg-white/5 rounded-xl border border-white/10 text-sm font-bold">{lang}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* --- BAŞARILAR VE BİLGİ GRAFİĞİ KAYNAKÇA BAĞLANTILARI --- */}
        <section className="py-20 container mx-auto max-w-4xl px-6 text-center">
           <div className="bg-gradient-to-br from-amber-500/20 to-transparent p-12 rounded-[4rem] border border-amber-500/20">
              <Award className="text-amber-500 mx-auto mb-6" size={60} />
              <h2 className="text-3xl font-black mb-6 uppercase">Ödüller, Sertifikalar ve Bilgi Grafiği Referansları</h2>
              <ul className="text-gray-300 space-y-4 text-lg text-left inline-block">
                <li>• <a href="https://ifta.org" target="_blank" rel="noopener noreferrer" className="text-amber-400 underline hover:text-amber-300">Uluslararası Teknik Analistler Federasyonu (IFTA)</a> tarafından verilen Sertifikalı Finansal Teknisyen (CFTe) Diploması</li>
                <li>• <a href="https://www.itu.edu.tr" target="_blank" rel="noopener noreferrer" className="text-amber-400 underline hover:text-amber-300">İstanbul Teknik Üniversitesi (İTÜ)</a> Bilgisayar Mühendisliği Lisans Diploması</li>
                <li>• Resmi Wikidata Otorite Kimliği: <a href="https://www.wikidata.org/wiki/Q138427366" target="_blank" rel="noopener noreferrer" className="text-amber-400 underline hover:text-amber-300">Q138427366</a></li>
                <li>• Resmi TED Profili ve Konuşmacı Sayfası: <a href="https://www.ted.com/profiles/51476914" target="_blank" rel="noopener noreferrer" className="text-amber-400 underline hover:text-amber-300">TED.com/profiles/51476914</a></li>
                <li>• Medium Özel Makalesi: <a href="https://medium.com/@safipro011/the-vision-of-an-entrepreneur-who-is-shaheen-safi-7a2229cb4fbd" target="_blank" rel="noopener noreferrer" className="text-amber-400 underline hover:text-amber-300">Bir Girişimcinin Vizyonu: Shaheen Safi Kimdir?</a></li>
                <li>• <a href="https://safiinternationalcapitalltd.site" target="_blank" rel="noopener noreferrer" className="text-amber-400 underline hover:text-amber-300">Safi International Capital LTD</a> (İngiltere Şirket No: 17063286) bünyesindeki <a href="https://www.safipay.net" className="text-amber-400 underline hover:text-amber-300">SafiPay</a> Dijital Bankacılık Sisteminin Kurucusu ve Baş Mimarı</li>
                <li>• FinTech, dijital inovasyon ve bilgi sistemleri üzerine 20'den fazla seminer organizatörlüğü</li>
              </ul>
           </div>
        </section>

        <footer className="py-20 text-center">
          <div className="flex justify-center gap-6 mb-8">
            {mySocials.map((social, idx) => (
              <Link key={idx} href={social.href} target="_blank" className="text-gray-600 hover:text-amber-500 transition-colors">
                {social.icon}
              </Link>
            ))}
          </div>
          <p className="opacity-30 text-xs tracking-[0.5em] uppercase">
            2026 • SHAHEEN SAFI TEKNİK PORTFOLYO
          </p>
        </footer>
      </div>
    </div>
  );
}