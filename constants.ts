/* ─────────────────────────────────────────
   lib/constants.ts
   All site content managed from one place.
   ───────────────────────────────────────── */

export const SITE = {
  name:        'Neksus Dijital',
  shortName:   'Neksus',
  domain:      'neksusdijital.com',
  url:         'https://neksusdijital.com',
  email:       'info@neksusdijital.com',
  phone:       '0537 339 87 17',
  phoneHref:   'tel:+905373398717',
  whatsapp:    'https://wa.me/905373398717?text=Merhaba%2C%20bilgi%20almak%20istiyorum.',
  address: {
    line1: 'Kızılırmak Mah. 1443 Cd. 1071 Plaza No:25B/8',
    line2: 'Çukurambar - Çankaya / Ankara',
    full:  'Kızılırmak Mah. 1443 Cd. 1071 Plaza No:25B/8, Çukurambar - Çankaya / Ankara',
  },
  tagline: 'Yazılım • Web Tasarım • Dijital Reklam • Telekomünikasyon',
  description:
    'Yazılım geliştirme, web tasarım, mobil uygulama, dijital reklam ve SEO çözümleriyle işletmenizi dijitalde büyütüyoruz.',
  year: 2026,
}

/* ─── Navigation ─── */
export const NAV_LINKS = [
  { label: 'Hizmetler',  href: '#hizmetler' },
  { label: 'Neden Biz',  href: '#neden-biz' },
  { label: 'Süreç',      href: '#surec'     },
  { label: 'İletişim',   href: '#iletisim'  },
]

/* ─── Services ─── */
export const SERVICES = [
  {
    icon: '🌐',
    title: 'Web Tasarım',
    desc:  'Dönüşüm odaklı, hızlı yüklenen ve SEO uyumlu kurumsal web siteleri tasarlıyoruz. Siteniz 7/24 en iyi satış temsilcinizdir.',
    tags:  ['UI/UX', 'SEO', 'CMS'],
  },
  {
    icon: '⚙️',
    title: 'Özel Yazılım Geliştirme',
    desc:  'İşletmenize özel, ölçeklenebilir ve güvenli yazılım çözümleri geliştiriyoruz. Hazır paketlerin çözemediği sorunlara çözüm üretiyoruz.',
    tags:  ['Full-Stack', 'API', 'Cloud'],
  },
  {
    icon: '📱',
    title: 'Mobil Uygulama',
    desc:  'iOS ve Android platformlarında yüksek performanslı, kullanıcı dostu mobil uygulamalar geliştiriyoruz.',
    tags:  ['iOS', 'Android', 'React Native'],
  },
  {
    icon: '📢',
    title: 'Dijital Reklam Yönetimi',
    desc:  'Google Ads ve sosyal medya reklamlarını ROI odaklı yönetiyoruz. Her bütçenin nereye gittiğini şeffaf raporlarla paylaşıyoruz.',
    tags:  ['Google Ads', 'Meta', 'Analytics'],
  },
  {
    icon: '🔍',
    title: 'SEO Optimizasyonu',
    desc:  'Teknik SEO, içerik stratejisi ve backlink çalışmalarıyla arama motorlarında sürdürülebilir görünürlük sağlıyoruz.',
    tags:  ['Teknik SEO', 'İçerik', 'Backlink'],
  },
  {
    icon: '📣',
    title: 'Sosyal Medya Yönetimi',
    desc:  'Stratejik içerik planlaması ve topluluk yönetimiyle markanızın dijital sesini güçlendiriyoruz.',
    tags:  ['İçerik', 'Strateji', 'Topluluk'],
  },
  {
    icon: '📡',
    title: 'Telekomünikasyon Çözümleri',
    desc:  'IP telefon, PBX ve çağrı merkezi altyapısıyla işletmenizin iletişim sistemini modernleştiriyoruz.',
    tags:  ['VoIP', 'PBX', 'Çağrı Merkezi'],
  },
  {
    icon: '🧭',
    title: 'Dijital Danışmanlık',
    desc:  'İşletmenizin dijital dönüşüm yol haritasını birlikte çiziyoruz. Strateji, analiz ve uygulama desteği sunuyoruz.',
    tags:  ['Strateji', 'Analiz', 'Dönüşüm'],
  },
] as const

/* ─── Why us ─── */
export const WHY_US = [
  {
    icon: '⚡',
    title: 'Modern Teknolojiler',
    desc:  'Next.js, React Native, Laravel ve AI araçlarıyla sektörün en güncel teknolojilerini kullanıyoruz.',
  },
  {
    icon: '🚀',
    title: 'Hızlı Teslimat',
    desc:  'Çevik geliştirme süreciyle net takvimler belirliyoruz ve söz verdiğimiz tarihte teslim ediyoruz.',
  },
  {
    icon: '📐',
    title: 'Ölçeklenebilir Altyapı',
    desc:  'Büyümenize paralel gelişen, yüksek trafiğe ve kurumsal ölçeğe hazır sistemler kuruyoruz.',
  },
  {
    icon: '🛡️',
    title: '7/24 Destek',
    desc:  'Canlıya alma sonrasında da yanınızdayız. Teknik destek ve bakım hizmetleri kesintisiz devam eder.',
  },
  {
    icon: '👁️',
    title: 'Şeffaf Süreç Yönetimi',
    desc:  'Projenizin her aşamasını anlık takip edebilirsiniz. Sürpriz maliyet veya belirsiz takvim yoktur.',
  },
  {
    icon: '🎯',
    title: 'Sonuç Odaklı Yaklaşım',
    desc:  'Güzel görünüm değil, ölçülebilir büyüme hedefliyoruz. Her kararı verilerle ve metriklerle alıyoruz.',
  },
] as const

/* ─── Process steps ─── */
export const PROCESS_STEPS = [
  {
    num:   '01',
    title: 'Analiz',
    desc:  'Hedeflerinizi, rakiplerinizi ve mevcut durumu derinlemesine analiz ediyoruz. İhtiyaç haritası çıkarıyoruz.',
  },
  {
    num:   '02',
    title: 'Planlama',
    desc:  'Kapsam, takvim ve bütçeyi netleştirerek projenin detaylı yol haritasını belirliyoruz.',
  },
  {
    num:   '03',
    title: 'Tasarım',
    desc:  'Kullanıcı deneyimi odaklı wireframe ve görsel tasarımları onayınıza sunuyoruz.',
  },
  {
    num:   '04',
    title: 'Geliştirme',
    desc:  'Temiz, güvenli ve ölçeklenebilir kod yazıyoruz. Her sprint sonunda ilerlemeyi birlikte görüyorsunuz.',
  },
  {
    num:   '05',
    title: 'Test',
    desc:  'Kapsamlı kalite testleri, performans ve güvenlik denetimleriyle teslimata hazırlık sağlıyoruz.',
  },
  {
    num:   '06',
    title: 'Yayına Alma',
    desc:  'Güvenli canlıya alma, SEO son kontrolleri ve lansman sonrası teknik destek süreci başlatılır.',
  },
] as const

/* ─── Service dropdown options for contact form ─── */
export const SERVICE_OPTIONS = [
  'Web Tasarım & Kurumsal Site',
  'Özel Yazılım Geliştirme',
  'Mobil Uygulama',
  'Dijital Reklam Yönetimi',
  'SEO Optimizasyonu',
  'Sosyal Medya Yönetimi',
  'Telekomünikasyon Çözümleri',
  'Dijital Danışmanlık',
  'Birden Fazla Hizmet',
] as const

/* ─── KVKK content ─── */
export const KVKK = {
  controller: 'Neksus Dijital Reklam, Yazılım, Telekomünikasyon ve Danışmanlık Hizmetleri',
  processedData: [
    'Ad Soyad',
    'Telefon Numarası',
    'E-posta Adresi',
    'Firma Bilgileri',
    'IP Adresi',
    'Mesaj İçerikleri',
    'Çerez Verileri',
  ],
  purposes: [
    'Teklif süreçlerinin yürütülmesi',
    'Müşteri ilişkilerinin yönetimi',
    'Hizmet sunumu ve teknik destek sağlanması',
    'Yasal yükümlülüklerin yerine getirilmesi',
    'Güvenlik ve performans iyileştirmeleri',
  ],
  rights: [
    'Kişisel verilerinizin işlenip işlenmediğini öğrenme',
    'İşlenmişse buna ilişkin bilgi talep etme',
    'Verilerin işlenme amacını öğrenme ve amacına uygun kullanılıp kullanılmadığını sorgulama',
    'Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri öğrenme',
    'Eksik veya yanlış işlenmişse düzeltilmesini talep etme',
    'Silinmesini veya yok edilmesini isteme',
    'Kanuna aykırı işlenmesi nedeniyle zarara uğramanız hâlinde giderilmesini talep etme',
  ],
}
