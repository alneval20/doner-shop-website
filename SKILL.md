# Modern Restaurant Landing Page (Öncü Döner)

Next.js ve Tailwind CSS kullanılarak geliştirilmiş, yüksek performanslı ve görsel odaklı bir restoran tanıtım sayfası. Framer Motion ile zenginleştirilmiş animasyonlar, kategorize edilebilir menü sistemi, şube listesi ve çok kanallı sipariş yönlendirme sayfası içerir.

## Files

| File | Description |
|------|-------------|
| `app/page.tsx` | Tüm bölümlerin (Hero, Menu, Features, vb.) birleştirildiği ana sayfa yapısı. |
| `app/siparis-ver/page.tsx` | Yemeksepeti, GetirYemek ve telefon hattı gibi kanalları içeren özel sipariş sayfası. |
| `components/Menu.tsx` | Kategori bazlı filtreleme özelliğine sahip, interaktif ürün listeleme bileşeni. |
| `components/Hero.tsx` | Giriş animasyonları ve ana eylem butonlarını içeren etkileyici karşılama bölümü. |
| `components/Navbar.tsx` | Scroll duyarlı, mobil uyumlu ve modern navigasyon çubuğu. |
| `components/Branches.tsx` | Şube bilgilerini ve lokasyon detaylarını listeleyen bölüm. |

## Setup

1. Gerekli bağımlılıkları yükleyin: `npm install`
2. Geliştirme sunucusunu başlatın: `npm run dev`
3. `.env.example` dosyasını `.env` olarak kopyalayın ve gerekli değişkenleri (varsa) yapılandırın.
4. Görseller için `next.config.ts` dosyasındaki `remotePatterns` ayarlarını kontrol edin (Unsplash, Pinterest, Picsum desteklenmektedir).

## Important Notes

- **Framer Motion (motion/react)** — Sayfa geçişleri, buton etkileşimleri ve scroll animasyonları için kullanıldı.
- **Kategori Filtreleme** — Menü bölümünde "Tümü", "Dürüm", "İçecekler" gibi kategoriler arasında anlık geçiş sağlanır.
- **Responsive Design** — Mobil öncelikli (mobile-first) yaklaşım ile tüm cihazlarda kusursuz görünüm.
- **Modern Tipografi** — Başlıklar için `Anton`, gövde metinleri için `Inter` fontları kullanılarak marka kimliği güçlendirildi.
- **Standalone Output** — Üretim ortamında (Production) minimum kaynak kullanımı için optimize edildi.

## Customization

- `components/Menu.tsx` içerisindeki `menuItems` dizisini güncelleyerek ürünleri değiştirebilirsiniz.
- `components/Navbar.tsx` içindeki `navLinks` dizisi ile menü bağlantılarını düzenleyebilirsiniz.
- `app/globals.css` üzerinden genel renk paletini ve Tailwind temalarını özelleştirebilirsiniz.
- `components/Branches.tsx` dosyasına yeni şube verileri ekleyerek ağınızı genişletebilirsiniz.
