import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ArrowRight, MapPin, Clock, ShoppingBag } from 'lucide-react';
import heroImg from './assets/hero.jpg';
import philosophyImg from './assets/philosophy.jpg';
import detailImg from './assets/detail.jpg';
import matchaImg from './assets/matcha.jpg';
import sweetsSetImg from './assets/sweets-set.jpg';
import affogatoImg from './assets/affogato.jpg';

// --- Components ---

const navLinks = [
  { name: 'Philosophy', href: '#philosophy' },
  { name: 'Tea & Menu', href: '#menu' },
  { name: 'Space', href: '#space' },
  { name: 'Shop', href: '#shop' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
    <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-white/90 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className={`text-2xl font-serif tracking-widest transition-colors duration-300 ${isScrolled ? 'text-zinc-900' : 'text-white'}`}>
          茶寮 翠葉
        </div>
        
        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className={`text-sm tracking-widest hover:opacity-60 transition-opacity ${isScrolled ? 'text-zinc-800' : 'text-white'}`}
            >
              {link.name}
            </a>
          ))}
          <a href="#space" className="bg-emerald-900 text-white px-8 py-3 text-sm tracking-widest hover:bg-emerald-800 transition-colors">
            ご予約
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" aria-label="メニューを開く" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X className="text-zinc-900" /> : <Menu className={isScrolled ? 'text-zinc-900' : 'text-white'} />}
        </button>
      </div>

    </nav>

      {/* Mobile Menu Overlay (nav の外に置く: nav の backdrop-blur 内だと全画面にならない) */}
      {isMenuOpen && (
        <div className="fixed inset-0 bg-white z-50 flex flex-col items-center justify-center space-y-8 animate-in fade-in zoom-in duration-300">
          <button className="absolute top-8 right-6" aria-label="メニューを閉じる" onClick={() => setIsMenuOpen(false)}>
            <X size={32} />
          </button>
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} onClick={() => setIsMenuOpen(false)} className="text-2xl font-serif tracking-widest">
              {link.name}
            </a>
          ))}
          <a href="#space" onClick={() => setIsMenuOpen(false)} className="bg-emerald-900 text-white px-12 py-4 text-lg tracking-widest">
            ご予約
          </a>
        </div>
      )}
    </>
  );
};

// 文節ごとに区切り、スマホで単語の途中から改行されないようにする
const Phrases = ({ parts }) => parts.map((part) => (
  <span key={part} className="inline-block">{part}</span>
));

// 文章を1行ずつ表示する。画面が狭いときは、文節の区切りでだけ折り返す
const Lines = ({ lines }) => lines.map((parts) => (
  <span key={parts.join('')} className="block"><Phrases parts={parts} /></span>
));

const SectionHeading = ({ subtitle, title, light = false }) => (
  <div className="mb-16 text-center">
    <p className={`text-xs tracking-[0.3em] uppercase mb-4 ${light ? 'text-emerald-200' : 'text-emerald-800 font-bold'}`}>
      {subtitle}
    </p>
    <h2 className={`text-3xl md:text-4xl font-serif leading-relaxed ${light ? 'text-white' : 'text-zinc-800'}`}>
      {title}
    </h2>
  </div>
);

// 予約・購入ボタンを押したときに出す、デモサイトの案内
const DemoDialog = ({ dialogRef }) => {
  const close = () => dialogRef.current.close();

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="demo-title"
      onClick={(e) => e.target === e.currentTarget && close()}
      className="m-auto w-[calc(100%-3rem)] max-w-md bg-[#fdfcf8] text-zinc-800 shadow-2xl border-t-4 border-emerald-900 backdrop:bg-black/60"
    >
      <div className="px-6 py-12 text-center">
        <h2 id="demo-title" className="text-2xl font-serif mb-6">デモサイトのご案内</h2>
        <p className="text-zinc-700 leading-loose mb-10">
          <Phrases parts={['このサイトは', '制作実績用のデモです。']} /><br />
          <Phrases parts={['実際の予約・購入は', 'できません。']} />
        </p>
        <button onClick={close} className="bg-emerald-900 text-white px-12 py-4 text-sm tracking-widest hover:bg-emerald-800 transition-colors">
          閉じる
        </button>
      </div>
    </dialog>
  );
};

const App = () => {
  const demoRef = useRef(null);
  const openDemo = () => demoRef.current.showModal();

  return (
    <div className="min-h-screen bg-[#fdfcf8] text-zinc-800 selection:bg-emerald-100 selection:text-emerald-900 font-sans">
      <Navbar />
      <DemoDialog dialogRef={demoRef} />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-black/50 z-10" />
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-[10s] scale-110 hover:scale-100"
          style={{ backgroundImage: `url(${heroImg})` }}
        />
        <div className="relative z-20 text-center text-white px-4">
          <p className="text-sm tracking-[0.5em] mb-6">EST. 1892 / KYOTO</p>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif mb-12 leading-tight tracking-wider">
            一服の茶に、<br />
            心を澄ます。
          </h1>
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <a href="#menu" className="group flex items-center gap-3 border border-white/40 bg-white/10 backdrop-blur-sm px-10 py-4 hover:bg-white hover:text-zinc-900 transition-all duration-500">
              <span className="tracking-[0.2em] text-sm font-medium">VIEW MENU</span>
              <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
            </a>
          </div>
        </div>
        <p className="absolute bottom-3 inset-x-4 z-20 text-center text-sm text-white">
          <Phrases parts={['制作実績用のデモサイトです。', '店舗・商品・価格は架空のものです。']} />
        </p>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 hidden md:block">
          <div className="w-px h-24 bg-gradient-to-b from-white to-transparent" />
        </div>
      </section>

      {/* Philosophy Section */}
      <section id="philosophy" className="py-32 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="aspect-[4/5] overflow-hidden">
                <img 
                  src={philosophyImg} 
                  alt="窓辺に置かれた急須とお茶" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 hidden md:block w-64 h-80 overflow-hidden shadow-2xl border-4 border-[#fdfcf8]">
                <img 
                  src={detailImg} 
                  alt="抹茶と茶筅" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
            <div className="text-center">
              <SectionHeading subtitle="Philosophy" title={<Phrases parts={['伝統と革新の', '調和']} />} />
              <div className="space-y-8 leading-loose text-zinc-700">
                <p>
                  <Lines lines={[
                    ['明治二十五年、', '京都の地で創業した翠葉。'],
                    ['私たちが', '守り続けてきたのは、'],
                    ['茶葉一葉に込められた', '自然の恵みと、'],
                    ['それを受け止める', '人の心です。'],
                  ]} />
                </p>
                <p>
                  <Lines lines={[
                    ['時代が移ろい、', '生活の様式が変わっても、'],
                    ['一杯の茶がもたらす'],
                    ['「静寂」の価値は', '変わりません。'],
                  ]} />
                </p>
                <p>
                  <Lines lines={[
                    ['伝統的な茶の湯の精神を', '大切にしながら、'],
                    ['現代の日常に馴染む、'],
                    ['新しいお茶の愉しみ方を', '提案します。'],
                  ]} />
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Highlight Section */}
      <section id="menu" className="py-32 bg-zinc-900 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading subtitle="Seasonal Collection" title={<Phrases parts={['旬を味わう、', '翠葉のお品書き']} />} light />
          
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { 
                name: '極み抹茶「千代の昔」', 
                desc: [['石臼で丁寧に', '挽きあげた、'], ['芳醇な香りと甘みの', '最高級抹茶。']],
                price: '¥1,800',
                img: matchaImg
              },
              { 
                name: '季節の主菓子セット', 
                desc: [['季節に合わせた', '手作りの生菓子と、'], ['お好みの日本茶を。']],
                price: '¥2,400',
                img: sweetsSetImg
              },
              { 
                name: '抹茶アフォガート', 
                desc: [['濃厚な', 'バニラアイスに、'], ['その場で点てた', '濃い抹茶をかけて。']],
                price: '¥1,500',
                img: affogatoImg
              }
            ].map((item, i) => (
              <div key={i} className="group text-center">
                <div className="aspect-square overflow-hidden mb-6 relative">
                  <img 
                    src={item.img} 
                    alt={item.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-md px-4 py-2 text-sm">
                    {item.price}
                  </div>
                </div>
                <h3 className="text-2xl font-serif mb-4 tracking-wide">{item.name}</h3>
                <p className="text-zinc-200 leading-loose"><Lines lines={item.desc} /></p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location / Reservation CTA */}
      <section id="space" className="py-32 px-6">
        <div className="max-w-4xl mx-auto text-center border border-zinc-200 px-8 py-12 md:p-24 relative bg-white shadow-sm overflow-hidden">
          <div className="absolute top-0 left-0 w-2 h-full bg-emerald-900" />
          <SectionHeading subtitle="Experience" title={<Phrases parts={['至福の', 'ひとときを、', 'ご予約で']} />} />
          <p className="text-zinc-700 mb-12 leading-loose">
            <Lines lines={[
              ['都会の喧騒を離れ、', '静謐な空間で、'],
              ['点てたてのお茶を', 'お愉しみいただけます。'],
              ['茶席のご予約は、', '二ヶ月前より', '承っております。'],
            ]} />
          </p>
          
          <div className="grid md:grid-cols-2 gap-10 mb-12 max-w-xl mx-auto">
            <div className="flex flex-col items-center gap-3">
              <Clock className="text-emerald-900 shrink-0" size={20} />
              <div>
                <h4 className="font-bold mb-2">営業時間</h4>
                <p className="text-zinc-700">11:00 — 18:00 (L.O. 17:30)</p>
                <p className="text-zinc-700">定休日：火曜日</p>
              </div>
            </div>
            <div className="flex flex-col items-center gap-3">
              <MapPin className="text-emerald-900 shrink-0" size={20} />
              <div>
                <h4 className="font-bold mb-2">所在地</h4>
                <p className="text-zinc-700"><Lines lines={[['京都府京都市東山区'], ['（架空の住所）']]} /></p>
              </div>
            </div>
          </div>

          <button onClick={openDemo} className="bg-emerald-900 text-white px-4 md:px-16 py-5 tracking-wider font-medium hover:bg-emerald-800 transition-all transform hover:-translate-y-1 shadow-lg shadow-emerald-900/20">
            <Phrases parts={['茶席の空き状況を', '確認する']} />
          </button>
        </div>
      </section>

      {/* Online Shop Banner */}
      <section id="shop" className="py-20 bg-emerald-900 text-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col items-center gap-10 text-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif mb-6 leading-relaxed"><Phrases parts={['翠葉の味を、', 'ご自宅で。']} /></h2>
              <p className="text-emerald-50 leading-loose"><Lines lines={[['厳選した茶葉、', '茶菓子を、'], ['オンラインストアで', 'お求めいただけます。']]} /></p>
            </div>
            <button onClick={openDemo} className="flex items-center gap-3 bg-white text-emerald-900 px-10 py-4 font-bold tracking-widest hover:bg-zinc-100 transition-colors">
              <ShoppingBag size={20} />
              ONLINE STORE
            </button>
          </div>
        </div>
        <div className="absolute top-0 right-0 opacity-10 -translate-y-1/2 translate-x-1/2 scale-150 pointer-events-none">
           {/* Decorative SVG pattern */}
           <svg width="400" height="400" viewBox="0 0 100 100">
             <circle cx="50" cy="50" r="45" fill="none" stroke="white" strokeWidth="0.5" />
             <path d="M50 5 L50 95 M5 50 L95 50" stroke="white" strokeWidth="0.5" />
           </svg>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white py-20 px-6 border-t border-zinc-100">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 text-center">
            <div className="text-2xl font-serif tracking-widest mb-8">茶寮 翠葉</div>
            <p className="text-zinc-700 leading-loose mb-12">
              <Lines lines={[
                ['一杯のお茶を通じて、', '日々の暮らしに余白を。'],
                ['私たちは', '茶文化の継承と、'],
                ['新しい価値の創造に', '努めています。'],
              ]} />
            </p>
            <ul className="flex flex-wrap justify-center gap-x-8 gap-y-4 text-zinc-700">
              {navLinks.map((link) => (
                <li key={link.name}><a href={link.href} className="hover:text-emerald-900 transition-colors">{link.name}</a></li>
              ))}
            </ul>
          </div>
          <p className="mb-10 text-sm text-zinc-700 leading-loose text-center">
            <Phrases parts={['このサイトは制作実績用のデモです。', '「茶寮 翠葉」は架空の店舗で、', '実際の予約や購入はできません。']} />
          </p>
          <div className="text-xs text-zinc-600 tracking-wider text-center border-t border-zinc-100 pt-10">
            © {new Date().getFullYear()} SARYO SUIHA. ALL RIGHTS RESERVED.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
