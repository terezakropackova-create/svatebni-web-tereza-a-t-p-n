export const weddingData = {
  // Základní informace
  bride: "Tereza",
  groom: "Štěpán",
  date: "2027-09-06T11:30:00", // Datum obřadu pro odpočet
  dateDisplay: "5.–8. září 2027",
  location: "Malý Oslov, Písecko",
  
  // Hlavní obrázek (Hero)
  heroImage: "https://i.postimg.cc/BtNVqrsR/akvarel.jpg",
  
  // Pozvánka
  invitation: {
    title: "Budeme se brát!",
    text: "S radostí Vám oznamujeme, že si po letech společných dobrodružství řekneme své ANO. Budeme moc rádi, když tento výjimečný víkend strávíte s námi na místě, které nám přirostlo k srdci.",
    image: "https://i.postimg.cc/xqg40wnn/stepanek-a-ja-laska-krasna.jpg"
  },
  
  // Víkendový přehled (4 dny)
  weekend: [
    { day: "Neděle 5. 9.", title: "Přípravy", desc: "Příjezd, přípravy na místě spolu s kamarády a ladění detailů." },
    { day: "Pondělí 6. 9.", title: "Svatební den", desc: "Náš velký den plný lásky, dobrého jídla a zábavy." },
    { day: "Úterý 7. 9.", title: "Relax a výlety", desc: "Užijeme si místo a okolí areálu, možná menší výlet nebo lodičky. Večer společný úklid." },
    { day: "Středa 8. 9.", title: "Odjezd", desc: "Předání areálu a odjezd domů s hromadou vzpomínek." }
  ],
  
  // Proč Malý Oslov?
  whyMalyOslov: {
    title: "Proč zrovna Malý Oslov?",
    text: "Tohle místo nás okouzlilo svou klidnou atmosférou uprostřed přírody, přímo u vody. Je to přesně ten kousek světa, kde se cítíme dobře, a kde si dokážeme představit oslavit náš velký den se všemi, které máme rádi. Navíc nám umožňuje strávit s vámi ne jeden, ale hned několik dní!",
    image: "https://i.postimg.cc/Y956WbbY/509751960-(1).jpg"
  },
  
  // 3 Srdeční místa
  places: [
    { name: "Horní Bradlo", desc: "Místo, kde to všechno začalo. Naše první společné chvíle a jiskra, která zažehla náš příběh." },
    { name: "Könkämäeno", desc: "Naše severské dobrodružství, které se stalo nezapomenutelným. Právě tady mě Štěpán požádal o ruku!" },
    { name: "Malý Oslov", desc: "Místo, kde si řekneme své ANO a oslavíme naši lásku s vámi." }
  ],
  
  // Program svatebního dne (Pondělí 6. 9.)
  program: [
    { time: "10:00", title: "Příjezd hostů", desc: "Ubytování a sklenička na přivítanou." },
    { time: "11:15", title: "First look", desc: "Naše první setkání ve svatebním před samotným obřadem." },
    { time: "11:30", title: "Svatební obřad", desc: "Obřad s našimi vlastními sliby za doprovodu violoncella." },
    { time: "12:30", title: "Společné focení", desc: "Vyfotíme se se všemi svatebčany, ať máme památku." },
    { time: "13:00", title: "Svatební oběd", desc: "Společný oběd a přípitky tatínků a svědků." },
    { time: "14:30", title: "Krájení dortu", desc: "Sladká tečka a káva." },
    { time: "15:00", title: "Odpolední aktivity", desc: "Volná zábava, plnění úkolů po areálu a focení novomanželů." },
    { time: "17:00", title: "Hod kyticí a hry", desc: "Netradiční hod kyticí a souboj týmů nevěsty a ženicha." },
    { time: "19:00", title: "Večerní raut", desc: "Bohatý večerní raut pro doplnění energie." },
    { time: "20:00", title: "První tanec", desc: "První novomanželský tanec s prskavkami a začátek párty s DJ." }
  ],
  
  // Dress code
  dresscode: {
    title: "Dress Code",
    text: "Budeme rádi, když se s námi sladíte do podzimních přírodních tónů. Nejdůležitější ale je, abyste se cítili pohodlně!",
    colors: [
      { name: "Krémová", hex: "#fdfbf7" },
      { name: "Zlatá", hex: "#c5a059" },
      { name: "Listová zeleň", hex: "#4a5d23" },
      { name: "Námořní modrá", hex: "#1a2c42" }
    ]
  },
  
  // Ubytování a logistika
  logistics: {
    title: "Ubytování & Logistika",
    text: "Ubytování je zajištěno přímo v areálu Malý Oslov pro všechny potvrzené hosty. Nemusíte se tedy bát, že byste po párty museli někam přejíždět. Parkování je možné přímo u areálu."
  },
  
  // Svatební dary
  gifts: {
    title: "Svatební dary",
    text: "Největším darem pro nás je, že tento den strávíte s námi. Pokud byste nás přesto chtěli obdarovat, domácnost už máme vybavenou, a tak nám největší radost udělá jakýkoliv finanční příspěvek na naši vysněnou svatební cestu.",
    qrCode: "https://i.postimg.cc/k4W0Hq57/qr-placeholder.png" // Placeholder, user will replace
  },

  // Co si zabalit (Checklist)
  packingList: [
    { id: "clothes", label: "Pohodlné oblečení na večer (může být chladněji)" },
    { id: "swimsuit", label: "Plavky (areál je přímo u vody a má bazén!)" },
    { id: "towel", label: "Ručník k vodě" },
    { id: "shoes", label: "Pohodlné boty na tancování i do přírody" },
    { id: "flashlight", label: "Baterka nebo čelovka na noční návraty do chatky" },
    { id: "repellent", label: "Repelent proti komárům" },
    { id: "hangover", label: "Něco na ranní bolehlav (pro jistotu)" }
  ],

  // Spotify Playlist
  spotify: {
    title: "Nalaďte se na naši vlnu",
    text: "Zatímco se těšíte na svatbu, můžete si pustit náš společný playlist. A nezapomeňte nám do RSVP připsat vaši oblíbenou písničku, ať ji můžeme přidat!",
    embedUrl: "https://open.spotify.com/embed/playlist/37i9dQZF1DX4sWSpwq3LiO?utm_source=generator" // Placeholder playlist
  },
  
  // Galerie fotek
  gallery: [
    "https://i.postimg.cc/G9z5cWd1/Whats-App-Image-2026-03-18-at-23-51-58.jpg",
    "https://i.postimg.cc/YvNg7HBz/IMG-0853.avif",
    "https://i.postimg.cc/k2N8CmPS/IMG-4420.avif",
    "https://i.postimg.cc/mP3M4sWc/IMG-5888.avif",
    "https://i.postimg.cc/8s3LB4b4/IMG-9901.jpg"
  ],
  
  // FAQ
  faq: [
    { q: "Kde přesně se svatba koná?", a: "V rekreačním areálu Malý Oslov na Písecku. Přesnou adresu a mapku vám ještě zašleme." },
    { q: "Co svatební dary?", a: "Největším darem pro nás bude, když tento den strávíte s námi. Pokud byste nás přece jen chtěli obdarovat, budeme rádi za finanční příspěvek na naši svatební cestu." },
    { q: "Mohu vzít děti/psa?", a: "Milujeme děti i zvířata! Dejte nám prosím vědět v RSVP formuláři, abychom s nimi počítali a připravili pro ně zázemí." },
    { q: "Jaké bude jídlo?", a: "Oběd bude servírovaný (všichni stejné jídlo), večer pak bude připraven bohatý raut. Pokud máte nějaké diety nebo alergie, napište nám to do RSVP." }
  ]
};
