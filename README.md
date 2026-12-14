# Portföy sitesi · ridvan-gok.eu

Kişisel iş başvuruları için portföy ve CV kaynağı. TecnoFlow değildir (kişisel iş).
Tarz: ana sayfa animasyonlu, etkileşimli bir terminal (yazılabilir + çıktılar tıklanabilir). Terminal istemeyenler için `/classique`. İçerik Fransızca. Next.js 15 + Tailwind, Vercel'de yayında.

## Tek kaynak

Bütün içerik **`content/profile.ts`** dosyasında: kimlik, iki profil (`data`, `it`), deneyimler,
projeler, yetenekler, diller, eğitim. Site ve iki CV buradan üretilir. Başka yerde metin düzenleme.

- Profile göre değişen metinler `{ data: ..., it: ... }` biçiminde yazılır; aynıysa düz metin.
- `**kalın**` işareti desteklenir.
- Telefon yalnız CV PDF'inde görünür, sitede yoktur.

## Sayfalar

| Yol | Ne |
|---|---|
| `/` | Terminal (`components/Terminal.tsx`), Data & BI profili. Açılışta whoami → profil → help yazılır; Esc/Entrée/"passer" atlatır |
| `/?p=it` | Terminal, Gestion IT profili (IT CV'sindeki site bağlantısı buraya gider) |
| `/classique` | Aynı içerik, terminalsiz düz sayfa (`?p=it` de çalışır). Terminalin başlığındaki yeşil "Vue classique" düğmesi buraya, buradaki "Vue terminal" düğmesi terminale götürür |
| `/projets/<slug>` | Proje ayrıntısı |
| `/cv-a4/data`, `/cv-a4/it` | CV'nin A4 baskı sayfası (yalnız PDF üretmek için, arama motorlarına kapalı) |
| `/cv/*.pdf` | İndirilebilir CV'ler (`public/cv/`) |

## Terminal komutları

Komutların listesi ve çıktıları `components/Terminal.tsx` içindeki `rendre()` fonksiyonunda; yardım listesi `AIDE`, alt çubuk `RACCOURCIS`.
Yeni komut: `rendre()`'ye bir `case` ekle, gerekirse `AIDE` ve `NOMS` (Tab tamamlama) listelerine de.
Tıklanabilir çıktı için `<Cmd c="komut">metin</Cmd>` kullan.

## Saldırı tuzağı ("naughty")

Terminale bilinen bir saldırı yazılırsa (SQL injection, XSS, komut enjeksiyonu, path traversal, Log4Shell, prompt injection, rm -rf, fork bomb, nmap/sqlmap, ünlü CVE'ler…) çalışmaz; pencere sarsılır, ASCII meme + "NAUGHTY" + esprili mesaj çıkar, deneme sayacı ve rütbe artar, 3. denemede CV/iletişim önerilir.

- Liste: `content/naughty.ts` (`PIEGES`, kategori başına imza listesi ve mesaj; meme'ler `ARTS`). İlk eşleşen kategori kazanır.
- Test: `npm run test:naughty` → saldırılar yakalanıyor mu, normal komutlarda yanlış alarm var mı.
- Bu bir şaka katmanıdır, koruma değildir: girdi zaten hiçbir yerde çalıştırılmaz, yalnız metin olarak gösterilir.
- Gerçek koruma `next.config.ts` içindeki güvenlik başlıkları (CSP, X-Frame-Options, HSTS, nosniff, Referrer/Permissions-Policy). Çerçeve yasağı yalnız üretimde; geliştirmede kapalı ki önizleme paneli açabilsin.

## Komutlar

```bash
npm install
npm run dev            # http://localhost:3000
npm run build
```

`npm run dev` derlemeyi `.next-dev`, `npm run build` ise `.next` klasörüne yazar. Böylece ikisi aynı anda çalışabilir. "Cannot find module ./NNN.js" hatası görürsen: sunucuyu durdur, `.next-dev` klasörünü sil, yeniden başlat.

### CV'leri yenilemek

1. `content/profile.ts`'yi düzenle.
2. `npm run dev` çalışırken başka terminalde: `npm run cv`
   (port farklıysa `CV_BASE=http://localhost:3005 npm run cv`).
3. PDF'ler `public/cv/` içine yazılır ve `..\ben\01_cv\guncel\` klasörüne de kopyalanır.
4. Edge ya da Chrome gerekir (headless baskı). CV tek sayfaya sığmazsa PDF 2 sayfa olur: PDF'i açıp kontrol et.

## Yayın

`main` dalına push → Vercel → ridvan-gok.eu (canlı). Push'tan önce sor.
Repo: `github.com/gkridvan/portfolio-website` (private).

## Bağlantılar

- CV klasörü: `C:\Users\Win\Desktop\personal\ben\01_cv` (`guncel/`, eski sürümler `eski/`,
  eski HTML kaynakları `guncel/kaynak/` artık yedek; yeni kaynak bu repo).
- Geçmiş: `LOG.md`
