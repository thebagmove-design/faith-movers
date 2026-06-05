# Faith Relocation & Moving Services — Website

A complete, professional one-page website + admin panel for Faith Relocation and Moving Services Singapore.

## 🏗️ Tech Stack
- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Lucide React** (icons)
- **localStorage** (data persistence — no database needed)

## 🚀 Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 🔐 Admin Panel

URL: `/admin`

**Credentials:**
- Username: `admin`
- Password: `FaithMove@2024!Secure`

**Features:**
- View all booking/quote requests
- Change status: Pending → Confirmed → Completed
- Search and filter bookings
- View full customer details
- WhatsApp customer directly
- Delete bookings
- Stats dashboard (total, pending, confirmed)

## 📦 Deploy to Vercel

### Option 1 — Vercel CLI (Recommended)

```bash
# 1. Install Vercel CLI
npm i -g vercel

# 2. Login
vercel login

# 3. Deploy
vercel

# 4. For production
vercel --prod
```

### Option 2 — GitHub + Vercel Dashboard

1. Push this project to a GitHub repository
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your GitHub repository
4. **Framework Preset:** Next.js (auto-detected)
5. Click **Deploy**

No environment variables required — data is stored in browser localStorage.

### Build Settings (auto-detected)
- **Build Command:** `npm run build`
- **Output Directory:** `.next`
- **Install Command:** `npm install`

## 📁 Project Structure

```
faith-movers/
├── app/
│   ├── layout.tsx          # Root layout with SEO meta + schema markup
│   ├── page.tsx            # Homepage (all sections)
│   ├── globals.css         # Global styles, CSS variables, animations
│   └── admin/
│       └── page.tsx        # Admin dashboard with login
├── components/
│   ├── Navbar.tsx          # Fixed sticky navbar
│   ├── Hero.tsx            # Hero section with CTA
│   ├── Services.tsx        # 10 services with icons
│   ├── WhyUs.tsx           # Why choose us section
│   ├── Areas.tsx           # Singapore areas covered
│   ├── BookingForm.tsx     # Quote request form
│   ├── Testimonials.tsx    # 5-star reviews
│   ├── FAQ.tsx             # Accordion FAQ
│   ├── Footer.tsx          # Footer with contact details
│   └── WhatsAppFloat.tsx   # Floating WhatsApp button
└── lib/
    └── bookings.ts         # localStorage data management
```

## 🎨 Colour Scheme
- **Navy:** `#0A1628`
- **Orange:** `#E85D04`
- **White/Light:** `#FFFFFF` / `#F7F8FA`

## 📞 Business Details
- **Phone/WhatsApp:** +65 9842 8913
- **Address:** 204 Petir Road, #09-633, Singapore 670204
- **UEN:** 53195773W
- **Est:** 2011

## ✏️ Customisation

To update business details, search for these strings and replace:
- Phone: `+6598428913` / `+65 9842 8913`
- Address: `204 Petir Road`
- Email: `faithrelocation@gmail.com`
- WhatsApp link: `wa.me/6598428913`
