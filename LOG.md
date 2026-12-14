# LOG

## 2026-12-14 · Site üç dilli: FR, EN, NL

- Ne: Bütün site İngilizce (`/en`) ve Felemenkçe (`/nl`) oldu; Fransızca kökte kaldı, böylece CV'lerdeki bağlantılar değişmedi. Terminal, klasik sayfa, proje sayfaları ve saldırı tuzağı mesajları çevrildi. Başlıkta FR · EN · NL seçici, terminalde `lang` komutu, sayfalarda hreflang.
- Nasıl: metinler `content/textes/{fr,en,nl}.ts` dosyalarına ayrıldı, ortak tip eksik çeviriyi derlemede yakalıyor. Sayfalar `app/[lang]/` altına taşındı, `middleware.ts` Fransızcayı kökte tutuyor.
- CV'ler yalnız Fransızca; yeniden üretildi, metin eskisiyle birebir aynı, ikisi de tek sayfa.
- Kontrol: üç dil masaüstü + mobilde denendi, dil geçişinde `<html lang>` doğru, bilinmeyen adresler 404, derleme temiz (30 statik sayfa).
- Ayrıca: kod yorumları ve notlar temizlendi; `.claude/` artık `.gitignore`'da değil, yerel `.git/info/exclude`'ta. `tsconfig`'ten `.next-dev/types` çıkarıldı (bayat dev tipleri derlemeyi bozuyordu).
- Sıradaki: Felemenkçe metni bir Felemenkçe konuşana okut; sonra commit → `main`'e push (canlı, onayla).

## 2026-12-14 · Saldırı tuzağı ve güvenlik başlıkları

- Ne: Terminale yazılan saldırı denemeleri yakalanıyor (`content/naughty.ts`). Pencere sarsılıyor, ASCII meme ve "NAUGHTY" mesajı çıkıyor, sayaç ve rütbe tutuluyor; 3. denemeden sonra CV/iletişim öneriliyor.
- Neden: terminali gören ziyaretçi injection deneyecek; şaka olarak karşılayıp CV'ye yönlendirmek.
- Gerçek koruma için `next.config.ts`'e güvenlik başlıkları eklendi; üretim derlemesinde başlıklar ve terminalin CSP altında çalıştığı kontrol edildi.
- Düzeltme: çalışan `npm run dev` varken `npm run build` alınınca "Cannot find module ./132.js" hatası çıktı (ikisi aynı `.next` klasörünü kullanıyordu). Geliştirme artık `.next-dev` klasörüne yazıyor; dev açıkken build alınarak denendi, hata yok.
- Test: `npm run test:naughty` (saldırıların hepsi yakalanıyor, normal komutlarda yanlış alarm yok).

## 2026-12-14 · Ana sayfa etkileşimli terminal oldu

- Ne: `/` artık açılan bir terminal penceresi: whoami, cat profil.txt, help kendiliğinden yazılır; ziyaretçi komut yazabilir
  (Tab tamamlama, ↑↓ geçmiş, Ctrl+L) ya da çıktıdaki komut/proje adlarına ve alttaki kısayol düğmelerine tıklayabilir.
  `profil data|it` görünümü değiştirir ve adresi günceller. Esc/Entrée/"passer" animasyonu atlar; reduced-motion'da animasyon yok.
- Önceki düz sayfa `/classique`'e taşındı (terminal istemeyen işe alımcılar ve JS kapalıysa).
- Kontrol: masaüstü + mobil (375px) tarayıcıda denendi, derleme temiz.

## 2026-12-14 · Terminal tarzında yeniden yapım (dal: `redesign-terminal`)

- Ne: Eski altıgen menü ve parçacık tasarımı kaldırıldı. Yerine koyu terminal tarzı geldi: tek sayfa,
  `data` / `it` profil seçici, 8 proje, `git log` biçiminde deneyim, CV indirme bölümü.
- Tek kaynak `content/profile.ts` kuruldu. İki CV artık `/cv-a4/{data,it}` sayfasından `npm run cv` ile
  üretiliyor ve eski HTML CV'lerle birebir aynı (tek sayfa, kontrol edildi).
- CV değişiklikleri: Data-BI CV'sine TecnoFlow eklendi. A.E.R tarihi "Sept. 2026 – Présent" oldu
  (8 Eylül 2026'dan beri). Eski PDF'ler `ben/01_cv/eski/` klasöründe tarihli adlarla duruyor.
- Neden: CV'lerdeki ridvan-gok.eu bağlantısı yer tutuculu eski siteyi gösteriyordu.
- Sıradaki: proje metinlerini gözden geçir → commit → `main`'e push (canlı, onayla).
  Sonra: Data/BI için gerçek bir pano projesi, proje ekran görüntüleri, EN dil seçeneği.
