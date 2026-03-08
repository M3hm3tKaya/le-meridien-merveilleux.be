# Design System — Dark Cinematic Theme

## Tasarım Felsefesi
"Nefes Al" — Shiatsu'nun enerji akışını düzenleme felsefesini dijitale taşı.
Referanslar: Apple ürün sayfaları, Aesop, Porsche Design, Japon zen bahçeleri.
Koyu tema, sinematik scroll, bakır aksanlar, lüks spa markası hissi.

## Renk Paleti
- --bg-primary: #0A0A0A (derin siyah — ana zemin)
- --bg-secondary: #141414 (hafif açık siyah — derinlik)
- --bg-tertiary: #1E1E1E (kartlar, yüzeyler)
- --bg-light: #F5F0EB (sıcak kırık beyaz — kontrast bölümler)
- --text-primary: #E8E4DF (sıcak beyaz metin)
- --text-secondary: #8A8580 (soluk bej-gri)
- --text-dark: #1A1A1A (açık zemin metin)
- --copper: #C4956A (bakır/bronz — ana aksan)
- --copper-light: #D4B896 (açık bakır — hover)
- --copper-glow: rgba(196, 149, 106, 0.15) (ışıltı efektleri)
- --green: #7A9E7E (doğa detayları, sadece küçük vurgularda)

Sayfa ritmi: koyu → açık → koyu → açık (nefes alıp veren)

## Tipografi
- Başlıklar: 'Playfair Display', serif (400, 500, 600)
  - Hero: clamp(48px, 7vw, 96px), letter-spacing -0.02em
  - Section: clamp(36px, 4.5vw, 56px)
- Gövde: 'DM Sans', sans-serif (400, 500, 700)
  - Metin: 18px, line-height 1.8
  - Küçük: 13-14px, uppercase, letter-spacing 0.12em
- Accent: 'Cormorant Garamond', serif (italik quote'lar)

## Animasyon Sistemi
- Scroll reveal: translateY(60px) → 0, 0.8s cubic-bezier(0.16, 1, 0.3, 1)
- Hero: sinematik sıralı giriş (split text, clip-path circle, staggered)
- Intro: word-by-word reveal
- Services: yandan kayma (left/right)
- Timeline: çizgi çizilir, noktalar sırayla belirir
- Benefits: domino stagger efekti
- Counters: 0→hedef, 2.5s, ease-out-quart + pulse
- Custom cursor: bakır dot + ring, lerp takip, hover büyüme
- Scroll progress bar: 2px bakır, üst kenar
- Hero arka plan: mouse tracking gradient

## Görsel Stili
- Placeholder: koyu gradient + bakır radial glow
- Border-radius: 8/12/16/24px
- Gölgeler: koyu, derin (rgba 0.3-0.5)
- Butonlar: bakır border + hover fill sweep (scaleX animasyonu)
