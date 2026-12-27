# Yükselen Hukuk & Arabuluculuk · web sitesi

Av. Arb. Metin Kazan (Etimesgut / Ankara) için web sitesi. Hazırlayan: İpekyolu Media.

**Adres:** https://ipekyolumedia.github.io/yukselen-hukuk/

Site tamamen statiktir: sunucu, veritabanı ve yönetim paneli yoktur.

## İçerik nasıl değiştirilir?

Bütün yazılar ve ayarlar tek dosyadadır: [`src/site/icerik.ts`](src/site/icerik.ts)

1. GitHub'da dosyayı açın, kalem (Edit) simgesine basın.
2. Tırnak içindeki yazıyı değiştirin. Tırnak ve virgülleri silmeyin.
3. "Commit changes" ile kaydedin. Site 1-2 dakika içinde kendiliğinden güncellenir.

| Bölüm | Ne içerir |
|---|---|
| `images` | Logo, arka planlar, Projelerimiz başlık görseli (`projectsHeader`) |
| `contact`, `links` | Telefon, WhatsApp, e-posta, adres, saatler, dış bağlantılar |
| `calcs` | Hesaplama araçlarının sırası ve açık/kapalı durumu (`on: true / false`) |
| `team`, `projects`, `gallery` | Ekip, kitaplar ve diğer projeler, ofis fotoğrafları |
| `principles`, `faq`, `articles`, `services` | İlkeler, sık sorulan sorular, makaleler, hizmetler |
| `texts` | Başlıklar, uyarılar, form kutucukları, KVKK / açık rıza / çerez metinleri |
| `seo` | Sayfa başlıkları ve arama motoru açıklamaları |

**Görsel eklemek:** dosyayı `public/assets/` klasörüne yükleyin, yolunu (`assets/dosya-adi.webp`) içerik dosyasına yazın.

## Hesaplama araçlarının rakamları

| Rakam | Dosya |
|---|---|
| Kıdem tavanı | `src/components/acy/KidemCalculator.tsx` → `KIDEM_TAVAN` |
| Arabuluculuk tarifesi | `src/components/acy/ArabuluculukCalculator.tsx` → `TYPES`, `SLABS` |
| Kira oranları, faiz, vekâlet ücreti, harçlar | `src/components/acy/MoreCalcs.tsx` |
| İnfaz kuralları | `src/components/acy/InfazCalculator.tsx` |

## Geliştirme

```bash
npm install
npm run dev     # yerel önizleme
npm run build   # çıktı: web-dist/
```

`main` dalına her gönderimde `.github/workflows/pages.yml` siteyi derleyip GitHub Pages'e yayınlar.
