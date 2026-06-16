# Neksus Dijital — Web Sitesi

**Next.js 14 · TypeScript · Tailwind CSS · Framer Motion**

---

## 🚀 Hızlı Başlangıç

```bash
# 1. Repoyu klonla
git clone https://github.com/KULLANICI_ADI/neksus-dijital.git
cd neksus-dijital

# 2. Bağımlılıkları yükle
npm install

# 3. Ortam değişkenlerini ayarla
cp .env.example .env.local

# 4. Geliştirme sunucusunu başlat
npm run dev
```

`http://localhost:3000` adresini tarayıcıda açın.

---

## 📦 Komutlar

| Komut | Açıklama |
|---|---|
| `npm run dev` | Geliştirme sunucusunu başlatır |
| `npm run build` | Üretim build'i oluşturur |
| `npm run start` | Üretim sunucusunu başlatır |
| `npm run lint` | ESLint kontrolü yapar |

---

## 📁 Proje Yapısı

```
neksus-web/
├── app/
│   ├── layout.tsx          # Root layout — fontlar + SEO metadata
│   ├── page.tsx            # Ana sayfa (bölümleri birleştirir)
│   ├── globals.css         # Tailwind base + global stiller
│   ├── not-found.tsx       # 404 sayfası
│   ├── kvkk/page.tsx       # KVKK Aydınlatma Metni
│   ├── gizlilik/page.tsx   # Gizlilik Politikası
│   └── cerez/page.tsx      # Çerez Politikası
│
├── components/
│   ├── Navbar.tsx          # Sticky navigasyon + mobil menü
│   ├── Hero.tsx            # Hero bölümü + animasyonlar
│   ├── Services.tsx        # 8 hizmet kartı
│   ├── WhyUs.tsx           # 6 neden kartı
│   ├── Process.tsx         # 6 adımlı proje süreci
│   ├── Contact.tsx         # İletişim formu + KVKK onayı
│   ├── Footer.tsx          # Footer
│   ├── WhatsAppButton.tsx  # Sabit WhatsApp butonu
│   └── AnimatedSection.tsx # Scroll-reveal wrapper
│
├── lib/
│   └── constants.ts        # Tüm içerik — tek noktadan yönetim
│
├── .env.example            # Ortam değişkenleri şablonu
├── .gitignore
├── tailwind.config.ts
├── next.config.js
├── tsconfig.json
└── postcss.config.js
```

---

## ✏️ İçerik Güncelleme

Tüm site içeriği (iletişim bilgileri, hizmetler, süreç adımları, KVKK metinleri)
**`lib/constants.ts`** dosyasından yönetilir. Değişiklik için yalnızca bu dosyayı düzenleyin.

---

## 🌐 Deploy

### Vercel (Önerilen)

```bash
npm install -g vercel
vercel
```

Veya [vercel.com](https://vercel.com) üzerinden GitHub reposunu bağlayın — otomatik deploy aktif olur.

### Manuel Build

```bash
npm run build
npm run start
```

---

## 🛠 Teknoloji Yığını

| Teknoloji | Versiyon | Amaç |
|---|---|---|
| Next.js | 14.2.5 | App Router, SSR, SEO |
| TypeScript | 5.x | Tip güvenliği |
| Tailwind CSS | 3.x | Utility-first styling |
| Framer Motion | 11.x | Animasyonlar |
| Outfit | Google Fonts | Başlık fontu |
| Plus Jakarta Sans | Google Fonts | Metin fontu |

---

## 📄 Lisans

© 2026 Neksus Dijital. Tüm hakları saklıdır.
