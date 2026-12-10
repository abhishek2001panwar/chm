# CIMOTEC HYDRO MACHINES PRIVATE LIMITED

> **"If you can draw it, We can make it."**

Corporate web platform for **Cimotec Hydro Machines Private Limited** (Bangalore – 572111), an ISO 9001:2015 certified heavy engineering, precision machining, and structural fabrication enterprise serving defence, road construction, infrastructure, and industrial OEMs for over two decades.

---

## Overview & Design Architecture

Built with an **Apple-grade architectural light-mode aesthetic**, precision typography, and hardware-accelerated motion choreography:

- **Brand Palette:** High-contrast light surfaces (`#FFFFFF`, `#FBFBFD`, `#F5F5F7`) paired with deep architectural ink (`#1D1D1F`) and **Indigo-Royal (`#2D4282`)** primary accents.
- **Motion & Smooth Scrolling:**
  - **Lenis Smooth Scroll** (`SmoothScrollProvider`) with custom momentum physics, header-aware `#section` anchor interception (`-72px` offset), a top `#2D4282` scroll-progress hairline, and a trackless custom scrollbar.
  - **Framer Motion** choreography featuring a zero-to-full aperture Hero loader, word-by-word masked headline reveals, hover-only CNC/fabrication telemetry readouts, scroll-velocity gallery parallax, sticky Contact section, and an over-sliding Footer curtain with animated SVG tracer lines.
- **Typography:** Configured via `next/font` supporting local **Helvetica Now Display** alongside Google **Poppins** and **Montserrat** variables.

---

## Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **Language:** TypeScript
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations & Smooth Scroll:** [Framer Motion](https://www.framer.com/motion/) & [Lenis](https://lenis.darkroom.engineering/)
- **Deployment:** [Vercel](https://vercel.com/)

---

## Project Structure

```text
├── app/
│   ├── globals.css                  # Theme tokens, font variables, Lenis & scrollbar styles
│   ├── layout.tsx                   # RootLayout with next/font & SmoothScrollProvider
│   └── page.tsx                     # Homepage composition & sticky Contact / Footer wrapper
├── components/
│   ├── Navbar.tsx                   # Sticky architectural navigation
│   ├── Hero.tsx                     # Aperture preloader, parallax facility hero & hover telemetry
│   ├── CompanyIntroduction.tsx      # 20+ years legacy & engineering overview
│   ├── Specialization.tsx           # Light-mode bento grid of core capabilities
│   ├── CoreMachinery.tsx            # Juaristi CNC, Robotic Plasma & Oxy-Acetylene showcase
│   ├── OurClients.tsx               # OEM & industrial partner showcase
│   ├── ManufacturingInfrastructure.tsx # Plant floor & 13-machine technical matrix
│   ├── QualityCertifications.tsx    # ISO 9001:2015 & IQC / NABCB compliance
│   ├── GallerySection.tsx           # Parallax facility gallery with frosted controls & lightbox
│   ├── TechnologyProcesses.tsx      # Deep indigo-navy engineering process section
│   ├── ContactSection.tsx           # Two-column RFQ intake & plant directory
│   ├── FinalCtaAndFooter.tsx        # Over-sliding CTA & footer with SVG path tracers
│   └── SmoothScrollProvider.tsx     # Lenis momentum scroll & top progress indicator
└── public/
    ├── fonts/                       # Local Helvetica Now Display font files
    ├── client/                      # Client logos (1.png – 16.png)
    ├── gallery/                     # Shop-floor & machinery photography (1.jpeg – 11.jpeg)
    ├── img.jpeg                     # Hero facility background
    ├── juristic.jpeg                # Juaristi CNC milling center
    ├── steel.jpeg                   # CNC robotic arm plasma cutting
    └── purpose.jpeg                 # Oxy-acetylene cutting system
```

---

## Getting Started

### 1. Install Dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
```

### 2. Run the Development Server

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to preview the application.

### 3. Build for Production

```bash
npm run build
npm start
```

---

## Customization Notes

- **Switching Typography:** Open `app/globals.css` and uncomment your preferred font stack (`--font-helvetica`, `--font-poppins`, or `--font-montserrat`) inside `@theme inline`.
- **Updating Gallery Photos:** Add or remove image entries in the `galleryItems` array inside `components/GallerySection.tsx` and place matching files in `public/gallery/`.
- **Updating Core Machinery Visuals:** Replace `public/juristic.jpeg`, `public/steel.jpeg`, or `public/purpose.jpeg` to update the machinery cards automatically.

---

## Deployment

This project is optimized for zero-config deployment on [Vercel](https://vercel.com/):

1. Push your repository to GitHub, GitLab, or Bitbucket.
2. Import the project into the **Vercel Dashboard**.
3. Vercel automatically detects Next.js, builds the production bundle, and deploys to a global edge network.

---

**Cimotec Hydro Machines Private Limited**  
Plot No. 259, A&B, 1st Stage Sompura, Nidavanda Village, Nelamangala Taluk, Bangalore – 572111, Karnataka, India