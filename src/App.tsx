import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Heart, 
  MapPin, 
  Calendar, 
  Clock, 
  ChevronDown, 
  ChevronUp, 
  Music, 
  Utensils, 
  Camera, 
  PartyPopper, 
  GlassWater, 
  CakeSlice,
  Info
} from 'lucide-react';
import { weddingData } from './data';
import { SharedGallery } from './components/SharedGallery';
import { db, auth } from './firebase';
import { collection, addDoc, serverTimestamp, getDocs, query, orderBy } from 'firebase/firestore';
import { onAuthStateChanged, User } from 'firebase/auth';

// --- Components ---

const FadeIn = ({ children, delay = 0, key }: { children: React.ReactNode, delay?: number, key?: React.Key }) => (
  <motion.div
    key={key}
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8, delay }}
  >
    {children}
  </motion.div>
);

const SectionTitle = ({ title, subtitle }: { title: string, subtitle?: string }) => (
  <div className="text-center mb-12">
    {subtitle && <p className="font-script text-3xl md:text-4xl text-[var(--color-gold)] mb-2">{subtitle}</p>}
    <h2 className="text-4xl md:text-5xl font-semibold text-[var(--color-navy)]">{title}</h2>
    <div className="flex justify-center mt-4">
      <div className="h-px w-16 bg-[var(--color-gold)]"></div>
      <Heart className="w-4 h-4 mx-2 text-[var(--color-gold)]" fill="currentColor" />
      <div className="h-px w-16 bg-[var(--color-gold)]"></div>
    </div>
  </div>
);

// --- Sections ---

const Hero = () => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const targetDate = new Date(weddingData.date).getTime();
    
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;
      
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000)
        });
      }
    }, 1000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: `url(${weddingData.heroImage})`,
          filter: 'brightness(0.85)'
        }}
      />
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-transparent to-[var(--color-cream)]/90" />
      
      <div className="relative z-20 text-center px-4 mt-20">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="font-script text-4xl md:text-5xl text-white mb-4 drop-shadow-md"
        >
          Budeme se brát
        </motion.p>
        <motion.h1 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="text-6xl md:text-8xl lg:text-9xl font-bold text-white mb-6 drop-shadow-lg tracking-wider"
        >
          {weddingData.bride} <span className="font-script text-[var(--color-gold)]">&</span> {weddingData.groom}
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="text-xl md:text-2xl text-white uppercase tracking-[0.3em] mb-12 drop-shadow-md"
        >
          {weddingData.dateDisplay} | {weddingData.location}
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="flex justify-center gap-4 md:gap-8 text-white"
        >
          {[
            { label: 'Dní', value: timeLeft.days },
            { label: 'Hodin', value: timeLeft.hours },
            { label: 'Minut', value: timeLeft.minutes },
            { label: 'Vteřin', value: timeLeft.seconds }
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center">
              <div className="w-16 h-16 md:w-24 md:h-24 rounded-full border border-white/30 backdrop-blur-sm bg-white/10 flex items-center justify-center mb-2">
                <span className="text-2xl md:text-4xl font-light">{item.value}</span>
              </div>
              <span className="text-xs md:text-sm uppercase tracking-widest">{item.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
      
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 z-20 text-white"
      >
        <ChevronDown className="w-8 h-8 opacity-70" />
      </motion.div>
    </section>
  );
};

const Invitation = () => (
  <section className="py-24 px-4 bg-[var(--color-cream)]" id="invitation">
    <div className="max-w-4xl mx-auto text-center">
      <FadeIn>
        <SectionTitle title={weddingData.invitation.title} subtitle="Srdečně Vás zveme" />
        <div className="flex flex-col md:flex-row items-center gap-12 mt-12">
          <div className="md:w-1/2">
            <img 
              src={weddingData.invitation.image} 
              alt="Tereza a Štěpán" 
              className="rounded-t-full rounded-b-md shadow-xl w-full max-w-sm mx-auto object-cover aspect-[3/4]"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="md:w-1/2 text-left">
            <p className="text-xl md:text-2xl leading-relaxed text-[var(--color-navy)]/80 font-light">
              {weddingData.invitation.text}
            </p>
            <div className="mt-8">
              <p className="font-script text-4xl text-[var(--color-gold)]">Těšíme se na Vás!</p>
              <p className="mt-2 text-lg font-medium text-[var(--color-navy)]">Terka & Štěpán</p>
            </div>
          </div>
        </div>
      </FadeIn>
    </div>
  </section>
);

const WeekendOverview = () => (
  <section className="py-24 px-4 bg-[var(--color-cream-dark)]" id="weekend">
    <div className="max-w-5xl mx-auto">
      <FadeIn>
        <SectionTitle title="Svatební víkend" subtitle="4 dny společně" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {weddingData.weekend.map((day, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="bg-[var(--color-cream)] p-8 rounded-xl shadow-sm border border-[var(--color-gold-light)]/30 h-full flex flex-col items-center text-center hover:shadow-md transition-shadow">
                <Calendar className="w-8 h-8 text-[var(--color-gold)] mb-4" />
                <h3 className="text-xl font-bold text-[var(--color-navy)] mb-1">{day.day}</h3>
                <h4 className="text-lg font-medium text-[var(--color-leaf)] mb-4">{day.title}</h4>
                <p className="text-[var(--color-navy)]/70 text-sm">{day.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </FadeIn>
    </div>
  </section>
);

const WhyMalyOslov = () => (
  <section className="py-24 px-4 bg-[var(--color-cream)]" id="maly-oslov">
    <div className="max-w-5xl mx-auto">
      <FadeIn>
        <div className="flex flex-col md:flex-row-reverse items-center gap-12">
          <div className="md:w-1/2">
            <img 
              src={weddingData.whyMalyOslov.image} 
              alt="Malý Oslov" 
              className="rounded-xl shadow-lg w-full object-cover aspect-square"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="md:w-1/2 text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-semibold text-[var(--color-navy)] mb-6">
              {weddingData.whyMalyOslov.title}
            </h2>
            <p className="text-lg leading-relaxed text-[var(--color-navy)]/80">
              {weddingData.whyMalyOslov.text}
            </p>
          </div>
        </div>
      </FadeIn>
    </div>
  </section>
);

const HeartPlaces = () => (
  <section className="py-24 px-4 bg-[var(--color-navy)] text-white" id="places">
    <div className="max-w-5xl mx-auto">
      <FadeIn>
        <div className="text-center mb-16">
          <p className="font-script text-3xl md:text-4xl text-[var(--color-gold)] mb-2">Náš příběh</p>
          <h2 className="text-4xl md:text-5xl font-semibold">Tři srdeční místa</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          <div className="hidden md:block absolute top-12 left-1/6 right-1/6 h-px bg-[var(--color-gold)]/30 z-0" />
          {weddingData.places.map((place, i) => (
            <FadeIn key={i} delay={i * 0.2}>
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="w-24 h-24 rounded-full bg-[var(--color-cream)] flex items-center justify-center mb-6 shadow-lg border-4 border-[var(--color-navy)]">
                  <MapPin className="w-10 h-10 text-[var(--color-gold)]" />
                </div>
                <h3 className="text-2xl font-bold text-[var(--color-gold-light)] mb-3">{place.name}</h3>
                <p className="text-white/80 leading-relaxed px-4">{place.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </FadeIn>
    </div>
  </section>
);

const Program = () => {
  const getIcon = (title: string) => {
    const t = title.toLowerCase();
    if (t.includes('příjezd')) return <MapPin className="w-5 h-5" />;
    if (t.includes('obřad')) return <Heart className="w-5 h-5" />;
    if (t.includes('focení')) return <Camera className="w-5 h-5" />;
    if (t.includes('oběd') || t.includes('raut')) return <Utensils className="w-5 h-5" />;
    if (t.includes('dort')) return <CakeSlice className="w-5 h-5" />;
    if (t.includes('tanec') || t.includes('párty')) return <Music className="w-5 h-5" />;
    if (t.includes('kyticí') || t.includes('hry')) return <PartyPopper className="w-5 h-5" />;
    return <Clock className="w-5 h-5" />;
  };

  return (
    <section className="py-24 px-4 bg-[var(--color-cream)]" id="program">
      <div className="max-w-3xl mx-auto">
        <FadeIn>
          <SectionTitle title="Harmonogram" subtitle="Pondělí 6. září" />
          <div className="mt-16 relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-[var(--color-gold)]/30 transform md:-translate-x-1/2" />
            
            {weddingData.program.map((item, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className={`relative flex items-center justify-between mb-8 md:mb-12 ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                  <div className="hidden md:block w-5/12" />
                  
                  <div className="absolute left-4 md:left-1/2 w-10 h-10 rounded-full bg-[var(--color-cream)] border-2 border-[var(--color-gold)] flex items-center justify-center transform -translate-x-1/2 z-10 text-[var(--color-gold)]">
                    {getIcon(item.title)}
                  </div>
                  
                  <div className={`w-full pl-16 md:pl-0 md:w-5/12 ${i % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-[var(--color-cream-dark)] hover:shadow-md transition-shadow">
                      <span className="font-sans font-bold text-[var(--color-gold)] text-lg mb-1 block">{item.time}</span>
                      <h3 className="text-xl font-bold text-[var(--color-navy)] mb-2">{item.title}</h3>
                      <p className="text-[var(--color-navy)]/70 text-sm">{item.desc}</p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

const DressCode = () => (
  <section className="py-24 px-4 bg-[var(--color-cream-dark)]" id="dresscode">
    <div className="max-w-4xl mx-auto text-center">
      <FadeIn>
        <SectionTitle title={weddingData.dresscode.title} subtitle="Podzimní paleta" />
        <p className="text-lg md:text-xl text-[var(--color-navy)]/80 max-w-2xl mx-auto mb-12">
          {weddingData.dresscode.text}
        </p>
        <div className="flex flex-wrap justify-center gap-6 md:gap-12">
          {weddingData.dresscode.colors.map((color, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="flex flex-col items-center">
                <div 
                  className="w-20 h-20 md:w-24 md:h-24 rounded-full shadow-md mb-4 border-4 border-white"
                  style={{ backgroundColor: color.hex }}
                />
                <span className="font-sans font-medium text-sm uppercase tracking-wider text-[var(--color-navy)]">
                  {color.name}
                </span>
              </div>
            </FadeIn>
          ))}
        </div>
      </FadeIn>
    </div>
  </section>
);

const Gallery = () => (
  <section className="py-24 px-4 bg-[var(--color-cream)]" id="gallery">
    <div className="max-w-6xl mx-auto">
      <FadeIn>
        <SectionTitle title="Společné chvíle" subtitle="Fotogalerie" />
        <SharedGallery />
      </FadeIn>
    </div>
  </section>
);

const Gifts = () => (
  <section className="py-24 px-4 bg-white" id="gifts">
    <div className="max-w-3xl mx-auto text-center">
      <FadeIn>
        <SectionTitle title={weddingData.gifts.title} subtitle="Svatební cesta" />
        <p className="text-lg text-[var(--color-navy)]/80 font-sans leading-relaxed mb-12">
          {weddingData.gifts.text}
        </p>
        <div className="bg-[var(--color-cream)] p-8 rounded-2xl shadow-sm border border-[var(--color-gold-light)]/30 inline-block">
          <img 
            src={weddingData.gifts.qrCode} 
            alt="QR Kód pro příspěvek na svatební cestu" 
            className="w-48 h-48 mx-auto rounded-lg mb-4"
          />
          <p className="font-sans text-[var(--color-navy)] font-medium">Děkujeme!</p>
        </div>
      </FadeIn>
    </div>
  </section>
);

const PackingList = () => {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  
  const toggleItem = (id: string) => {
    setCheckedItems(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const totalItems = weddingData.packingList.length;
  const checkedCount = Object.values(checkedItems).filter(Boolean).length;
  const progress = totalItems === 0 ? 0 : (checkedCount / totalItems) * 100;

  return (
    <section className="py-24 px-4 bg-[var(--color-cream-dark)]" id="packing">
      <div className="max-w-3xl mx-auto">
        <FadeIn>
          <SectionTitle title="Co si zabalit?" subtitle="Checklist pro hosty" />
          
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-[var(--color-gold-light)]/30 mb-8">
            <div className="space-y-4 font-sans">
              {weddingData.packingList.map((item) => (
                <label key={item.id} className="flex items-center gap-4 cursor-pointer group">
                  <input 
                    type="checkbox" 
                    className="hidden" 
                    checked={!!checkedItems[item.id]} 
                    onChange={() => toggleItem(item.id)} 
                  />
                  <div className={`w-6 h-6 rounded border-2 flex items-center justify-center transition-colors ${checkedItems[item.id] ? 'bg-[var(--color-gold)] border-[var(--color-gold)]' : 'border-[var(--color-navy)]/30 group-hover:border-[var(--color-gold)]'}`}>
                    {checkedItems[item.id] && <span className="text-white text-sm">✓</span>}
                  </div>
                  <span className={`text-lg transition-colors ${checkedItems[item.id] ? 'text-[var(--color-navy)]/50 line-through' : 'text-[var(--color-navy)]'}`}>
                    {item.label}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div className="text-center">
            <p className="font-sans text-[var(--color-navy)] font-medium mb-4">
              Jste připraveni na {Math.round(progress)} %!
            </p>
            <div className="relative h-12 w-full bg-white rounded-full overflow-hidden shadow-inner border border-[var(--color-navy)]/10">
              <div 
                className="absolute top-0 left-0 h-full bg-[var(--color-gold)]/20 transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
              />
              <div 
                className="absolute top-1/2 -translate-y-1/2 transition-all duration-500 ease-out text-2xl"
                style={{ left: `calc(${progress}% - 1.5rem)` }}
              >
                👰🤵
              </div>
              <div className="absolute top-1/2 right-4 -translate-y-1/2 text-2xl opacity-50">
                💒
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

const SpotifyPlaylist = () => (
  <section className="py-24 px-4 bg-[var(--color-navy)] text-white" id="spotify">
    <div className="max-w-3xl mx-auto text-center">
      <FadeIn>
        <SectionTitle title={weddingData.spotify.title} subtitle="Playlist" />
        <p className="text-lg text-white/80 font-sans leading-relaxed mb-12">
          {weddingData.spotify.text}
        </p>
        <div className="w-full max-w-2xl mx-auto">
          <iframe 
            style={{ borderRadius: '12px' }} 
            src={weddingData.spotify.embedUrl} 
            width="100%" 
            height="352" 
            frameBorder="0" 
            allowFullScreen={false} 
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
            loading="lazy"
          ></iframe>
        </div>
      </FadeIn>
    </div>
  </section>
);

const RSVP = () => {
  const [participateGame, setParticipateGame] = useState<string>('');
  const [team, setTeam] = useState<string>('');
  const [name, setName] = useState('');
  const [attendance, setAttendance] = useState('yes');
  const [diet, setDiet] = useState('');
  const [song, setSong] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Prosím, vyplňte své jméno.');
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      await addDoc(collection(db, 'rsvps'), {
        name: name.trim(),
        attendance,
        diet: diet.trim(),
        song: song.trim(),
        game: participateGame,
        team: participateGame === 'yes' ? team : '',
        message: message.trim(),
        createdAt: serverTimestamp()
      });
      setIsSuccess(true);
    } catch (err: any) {
      console.error('Error submitting RSVP:', err);
      setError('Něco se pokazilo. Zkuste to prosím znovu.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <section className="py-24 px-4 bg-[var(--color-navy)] text-white" id="rsvp">
        <div className="max-w-3xl mx-auto text-center">
          <FadeIn>
            <div className="bg-white/5 p-8 md:p-12 rounded-2xl backdrop-blur-sm border border-[var(--color-gold)]/50">
              <PartyPopper className="w-16 h-16 text-[var(--color-gold)] mx-auto mb-6" />
              <h2 className="text-3xl md:text-4xl font-semibold mb-4">Děkujeme za potvrzení!</h2>
              <p className="text-lg text-white/80 font-sans">
                Vaše odpověď byla úspěšně odeslána. Moc se na vás těšíme!
              </p>
            </div>
          </FadeIn>
        </div>
      </section>
    );
  }

  return (
    <section className="py-24 px-4 bg-[var(--color-navy)] text-white" id="rsvp">
      <div className="max-w-3xl mx-auto">
        <FadeIn>
          <div className="text-center mb-12">
            <p className="font-script text-3xl md:text-4xl text-[var(--color-gold)] mb-2">Potvrzení účasti</p>
            <h2 className="text-4xl md:text-5xl font-semibold">RSVP</h2>
            <p className="mt-4 text-white/80">Prosíme o potvrzení účasti do 30. června 2027.</p>
          </div>
          
          <form onSubmit={handleSubmit} className="bg-white/5 p-8 md:p-12 rounded-2xl backdrop-blur-sm border border-white/10 font-sans">
            {error && (
              <div className="bg-red-500/20 border border-red-500/50 text-red-200 px-4 py-3 rounded-lg mb-6">
                {error}
              </div>
            )}
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium mb-2 text-[var(--color-gold-light)]">Jméno a příjmení *</label>
                <input 
                  type="text" 
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[var(--color-gold)] transition-colors" 
                  placeholder="Jan Novák" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-[var(--color-gold-light)]">Účast *</label>
                <select 
                  value={attendance}
                  onChange={(e) => setAttendance(e.target.value)}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[var(--color-gold)] transition-colors appearance-none"
                >
                  <option value="yes" className="text-black">S radostí přijdu</option>
                  <option value="no" className="text-black">Bohužel se nezúčastním</option>
                </select>
              </div>
            </div>
            
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2 text-[var(--color-gold-light)]">Speciální dieta / Alergie</label>
              <input 
                type="text" 
                value={diet}
                onChange={(e) => setDiet(e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[var(--color-gold)] transition-colors" 
                placeholder="Např. vegetarián, bez lepku..." 
              />
            </div>
            
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2 text-[var(--color-gold-light)]">Písnička na parket</label>
              <input 
                type="text" 
                value={song}
                onChange={(e) => setSong(e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[var(--color-gold)] transition-colors" 
                placeholder="Interpret - Název písně" 
              />
            </div>

            <div className="mb-6 p-6 bg-white/5 border border-white/10 rounded-xl">
              <label className="block text-sm font-medium mb-4 text-[var(--color-gold-light)]">Zapojíte se do odpolední soutěže "Tým ženich vs. Tým nevěsta"?</label>
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="radio" name="game" value="yes" checked={participateGame === 'yes'} onChange={() => setParticipateGame('yes')} className="accent-[var(--color-gold)] w-4 h-4" />
                  <span>Ano, jasně!</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="radio" name="game" value="no" checked={participateGame === 'no'} onChange={() => setParticipateGame('no')} className="accent-[var(--color-gold)] w-4 h-4" />
                  <span>Raději budu fandit</span>
                </label>
              </div>

              {participateGame === 'yes' && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="mt-6 pt-6 border-t border-white/10">
                  <label className="block text-sm font-medium mb-4 text-[var(--color-gold-light)]">Za jaký tým budete hrát?</label>
                  <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input type="radio" name="team" value="groom" checked={team === 'groom'} onChange={() => setTeam('groom')} className="accent-[var(--color-gold)] w-4 h-4" />
                      <span>Tým Ženich 🤵</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input type="radio" name="team" value="bride" checked={team === 'bride'} onChange={() => setTeam('bride')} className="accent-[var(--color-gold)] w-4 h-4" />
                      <span>Tým Nevěsta 👰</span>
                    </label>
                  </div>
                </motion.div>
              )}
            </div>
            
            <div className="mb-8">
              <label className="block text-sm font-medium mb-2 text-[var(--color-gold-light)]">Vzkaz pro nás (volitelné)</label>
              <textarea 
                rows={3} 
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[var(--color-gold)] transition-colors"
              ></textarea>
            </div>
            
            <button 
              type="submit" 
              disabled={isSubmitting}
              className="w-full bg-[var(--color-gold)] hover:bg-[var(--color-gold-light)] text-[var(--color-navy)] font-bold text-lg py-4 rounded-lg transition-colors shadow-lg disabled:opacity-70"
            >
              {isSubmitting ? 'Odesílám...' : 'Odeslat potvrzení'}
            </button>
          </form>
        </FadeIn>
      </div>
    </section>
  );
};

const AdminRSVPs = () => {
  const [rsvps, setRsvps] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRSVPs = async () => {
      try {
        const q = query(collection(db, 'rsvps'), orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);
        const rsvpData = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setRsvps(rsvpData);
      } catch (error) {
        console.error("Error fetching RSVPs:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchRSVPs();
  }, []);

  if (loading) return <div className="text-center py-8">Načítám RSVP...</div>;

  return (
    <section className="py-24 px-4 bg-white" id="admin-rsvps">
      <div className="max-w-6xl mx-auto">
        <SectionTitle title="Přehled RSVP" subtitle="Administrace" />
        
        <div className="overflow-x-auto bg-white rounded-xl shadow-sm border border-gray-200">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-sm font-medium text-gray-500 uppercase tracking-wider">
                <th className="p-4">Jméno</th>
                <th className="p-4">Účast</th>
                <th className="p-4">Dieta</th>
                <th className="p-4">Písnička</th>
                <th className="p-4">Hra</th>
                <th className="p-4">Tým</th>
                <th className="p-4">Vzkaz</th>
              </tr>
            </thead>
            <tbody className="text-sm text-gray-700 divide-y divide-gray-200">
              {rsvps.map((rsvp) => (
                <tr key={rsvp.id} className="hover:bg-gray-50">
                  <td className="p-4 font-medium text-gray-900">{rsvp.name}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${rsvp.attendance === 'yes' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                      {rsvp.attendance === 'yes' ? 'Ano' : 'Ne'}
                    </span>
                  </td>
                  <td className="p-4">{rsvp.diet || '-'}</td>
                  <td className="p-4">{rsvp.song || '-'}</td>
                  <td className="p-4">{rsvp.game === 'yes' ? 'Ano' : rsvp.game === 'no' ? 'Ne' : '-'}</td>
                  <td className="p-4">{rsvp.team === 'groom' ? 'Ženich' : rsvp.team === 'bride' ? 'Nevěsta' : '-'}</td>
                  <td className="p-4 max-w-xs truncate" title={rsvp.message}>{rsvp.message || '-'}</td>
                </tr>
              ))}
              {rsvps.length === 0 && (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-gray-500">Zatím žádná potvrzení.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 px-4 bg-[var(--color-cream-dark)]" id="faq">
      <div className="max-w-3xl mx-auto">
        <FadeIn>
          <SectionTitle title="Časté dotazy" subtitle="Užitečné informace" />
          
          <div className="bg-[var(--color-cream)] p-8 rounded-xl shadow-sm border border-[var(--color-gold-light)]/30 mb-12 text-center">
            <Info className="w-8 h-8 text-[var(--color-gold)] mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-[var(--color-navy)] mb-2">{weddingData.logistics.title}</h3>
            <p className="text-[var(--color-navy)]/80 mb-6">{weddingData.logistics.text}</p>
            <div className="w-full h-64 rounded-lg overflow-hidden shadow-sm">
              <iframe 
                src="https://maps.google.com/maps?q=Malý%20Oslov,%20Písecko&t=&z=13&ie=UTF8&iwloc=&output=embed" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Mapa Malý Oslov"
              ></iframe>
            </div>
          </div>

          <div className="space-y-4 font-sans">
            {weddingData.faq.map((faq, i) => (
              <div 
                key={i} 
                className="bg-white rounded-lg shadow-sm border border-[var(--color-cream-dark)] overflow-hidden"
              >
                <button 
                  className="w-full px-6 py-4 text-left flex justify-between items-center focus:outline-none"
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                >
                  <span className="font-semibold text-[var(--color-navy)] text-lg">{faq.q}</span>
                  {openIndex === i ? 
                    <ChevronUp className="w-5 h-5 text-[var(--color-gold)]" /> : 
                    <ChevronDown className="w-5 h-5 text-[var(--color-gold)]" />
                  }
                </button>
                
                <motion.div 
                  initial={false}
                  animate={{ height: openIndex === i ? 'auto' : 0, opacity: openIndex === i ? 1 : 0 }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-4 text-[var(--color-navy)]/70">
                    {faq.a}
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="bg-[var(--color-navy)] text-white py-12 text-center border-t border-white/10">
    <div className="max-w-4xl mx-auto px-4">
      <p className="font-script text-4xl text-[var(--color-gold)] mb-4">Tereza & Štěpán</p>
      <p className="text-white/60 font-sans text-sm uppercase tracking-widest mb-8">{weddingData.dateDisplay}</p>
      <div className="flex justify-center gap-4 text-white/40 font-sans text-xs">
        <p>© 2027 Všechna práva vyhrazena.</p>
        <p>•</p>
        <p>Vytvořeno s láskou.</p>
      </div>
    </div>
  </footer>
);

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-6xl mx-auto px-4 flex justify-between items-center">
        <div className={`font-script text-2xl md:text-3xl font-bold cursor-pointer transition-colors ${scrolled ? 'text-[var(--color-navy)]' : 'text-white drop-shadow-md'}`} onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
          T & Š
        </div>
        <div className="hidden md:flex gap-8 font-sans text-sm uppercase tracking-widest font-medium">
          {['Program', 'Místo', 'Dresscode', 'RSVP'].map((item) => (
            <button 
              key={item}
              onClick={() => scrollTo(item.toLowerCase() === 'místo' ? 'maly-oslov' : item.toLowerCase())}
              className={`transition-colors hover:text-[var(--color-gold)] ${scrolled ? 'text-[var(--color-navy)]' : 'text-white drop-shadow-md'}`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default function App() {
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user && user.email === 'tereza.kropackova@davame.com') {
        setIsAdmin(true);
      } else {
        setIsAdmin(false);
      }
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="min-h-screen font-serif selection:bg-[var(--color-gold)] selection:text-white">
      <Navbar />
      <Hero />
      <Invitation />
      <WeekendOverview />
      <WhyMalyOslov />
      <HeartPlaces />
      <DressCode />
      <Program />
      <PackingList />
      <Gallery />
      <Gifts />
      <FAQ />
      <RSVP />
      <SpotifyPlaylist />
      {isAdmin && <AdminRSVPs />}
      <Footer />
    </div>
  );
}

