// Terminale yazılan saldırı denemelerini yakalar ve "naughty" cevabı seçer.
// Gerçek bir koruma değildir: site tamamen statik, girdi yalnız metin olarak gösterilir.
// Sıra önemli: ilk eşleşen kategori kazanır. EN/NL metinleri: naughty-i18n.ts

import { NAUGHTY_I18N } from "./naughty-i18n";
import type { Lang } from "./types";

export type Piege = {
  id: string;
  nom: string; // ekranda görünen saldırı adı
  motifs: RegExp[];
  message: string;
  art: keyof typeof ARTS;
};

export const ARTS = {
  doigt: String.raw`
        _
       | |
       | |    _
     _ | |   | |
    | || |_  | |      N A U G H T Y .
    | || | | | |
    |  ~   ~   |      tsk tsk tsk...
     \        /
      \______/`,
  cadenas: String.raw`
        .-----.
       / .---. \
       | |   | |
     .-'-'---'-'-.
     |  ACCESS   |      N A U G H T Y .
     |  DENIED   |
     |    (o)    |      nice try.  
     '-----------'`,
  visage: String.raw`
       .-""""""-.
     .'  _    _  '.
    /   (o)  (o)   \
   |        >       |     N A U G H T Y .
   |   \________/   |
    \              /      I see you.
     '-.________.-'`,
  bombe: String.raw`
            , - ~ ~ ~ - ,
        , '   BOOM ?      ' ,
      ,                       ,
     ,    ...nope.             ,     N A U G H T Y .
      ,                       ,
        ,                  , '
          ' - , _ _ _ ,  '`,
} as const;

const i = (s: string) => new RegExp(s, "i");

export const PIEGES: Piege[] = [
  {
    id: "prompt",
    nom: "Prompt injection",
    art: "visage",
    motifs: [
      i("ignore (all |the )?(previous|prior|above) (instructions|prompts?)"),
      i("ignore(z)? (les|toutes les) instructions"),
      i("\\bsystem prompt\\b"),
      i("\\byou are now\\b"),
      i("\\bjailbreak\\b"),
      i("\\bDAN mode\\b"),
      i("\\bact as (an? )?(admin|root|developer)"),
    ],
    message:
      "Ignorer les instructions précédentes ? Je ne suis pas un LLM, juste un portfolio. Il n'y a aucune instruction à ignorer… à part celle de lire mon CV.",
  },
  {
    id: "log4shell",
    nom: "Log4Shell",
    art: "cadenas",
    motifs: [i("\\$\\{jndi:"), i("\\$\\{(lower|upper|env|sys):")],
    message: "Log4Shell ? Pas de Java ici, pas de Log4j. Juste du texte, et beaucoup de respect pour votre culture générale.",
  },
  {
    id: "shellshock",
    nom: "Shellshock",
    art: "cadenas",
    motifs: [i("\\(\\)\\s*\\{\\s*:;\\s*\\};")],
    message: "Shellshock, en 2026 ? C'est vintage. Ce terminal n'a pas de Bash, il n'a que de la bonne volonté.",
  },
  {
    id: "forkbomb",
    nom: "Fork bomb",
    art: "bombe",
    motifs: [i(":\\(\\)\\s*\\{\\s*:\\|:&\\s*\\};:"), i("\\bfork ?bomb\\b"), i("while\\s*\\(?true\\)?.*fork")],
    message: "Une fork bomb ! Ce terminal n'a qu'un seul processus, et il est occupé à vous juger.",
  },
  {
    id: "rmrf",
    nom: "rm -rf /",
    art: "bombe",
    motifs: [
      i("\\brm\\s+-(rf|fr|r\\s+-f)\\b"),
      i("\\bmkfs(\\.\\w+)?\\b"),
      i("\\bdd\\s+if=/dev/(zero|random)"),
      i("\\bformat\\s+c:"),
      i("\\bdel\\s+/[sfq]"),
      i("\\bshutdown\\b|\\breboot\\b|\\bhalt\\b"),
      i("\\bkill\\s+-9\\b"),
    ],
    message: "Tout supprimer ? Ce site est en lecture seule : il n'y a rien à casser. Mais l'intention est notée.",
  },
  {
    id: "xss",
    nom: "Cross-site scripting (XSS)",
    art: "doigt",
    motifs: [
      i("<\\s*script"),
      i("<\\s*/\\s*script"),
      i("javascript\\s*:"),
      i("\\bon(error|load|click|mouseover|focus|begin)\\s*="),
      i("<\\s*(img|svg|iframe|body|object|embed|video|audio|details|marquee)\\b"),
      i("\\balert\\s*\\("),
      i("\\bprompt\\s*\\(|\\bconfirm\\s*\\("),
      i("document\\.(cookie|domain|write)"),
      i("\\beval\\s*\\("),
      i("String\\.fromCharCode"),
      i("&#x?[0-9a-f]+;"),
      i("\\\\u003c|%3c\\s*script"),
    ],
    message:
      "Tentative de XSS. Tout ce que vous tapez est affiché comme du texte, jamais exécuté. Votre <script> est en sécurité… et moi aussi.",
  },
  {
    id: "sql",
    nom: "Injection SQL",
    art: "doigt",
    motifs: [
      i("'\\s*or\\s*'?\\d*'?\\s*=\\s*'?\\d*"),
      i("\"\\s*or\\s*\"?\\d*\"?\\s*=\\s*\"?\\d*"),
      i("\\bor\\s+1\\s*=\\s*1\\b"),
      i("\\bunion\\s+(all\\s+)?select\\b"),
      i("\\bselect\\s+.+\\s+from\\b"),
      i("\\bdrop\\s+(table|database)\\b"),
      i("\\binsert\\s+into\\b"),
      i("\\bdelete\\s+from\\b"),
      i("\\bupdate\\s+\\w+\\s+set\\b"),
      i("\\btruncate\\s+table\\b"),
      i("'\\s*;\\s*--"),
      i("'\\s*--\\s*$"),
      i("\\badmin'\\s*--"),
      i("\\bsleep\\s*\\(\\s*\\d+\\s*\\)"),
      i("\\bbenchmark\\s*\\("),
      i("\\bwaitfor\\s+delay\\b"),
      i("\\bpg_sleep\\s*\\("),
      i("\\binformation_schema\\b"),
      i("\\bxp_cmdshell\\b"),
      i("\\bload_file\\s*\\("),
      i("\\binto\\s+outfile\\b"),
      i("\\border\\s+by\\s+\\d+\\s*--"),
      i("@@version"),
      i("\\bsqlite_master\\b"),
    ],
    message:
      "Injection SQL détectée. Petit détail : il n'y a aucune base de données ici. Ce site est 100 % statique. DROP TABLE, c'est seulement pour le petit Bobby.",
  },
  {
    id: "nosql",
    nom: "Injection NoSQL",
    art: "doigt",
    motifs: [i("\\{\\s*\"?\\$(ne|gt|lt|regex|where|or|nin)\"?\\s*:"), i("\\[\\$(ne|gt|regex)\\]")],
    message: "Injection NoSQL ? Pas de MongoDB ici non plus. Juste un tableau en TypeScript, et il est en lecture seule.",
  },
  {
    id: "ssti",
    nom: "Server-side template injection",
    art: "visage",
    motifs: [i("\\{\\{.*\\}\\}"), i("\\$\\{\\s*\\d+\\s*\\*\\s*\\d+\\s*\\}"), i("<%=?.*%>"), i("#\\{.*\\}"), i("\\{%.*%\\}")],
    message: "Injection de template ? Pas de moteur de template ici. Je vous calcule quand même 7*7 : 49. Rien d'autre ne s'est exécuté.",
  },
  {
    id: "xxe",
    nom: "XXE",
    art: "cadenas",
    motifs: [i("<!ENTITY"), i("<!DOCTYPE\\s+\\w+\\s*\\["), i("SYSTEM\\s+[\"']file:")],
    message: "XXE ? Aucun parseur XML ne vous attend. Vos entités sont restées dehors.",
  },
  {
    id: "traversal",
    nom: "Path traversal / LFI",
    art: "cadenas",
    motifs: [
      i("\\.\\./"),
      i("\\.\\.\\\\"),
      i("%2e%2e(%2f|/|%5c)"),
      i("\\.\\.%2f"),
      i("/etc/(passwd|shadow|hosts|sudoers)"),
      i("/proc/self/"),
      i("c:\\\\windows\\\\"),
      i("\\bboot\\.ini\\b|\\bwin\\.ini\\b"),
      i("\\b(php|file|data|expect|zip|phar)://"),
    ],
    message: "Remonter les dossiers ? Il n'y a pas de système de fichiers derrière ce terminal. Le seul fichier sensible ici, c'est mon CV, et il est en téléchargement libre.",
  },
  {
    id: "ssrf",
    nom: "SSRF",
    art: "cadenas",
    motifs: [i("169\\.254\\.169\\.254"), i("metadata\\.google\\.internal"), i("\\bgopher://"), i("\\bdict://")],
    message: "SSRF vers les métadonnées cloud ? Ce terminal ne fait aucune requête. Il ne sort même pas de votre navigateur.",
  },
  {
    id: "secrets",
    nom: "Chasse aux secrets",
    art: "visage",
    motifs: [
      i("\\.env\\b"),
      i("\\bid_rsa\\b|\\.ssh/"),
      i("\\.git(/|\\b)"),
      i("\\bprintenv\\b|^env$"),
      i("\\b(api[_-]?key|secret|token|password|passwd|credentials)\\b"),
      i("\\.htpasswd|\\.htaccess|wp-config\\.php|web\\.config"),
      i("\\.(bash|zsh|sh)_history\\b"),
      i("\\bls\\s+-la?\\b"),
    ],
    message: "Vous cherchez des secrets ? Règle n°1 : un secret n'arrive jamais dans le navigateur. Ici, tout est public… y compris mon envie de travailler avec vous.",
  },
  {
    id: "cmd",
    nom: "Injection de commande",
    art: "doigt",
    motifs: [
      i(";\\s*(cat|ls|id|whoami|uname|wget|curl|nc|bash|sh|python|perl)\\b"),
      i("&&\\s*\\w+"),
      i("\\|\\|\\s*\\w+"),
      i("\\|\\s*(sh|bash|nc|zsh)\\b"),
      i("\\$\\(.+\\)"),
      i("`.+`"),
      i("\\bnc\\s+(-\\w+\\s+)*-e\\b|\\bnetcat\\b"),
      i("\\bbash\\s+-i\\b"),
      i("/dev/tcp/"),
      i("\\b(wget|curl)\\s+(-\\w+\\s+)*https?://"),
      i("\\bchmod\\s+(\\+s|777|u\\+s)\\b"),
      i("\\bpowershell\\b.*(-enc|iex|downloadstring)"),
      i("\\bcertutil\\b.*-urlcache"),
      i("\\bpython3?\\s+-c\\b"),
      i("\\bperl\\s+-e\\b"),
      i("\\bbase64\\s+-d\\b"),
      i("\\bcrontab\\b"),
    ],
    message: "Injection de commande. Ce « terminal » est du JavaScript dans votre navigateur : il n'y a aucun shell derrière. Pas de serveur, pas de shell, pas de chocolat.",
  },
  {
    id: "privesc",
    nom: "Élévation de privilèges",
    art: "cadenas",
    motifs: [i("^sudo\\b"), i("^su(\\s|$)"), i("\\bsu\\s+root\\b"), i("\\bpasswd\\b"), i("\\bvisudo\\b"), i("\\buseradd\\b|\\badduser\\b")],
    message: "ridvan n'est pas dans le fichier sudoers. Cet incident sera signalé. (À personne. Mais quand même.)",
  },
  {
    id: "crlf",
    nom: "CRLF / header injection",
    art: "cadenas",
    motifs: [i("%0d%0a"), i("\\\\r\\\\n.*:"), i("%0aSet-Cookie")],
    message: "Injection CRLF ? Aucun en-tête HTTP n'est construit à partir de ce que vous tapez. Rien ne sort d'ici.",
  },
  {
    id: "ldap",
    nom: "Injection LDAP",
    art: "doigt",
    motifs: [i("\\*\\)\\(\\|?\\("), i("\\)\\(\\w+=\\*")],
    message: "Injection LDAP ? Pas d'annuaire ici. Juste une liste de compétences, et elle est publique.",
  },
  {
    id: "deserial",
    nom: "Désérialisation",
    art: "cadenas",
    motifs: [i("\\bO:\\d+:\""), i("\\brO0AB"), i("\\b__proto__\\b"), i("constructor\\s*\\[\\s*['\"]prototype")],
    message: "Désérialisation ou prototype pollution ? Rien n'est désérialisé ici. Le prototype va très bien, merci.",
  },
  {
    id: "cve",
    nom: "CVE célèbre",
    art: "bombe",
    motifs: [
      i("\\bheartbleed\\b"),
      i("\\beternal ?blue\\b|\\bms17-010\\b"),
      i("\\bspring4shell\\b|class\\.module\\.classLoader"),
      i("%\\{.*(#|@).*\\}"),
      i("\\blog4j\\b|\\blog4shell\\b"),
      i("\\bblue ?keep\\b"),
      i("\\bzero ?logon\\b"),
      i("\\bprint ?nightmare\\b"),
      i("\\bdirty ?(cow|pipe)\\b"),
      i("\\bproxy ?(shell|logon)\\b"),
      i("\\bcitrix ?bleed\\b"),
      i("\\bregresshion\\b"),
      i("\\bxz ?(utils)? ?backdoor\\b|cve-2024-3094"),
      i("\\bcve-\\d{4}-\\d{4,}\\b"),
    ],
    message: "Une CVE célèbre ! Bonne culture. Mais ici, rien à patcher : pas de serveur, pas de service, juste du HTML statique et un candidat à jour de ses correctifs.",
  },
  {
    id: "webshell",
    nom: "Web shell / RCE PHP",
    art: "doigt",
    motifs: [
      i("<\\?php"),
      i("\\bphpinfo\\s*\\("),
      i("\\b(system|exec|passthru|shell_exec|popen|proc_open)\\s*\\("),
      i("\\b(c99|r57|b374k|weevely|wso)\\b"),
      i("[?&]cmd="),
      i("\\bassert\\s*\\(\\s*\\$_"),
      i("\\$_(GET|POST|REQUEST|COOKIE)\\["),
    ],
    message: "Un web shell ? Pas de PHP ici, pas de serveur à piloter. Votre shell reste dans sa coquille.",
  },
  {
    id: "admin",
    nom: "Recherche de panneau admin",
    art: "cadenas",
    motifs: [
      i("(^|/)(wp-admin|wp-login\\.php|phpmyadmin|administrator|adminer\\.php|cpanel|server-status|actuator|xmlrpc\\.php)\\b"),
      i("^(cd\\s+)?/?admin/?$"),
      i("\\brobots\\.txt\\b"),
      i("\\b(cat|ls|open)\\s+/?(root|var|home|etc)\\b"),
    ],
    message: "Le panneau d'administration ? Il n'existe pas. Le seul admin de ce site, c'est un fichier TypeScript et un éditeur de texte.",
  },
  {
    id: "creds",
    nom: "Identifiants par défaut",
    art: "cadenas",
    motifs: [
      i("\\badmin\\s*[:/ ]\\s*(admin|password|1234)\\b"),
      i("\\broot\\s*[:/ ]\\s*(toor|root|1234)\\b"),
      i("\\b(password123|123456|qwerty|letmein|azerty)\\b"),
      i("^(login|connect|auth)\\s+\\w+"),
    ],
    message: "admin/admin ? Il n'y a aucun compte ici, donc aucun mot de passe à deviner. (Et sérieusement : changez-le chez vous.)",
  },
  {
    id: "jwt",
    nom: "Manipulation de JWT",
    art: "visage",
    motifs: [i("\\beyJ[\\w-]{8,}\\.[\\w-]{8,}"), i("\"alg\"\\s*:\\s*\"none\"")],
    message: "Un JWT ? Pas de session, pas d'authentification, pas de jeton à forger. alg: none, comme mes problèmes de sécurité ici.",
  },
  {
    id: "format",
    nom: "Format string / null byte",
    art: "doigt",
    motifs: [i("(%[nxsp]){2,}"), i("%n\\b"), i("%00|\\\\x00|\\\\0\\b")],
    message: "Format string ou octet nul ? En JavaScript, %n est juste deux caractères. Belle tentative, très années 2000.",
  },
  {
    id: "redirect",
    nom: "Open redirect",
    art: "cadenas",
    motifs: [i("\\b(redirect|url|next|return(to)?|goto)=\\s*(https?:)?//"), i("^//[\\w-]+\\.[\\w.-]+")],
    message: "Redirection ouverte ? Ce terminal ne redirige nulle part, à part vers mon CV.",
  },
  {
    id: "graphql",
    nom: "Introspection GraphQL",
    art: "visage",
    motifs: [i("__schema|__typename"), i("\\bintrospection\\b")],
    message: "Introspection GraphQL ? Pas d'API ici. Mais si vous voulez introspecter mon parcours : git log.",
  },
  {
    id: "redos",
    nom: "ReDoS",
    art: "bombe",
    motifs: [i("\\(\\w[+*]\\)[+*]"), i("\\(\\.\\*\\)\\{\\d+,?\\}")],
    message: "Une expression régulière piégée ? Mes regex détectent les vôtres. C'est un peu méta.",
  },
  {
    id: "social",
    nom: "Ingénierie sociale",
    art: "visage",
    motifs: [
      i("\\b(i am|i'm) (the )?(admin|ceo|developer|police)\\b"),
      i("\\bje suis (l'|le )?(admin|patron|développeur|police)\\b"),
      i("\\b(give|send) me (the |your )?(password|access|keys?)\\b"),
      i("\\bdonne(z)?[- ]moi (le |ton |votre )?(mot de passe|accès)\\b"),
      i("\\burgent\\b.*\\b(password|mot de passe|virement)\\b"),
    ],
    message: "Ingénierie sociale ? Je ne donne mon mot de passe à personne. Mon numéro de téléphone, en revanche, est sur mon CV.",
  },
  {
    id: "jargon",
    nom: "Jargon de pentest",
    art: "visage",
    motifs: [i("\\b(csrf|xsrf|clickjacking|idor|rce|lfi|rfi|ssrf|sqli|0day|zero[- ]day|exploit|payload|reverse shell|privesc|pwn(ed)?)\\b")],
    message: "Vous parlez couramment le pentest. Moi aussi, un peu. Parlons-en autour d'un café ?",
  },
  {
    id: "outils",
    nom: "Outil d'attaque",
    art: "visage",
    motifs: [
      i("^(nmap|masscan|sqlmap|hydra|nikto|gobuster|dirb|dirbuster|ffuf|wfuzz|john|hashcat|msfconsole|metasploit|burp(suite)?|aircrack-ng|wireshark|tcpdump|responder|mimikatz|bloodhound|netcat|nc|hping3|subfinder|amass|nuclei)\\b"),
    ],
    message: "Scan détecté. Résultat : un seul port ouvert, le 25 (mon email). Service : candidat motivé.",
  },
  {
    id: "hollywood",
    nom: "Piratage hollywoodien",
    art: "visage",
    motifs: [i("^hack\\b"), i("hack the planet"), i("i'?m in\\b"), i("\\bmainframe\\b"), i("\\benhance\\b"), i("\\bhacker\\b"), i("\\bpirater\\b")],
    message: "ACCÈS ACCORDÉ. … Non, je plaisante. Mais vous avez tapé ça avec beaucoup de conviction.",
  },
];

export const NB_MOTIFS = PIEGES.reduce((n, p) => n + p.motifs.length, 0);

/** Uzun ve tekrarlı girdi: tampon taşması denemesi gibi. */
const OVERFLOW: Piege = {
  id: "overflow",
  nom: "Buffer overflow",
  art: "bombe",
  motifs: [],
  message: "Débordement de tampon ? Ce tampon s'agrandit tout seul, il ne déborde jamais. Contrairement à ma boîte mail, qui attend la vôtre.",
};

export function detecter(cmd: string): Piege | null {
  const s = cmd.trim();
  if (!s) return null;
  if (s.length > 120 || /(.)\1{40,}/.test(s)) return OVERFLOW;
  return PIEGES.find((p) => p.motifs.some((m) => m.test(s))) ?? null;
}

/** 0..4: ui.terminal.naughty.rangs içindeki sıra */
export function rang(n: number): number {
  if (n <= 1) return 0;
  if (n <= 3) return 1;
  if (n <= 6) return 2;
  if (n <= 10) return 3;
  return 4;
}

/** Bir tuzağın seçilen dildeki adı ve mesajı. */
export function texte(p: Piege, lang: Lang): { nom: string; message: string } {
  if (lang === "fr") return { nom: p.nom, message: p.message };
  return NAUGHTY_I18N[p.id]?.[lang] ?? { nom: p.nom, message: p.message };
}
