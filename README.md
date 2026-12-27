# Yükselen Hukuk & Arabuluculuk · web sitesi

Av. Arb. Metin Kazan (Etimesgut / Ankara) için web sitesi. Hazırlayan: İpekyolu Media.

**Adres:** https://ipekyolumedia.github.io/yukselen-hukuk/

Site statiktir; sunucu ve veritabanı yoktur.

## Yönetim paneli

Adres: https://ipekyolumedia.github.io/yukselen-hukuk/yonetim · Kaynak: `src/panel/`

- Başlıklar, metinler, logo, görseller, ekip, projeler, makaleler, hizmetler, politikalar ve iletişim bilgileri buradan değişir.
- "Yayınla" düğmesi `src/site/icerik.json` dosyasına commit yazar; site 1-2 dakikada yeniden yayınlanır.
- Panel, bu depoya yazabilen kişisel bir GitHub erişim anahtarıyla çalışır. Anahtar koda yazılmaz; kullanıcının cihazında kendi şifresiyle kilitli durur.
- Anahtar oluşturma: GitHub > Settings > Developer settings > Fine-grained tokens. Resource owner: `ipekyolumedia`, yalnızca bu depo, izin: Contents = Read and write.
- Her kişi veya cihaz için ayrı anahtar verin. Erişimi kaldırmak için ilgili anahtarı GitHub'da silin.
- `/yonetim#gez`: anahtarsız gezinti; hiçbir şey kaydedilmez.

## İçerik dosyası

Tüm içerik: [`src/site/icerik.json`](src/site/icerik.json). Panel yerine GitHub'da elle de düzenlenebilir.

| Bölüm | Ne içerir |
|---|---|
| `images` | Logo, arka planlar, Projelerimiz başlık görseli (`projectsHeader`) |
| `contact`, `links` | Telefon, WhatsApp, e-posta, adres, saatler, dış bağlantılar |
| `calcs` | Hesaplama araçlarının sırası ve açık/kapalı durumu (`on: true / false`) |
| `team`, `projects`, `gallery` | Ekip, kitaplar ve diğer projeler, ofis fotoğrafları |
| `principles`, `faq`, `articles`, `services` | İlkeler, sık sorulan sorular, makaleler, hizmetler |
| `menu` | Menüdeki ve butonlardaki sayfa adları |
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
