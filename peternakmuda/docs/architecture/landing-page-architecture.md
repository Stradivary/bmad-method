# Landing Page Architecture – Peternak Muda

## Components & File Structure

- `frontend/app/components/Navbar.tsx`
  - Props: none (static links)
- `frontend/app/components/HeroSection.tsx`
  - Props: headline, tagline, heroImage, ctaText, onCtaClick
- `frontend/app/components/AboutSection.tsx`
  - Props: title, description, features: Array<{ title, description }>
- `frontend/app/components/ActivitySection.tsx`
  - Props: title, activities: Array<{ title, description, image }>
- `frontend/app/components/CTASection.tsx`
  - Props: title, description, ctaText, onSubmit
- `frontend/app/components/Footer.tsx`
  - Props: none (static links)

## Style Guideline

- Font: Inter (primary), Montserrat (secondary)
- Color tokens:
  - --color-primary: #2E7D32
  - --color-secondary: #FFD600
  - --color-background: #F9FAFB
  - --color-text-main: #212121
  - --color-accent: #FF7043
  - --color-border: #E0E0E0

---