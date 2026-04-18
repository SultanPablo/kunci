# Technical Planning & Struktur Implementasi: Ahli Kunci Kupang

## 1. Tech Stack & Architecture
- **Framework**: Next.js (App Router) untuk Server-Side Rendering (SSR) dan Static Site Generation (SSG) demi performa & SEO.
- **Styling**: Tailwind CSS
- **Database, Auth & Backend**: Supabase (PostgreSQL)
- **UI Components**: custom Tailwind / Headless UI (misal: Radix UI atau Shadcn UI)
- **Deployment**: Vercel
- **SEO Handling**: `next/sitemap`, Meta Objects Next.js, dan JSON-LD (Schema Markup)

---

## 2. Struktur Folder & Routing (App Router)

```text
src/
├── app/
│   ├── (public)/
│   │   ├── page.tsx               # Landing Page Utama (Hero, Services, CTA, dll)
│   │   ├── layout.tsx             # Navbar & Footer
│   │   └── blog/
│   │       ├── page.tsx           # Halaman List Artikel Blog
│   │       └── [slug]/page.tsx    # Halaman Detail Artikel (SEO per artikel)
│   ├── admin/
│   │   ├── layout.tsx             # Admin Sidebar & Auth Guard (Midleware)
│   │   ├── login/page.tsx         # Login CMS
│   │   └── dashboard/
│   │       ├── page.tsx           # Dashboard Admin Stats
│   │       └── articles/          # CRUD Blog
│   │           ├── page.tsx       # Table Mode: List Artikel
│   │           ├── create/page.tsx
│   │           └── [id]/page.tsx  # Edit Mode
│   ├── sitemap.ts                 # Dynamic Sitemap generator
│   └── robots.txt                 # Robots generator
├── components/
│   ├── sections/                  # Komponen spesifik Landing Page
│   │   ├── Hero.tsx
│   │   ├── ServiceCard.tsx
│   │   ├── WhyChooseUs.tsx
│   │   ├── LocationMap.tsx
│   │   ├── FAQAccordion.tsx
│   │   └── CTASection.tsx
│   ├── ui/                        # Reusable Component (Navbar, Button, Card, Input)
│   └── SEO/
│       └── StructuredData.tsx     # Schema markup injector (JSON-LD)
├── lib/
│   ├── supabase/
│   │   ├── client.ts              # Supabase browser client
│   │   └── server.ts              # Supabase server actions / SSR client
│   └── utils.ts
└── types/
    └── database.types.ts          # Supabase TypeScript types
```

---

## 3. Database Schema (Supabase)

### Tabel `articles`

| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | uuid | Primary Key | Generated `uuid_generate_v4()` |
| `title` | text | Not Null | Judul artikel |
| `slug` | text | Unique, Not Null | URL ramah SEO (ex: `cara-duplikat`) |
| `content` | text | Not Null | Rich text (HTML/Markdown) dari editor |
| `meta_title` | text | Nullable | Khusus untuk tag `<title>` SEO |
| `meta_description`| text | Nullable | Khusus untuk tag `<meta name="description">`|
| `is_published` | boolean | Default `false` | Status tampil di web publik |
| `created_at` | timestamp | Default `now()` | Otomatis terisi saat insert |
| `updated_at` | timestamp | Default `now()` | Otomatis update via trigger |

*(Catatan: RLS Policies disetup agar Publik hanya bisa membaca row dengan `is_published = true`, sementara CRUD penuh hanya untuk Authenticated Admin).*

---

## 4. SEO Strategy & Schema Markup

### A. Dynamic Meta Tags
Implementasi menggunakan API `generateMetadata` dari Next.js:
- **Homepage Meta Title**: `Ahli Kunci Kupang Terbaik | Duplikat Kunci Mobil & Motor 24 Jam`
- **Homepage Meta Description**: `Layanan ahli kunci Kupang terdekat. Duplikat kunci rumah, motor, immobilizer, smartkey, keyless mobil. Panggilan 24 jam proses cepat <15 menit.`

### B. LocalBusiness Schema Markup (JSON-LD)
Di-inject pada `app/(public)/page.tsx`:

```json
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Ahli Kunci Kupang",
  "description": "Layanan ahli kunci panggilan 24 jam di Kupang untuk mobil, motor, rumah. Spesialis duplikat, immobilizer, smartkey, dan keyless.",
  "telephone": "+6281339424336",
  "priceRange": "$$",
  "address": [
    {
      "@type": "PostalAddress",
      "streetAddress": "Depan Ferrari Variasi Kupang",
      "addressLocality": "Kupang",
      "addressRegion": "NTT",
      "addressCountry": "ID"
    },
    {
      "@type": "PostalAddress",
      "streetAddress": "Belakang Pasar Oebobo",
      "addressLocality": "Kupang",
      "addressRegion": "NTT",
      "addressCountry": "ID"
    }
  ],
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      "opens": "09:00",
      "closes": "17:00",
      "description": "Lokasi: Depan Ferrari Variasi"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      "opens": "17:00",
      "closes": "23:59",
      "description": "Lokasi: Pasar Oebobo (Panggilan)"
    }
  ]
}
```

### C. FAQPage Schema
Di-inject otomatis berdasarkan data pada `FAQAccordion.tsx` untuk mengambil porsi "People Also Ask" di hasil pencarian Google.

---

## 5. Implementasi UI / UX Komponen

1. **Navbar**
   - *Sticky/Fixed top*, transparan ke warna solid saat di-scroll.
   - Tombol "Hubungi Sekarang" sangat menonjol (warna hijau WhatsApp).
2. **Hero Section**
   - *H1* tag wajib berada di sini. Headline tebal, subheadline memuat LSI Keyword (panggilan, semua jenis kunci).
   - Trust Badges di bawah tombol CTA (misal: ikon tameng untuk jaminan aman, ikon petir untuk cepat <15 menit).
3. **ServiceCard Grid**
   - Mobile: 2 kolom (`grid-cols-2`).
   - Desktop: 3/4 kolom (`md:grid-cols-3 lg:grid-cols-4`).
   - Elemen interaktif via hover effect kecil agar terasa premium. Menggunakan icon spesifik (kunci, mobil, remote).
4. **LocationMap**
   - 2 kartu info terpisah untuk 2 jadwal operasional (Siang & Malam).
   - Map View Embed ditaruh di sebelahnya, plus ada **Action Button (Navigate to Maps)**.
5. **FAQAccordion**
   - Dibuat model *accordion*/collapsible. Awal dilaunching hanya pertanyaan pertama yang terbuka.
6. **BlogCard**
   - Menampilkan thumbnail, H2 title artikel, kutipan singkat, dan tanggal. Layout responsif list/grid.

---

## 6. Admin Panel / CMS (Supabase)

- **Proteksi Admin**: Next.js Middleware route `/admin/*` yang akan memvalidasi session user Supabase. Jika tidak memiliki akses akan di-redirect ke `/admin/login`.
- **Rich Text Editor**: Menggunakan `Tiptap` atau `Quill` di frontend admin agar artikel tersimpan dalam format HTML.
- **Slug Generator**: Auto-populate *slug* dari judul artikel, digenerate realtime di sisi client admin sebelum commit ke database dengan `.replace(/\s+/g, '-').toLowerCase()`.

---

## 7. Breakdown Task Step-by-step

- **Tahap 1: Setup Lingkungan (Hari ke-1)**
  1. `npx create-next-app@latest` dengan App Router & Tailwind.
  2. Setup Supabase Project (Database, Auth, API Keys).
  3. Eksekusi SQL untuk inisialisasi tabel `articles`.
- **Tahap 2: Slicing UI Landing Page (Hari ke-2 - 3)**
  1. Build Navbar & Hero section responsif (Target load <2s dengan image optimization Next/Image).
  2. Build Services (Grid layout), Why Choose Us, Lokasi (Map Embed), dan FAQ.
  3. Build Footer & styling tombol sticky CTA mobile (bottom-right WA button).
- **Tahap 3: Implementasi Sistem Blog (Hari ke-4)**
  1. Build route `/blog` dan `/blog/[slug]`.
  2. Fetch Supabase Data dengan revalidasi cache agar load statis cepat (`next.js revalidate`).
- **Tahap 4: Supabase CMS / Admin Dashboard (Hari ke-5)**
  1. Auth flow Next.js Middleware & Supabase SSR.
  2. CRUD Antarmuka artikel dan integrasi Editor WYSIWYG.
- **Tahap 5: SEO, Schema & Deployment (Hari ke-6)**
  1. Setup Meta tag statik (Landing Page) & dinamis (Detail Blog).
  2. Tulis `sitemap.ts` untuk generate *sitemap.xml* otomatis berdasarkan URL blog aktif.
  3. Embed JSON-LD. Audit menggunakan Lighthouse (Target Skor: SEO 100, Performance >90).
  4. Deploy Vercel dengan *environment variables* Production.
