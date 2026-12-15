// npm run test:commandes
// Üç dilde: görünen her komut tanınıyor mu, takma adlar, öneri, tamamlama, ?cmd= temizliği.

import { CONNUS, aide, analyser, cmdDepuisUrl, completer, estEmbauche, noms, raccourcis, suggerer } from "../content/commandes";
import { detecter } from "../content/naughty";
import { LANGS, contenu } from "../content/profile";

let hata = 0;
let toplam = 0;
function bekle(kosul: boolean, mesaj: string) {
  toplam++;
  if (!kosul) {
    hata++;
    console.log("✗", mesaj);
  }
}

const connus = new Set<string>(CONNUS);

for (const lang of LANGS) {
  const c = contenu(lang);
  const n = noms(c);

  // Yardım ve kısayollardaki her komut bilinen bir komuta gitmeli
  const gorunen = [...aide(c).map(([k]) => k), ...raccourcis(c), ...c.projets.map((x) => n.projet(x.slug))];
  for (const k of gorunen) {
    const a = analyser(k);
    bekle(connus.has(a.nom), `[${lang}] "${k}" tanınmıyor (${a.nom})`);
  }

  // Dosya ve klasör adları iç adlara çevrilmeli
  bekle(analyser(n.profilTxt).arg === "profil.txt", `[${lang}] ${n.profilTxt} → profil.txt değil`);
  bekle(analyser(n.competences).arg === "competences.json", `[${lang}] ${n.competences} → competences.json değil`);
  bekle(analyser(n.projets).arg.startsWith("projets"), `[${lang}] ${n.projets} → projets değil`);
  bekle(analyser(n.projet("rover-rocker-bogie")).arg === "projets/rover-rocker-bogie", `[${lang}] proje yolu yanlış`);

  // Yazım hatası önerisi
  bekle(suggerer("whoamii", c) === "whoami", `[${lang}] whoamii → whoami önerilmedi`);
  bekle(suggerer("neofecth", c) === "neofetch", `[${lang}] neofecth → neofetch önerilmedi`);
  bekle(suggerer("xyzxyz", c) === null, `[${lang}] anlamsız girdiye öneri yapıldı`);
  bekle(suggerer("help", c) === null, `[${lang}] doğru komuta öneri yapıldı`);

  // Tab tamamlama
  bekle(completer("whoa", c).valeur === "whoami ", `[${lang}] whoa → whoami tamamlanmadı`);
  const cat = completer("cat ", c);
  bekle(cat.options.length > 3, `[${lang}] "cat " seçenek listesi çıkmadı`);
  const lang2 = completer("lang ", c);
  bekle(lang2.options.length === 3, `[${lang}] "lang " üç dil göstermedi`);
}

// Normal komutlar saldırı tuzağına takılmamalı
for (const lang of LANGS) {
  const c = contenu(lang);
  const n = noms(c);
  const normal = [...aide(c).map(([k]) => k), ...raccourcis(c), "pwd", "tree", "history", "date", "echo bonjour", "man ridvan", "man ls", "cd " + c.ui.terminal.cmd.projets, "cd ..", "coffee", "exit", n.projet("site-tecnoflow")];
  for (const k of normal) bekle(detecter(k) === null, `[${lang}] "${k}" yanlışlıkla tuzağa takıldı (${detecter(k)?.id})`);
}

// Ortak
for (const x of ["projects", "projecten", "PROJETS", "Help", "skills", "talen", "café"]) {
  bekle(connus.has(analyser(x).nom), `takma ad "${x}" tanınmıyor`);
}
bekle(estEmbauche("sudo hire ridvan"), "sudo hire ridvan yakalanmadı");
bekle(!estEmbauche("sudo rm -rf /"), "sudo rm -rf sudo hire sanıldı");
bekle(cmdDepuisUrl("ls projets") === "ls projets", "?cmd= temiz girdi bozuldu");
bekle(cmdDepuisUrl("a\u0000b") === "ab", "?cmd= kontrol karakteri temizlenmedi");
bekle((cmdDepuisUrl("x".repeat(500)) ?? "").length === 80, "?cmd= 80 karaktere kısaltılmadı");
bekle(cmdDepuisUrl("") === null, "boş ?cmd= null değil");

console.log(`\n${toplam} kontrol · ${hata} hata`);
process.exit(hata ? 1 : 0);
