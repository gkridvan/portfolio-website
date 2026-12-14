// Tuzak mesajlarının İngilizce ve Felemenkçesi. Fransızcası naughty.ts içinde.
import type { Lang } from "./types";

type T = { nom: string; message: string };

export const NAUGHTY_I18N: Record<string, Record<Exclude<Lang, "fr">, T>> = {
  prompt: {
    en: { nom: "Prompt injection", message: "Ignore previous instructions? I'm not an LLM, just a portfolio. There's nothing to ignore… except the instruction to read my CV." },
    nl: { nom: "Prompt injection", message: "Vorige instructies negeren? Ik ben geen LLM, gewoon een portfolio. Er valt niets te negeren… behalve de instructie om mijn cv te lezen." },
  },
  log4shell: {
    en: { nom: "Log4Shell", message: "Log4Shell? No Java here, no Log4j. Just text, and a lot of respect for your general knowledge." },
    nl: { nom: "Log4Shell", message: "Log4Shell? Geen Java hier, geen Log4j. Alleen tekst, en veel respect voor je algemene kennis." },
  },
  shellshock: {
    en: { nom: "Shellshock", message: "Shellshock, in 2026? Vintage. This terminal has no Bash, only good intentions." },
    nl: { nom: "Shellshock", message: "Shellshock, in 2026? Vintage. Deze terminal heeft geen Bash, alleen goede bedoelingen." },
  },
  forkbomb: {
    en: { nom: "Fork bomb", message: "A fork bomb! This terminal has exactly one process, and it's busy judging you." },
    nl: { nom: "Fork bomb", message: "Een fork bomb! Deze terminal heeft precies één proces, en dat is druk bezig jou te beoordelen." },
  },
  rmrf: {
    en: { nom: "rm -rf /", message: "Delete everything? This site is read-only: there's nothing to break. But the intention has been noted." },
    nl: { nom: "rm -rf /", message: "Alles wissen? Deze site is alleen-lezen: er valt niets kapot te maken. Maar de intentie is genoteerd." },
  },
  xss: {
    en: { nom: "Cross-site scripting (XSS)", message: "XSS attempt. Everything you type is shown as text, never executed. Your <script> is safe… and so am I." },
    nl: { nom: "Cross-site scripting (XSS)", message: "XSS-poging. Alles wat je typt, wordt als tekst getoond en nooit uitgevoerd. Je <script> is veilig… en ik ook." },
  },
  sql: {
    en: { nom: "SQL injection", message: "SQL injection detected. Small detail: there's no database here. This site is 100% static. DROP TABLE only works on little Bobby." },
    nl: { nom: "SQL-injectie", message: "SQL-injectie gedetecteerd. Klein detail: er is hier geen database. Deze site is 100% statisch. DROP TABLE werkt alleen bij kleine Bobby." },
  },
  nosql: {
    en: { nom: "NoSQL injection", message: "NoSQL injection? No MongoDB here either. Just a TypeScript array, and it's read-only." },
    nl: { nom: "NoSQL-injectie", message: "NoSQL-injectie? Ook geen MongoDB hier. Gewoon een TypeScript-array, en die is alleen-lezen." },
  },
  ssti: {
    en: { nom: "Server-side template injection", message: "Template injection? No template engine here. I'll still do the maths for you: 7*7 = 49. Nothing else ran." },
    nl: { nom: "Server-side template injection", message: "Template-injectie? Geen template-engine hier. Ik reken het toch voor je uit: 7*7 = 49. Verder is er niets uitgevoerd." },
  },
  xxe: {
    en: { nom: "XXE", message: "XXE? No XML parser is waiting for you. Your entities stayed outside." },
    nl: { nom: "XXE", message: "XXE? Er wacht geen XML-parser op je. Je entities zijn buiten gebleven." },
  },
  traversal: {
    en: { nom: "Path traversal / LFI", message: "Climbing up the folders? There's no file system behind this terminal. The only sensitive file here is my CV, and it's free to download." },
    nl: { nom: "Path traversal / LFI", message: "Mappen omhoog klimmen? Achter deze terminal zit geen bestandssysteem. Het enige gevoelige bestand hier is mijn cv, en dat mag je gratis downloaden." },
  },
  ssrf: {
    en: { nom: "SSRF", message: "SSRF to the cloud metadata? This terminal makes no requests. It doesn't even leave your browser." },
    nl: { nom: "SSRF", message: "SSRF naar de cloudmetadata? Deze terminal doet geen enkele request. Hij verlaat je browser niet eens." },
  },
  secrets: {
    en: { nom: "Secret hunting", message: "Looking for secrets? Rule #1: a secret never reaches the browser. Everything here is public… including how much I'd like to work with you." },
    nl: { nom: "Op jacht naar geheimen", message: "Op zoek naar geheimen? Regel nr. 1: een geheim komt nooit in de browser terecht. Alles hier is openbaar… ook hoe graag ik met je zou samenwerken." },
  },
  cmd: {
    en: { nom: "Command injection", message: "Command injection. This \"terminal\" is JavaScript in your browser: there's no shell behind it. No server, no shell, no cookie." },
    nl: { nom: "Command injection", message: "Command injection. Deze \"terminal\" is JavaScript in je browser: er zit geen shell achter. Geen server, geen shell, geen koekje." },
  },
  privesc: {
    en: { nom: "Privilege escalation", message: "ridvan is not in the sudoers file. This incident will be reported. (To nobody. But still.)" },
    nl: { nom: "Privilege escalation", message: "ridvan staat niet in het sudoers-bestand. Dit incident wordt gemeld. (Aan niemand. Maar toch.)" },
  },
  crlf: {
    en: { nom: "CRLF / header injection", message: "CRLF injection? No HTTP header is built from what you type. Nothing leaves this place." },
    nl: { nom: "CRLF / header injection", message: "CRLF-injectie? Er wordt geen enkele HTTP-header opgebouwd uit wat je typt. Hier gaat niets naar buiten." },
  },
  ldap: {
    en: { nom: "LDAP injection", message: "LDAP injection? No directory here. Just a list of skills, and it's public." },
    nl: { nom: "LDAP-injectie", message: "LDAP-injectie? Geen directory hier. Alleen een lijst vaardigheden, en die is openbaar." },
  },
  deserial: {
    en: { nom: "Deserialisation", message: "Deserialisation or prototype pollution? Nothing gets deserialised here. The prototype is doing fine, thanks." },
    nl: { nom: "Deserialisatie", message: "Deserialisatie of prototype pollution? Hier wordt niets gedeserialiseerd. Het prototype stelt het prima, bedankt." },
  },
  cve: {
    en: { nom: "Famous CVE", message: "A famous CVE! Good culture. But there's nothing to patch here: no server, no service, just static HTML and a candidate who keeps up with his patches." },
    nl: { nom: "Bekende CVE", message: "Een bekende CVE! Mooie algemene kennis. Maar hier valt niets te patchen: geen server, geen dienst, alleen statische HTML en een kandidaat die zijn updates bijhoudt." },
  },
  webshell: {
    en: { nom: "Web shell / PHP RCE", message: "A web shell? No PHP here, no server to control. Your shell stays in its shell." },
    nl: { nom: "Web shell / PHP RCE", message: "Een web shell? Geen PHP hier, geen server om over te nemen. Je shell blijft in zijn schelp." },
  },
  admin: {
    en: { nom: "Admin panel hunt", message: "The admin panel? It doesn't exist. The only admin of this site is a TypeScript file and a text editor." },
    nl: { nom: "Jacht op het adminpaneel", message: "Het adminpaneel? Dat bestaat niet. De enige beheerder van deze site is een TypeScript-bestand en een teksteditor." },
  },
  creds: {
    en: { nom: "Default credentials", message: "admin/admin? There are no accounts here, so no password to guess. (And seriously: change yours at home.)" },
    nl: { nom: "Standaardwachtwoorden", message: "admin/admin? Er zijn hier geen accounts, dus ook geen wachtwoord om te raden. (En serieus: verander het jouwe thuis.)" },
  },
  jwt: {
    en: { nom: "JWT tampering", message: "A JWT? No session, no authentication, no token to forge. alg: none, just like my security problems here." },
    nl: { nom: "JWT-manipulatie", message: "Een JWT? Geen sessie, geen authenticatie, geen token om te vervalsen. alg: none, net als mijn beveiligingsproblemen hier." },
  },
  format: {
    en: { nom: "Format string / null byte", message: "Format string or null byte? In JavaScript, %n is just two characters. Nice try, very early 2000s." },
    nl: { nom: "Format string / null byte", message: "Format string of null byte? In JavaScript is %n gewoon twee tekens. Mooi geprobeerd, heel jaren 2000." },
  },
  redirect: {
    en: { nom: "Open redirect", message: "Open redirect? This terminal redirects nowhere, except to my CV." },
    nl: { nom: "Open redirect", message: "Open redirect? Deze terminal stuurt je nergens naartoe, behalve naar mijn cv." },
  },
  graphql: {
    en: { nom: "GraphQL introspection", message: "GraphQL introspection? No API here. But if you want to introspect my experience: git log." },
    nl: { nom: "GraphQL-introspectie", message: "GraphQL-introspectie? Geen API hier. Maar wil je mijn ervaring introspecteren: git log." },
  },
  redos: {
    en: { nom: "ReDoS", message: "A booby-trapped regex? My regexes detect yours. It's a bit meta." },
    nl: { nom: "ReDoS", message: "Een regex met een valstrik? Mijn regexen herkennen de jouwe. Een beetje meta." },
  },
  social: {
    en: { nom: "Social engineering", message: "Social engineering? I don't give my password to anyone. My phone number, on the other hand, is on my CV." },
    nl: { nom: "Social engineering", message: "Social engineering? Mijn wachtwoord geef ik aan niemand. Mijn telefoonnummer staat wel op mijn cv." },
  },
  jargon: {
    en: { nom: "Pentest jargon", message: "You speak fluent pentest. So do I, a little. Shall we talk about it over coffee?" },
    nl: { nom: "Pentestjargon", message: "Je spreekt vloeiend pentest. Ik ook, een beetje. Zullen we het erover hebben bij een koffie?" },
  },
  outils: {
    en: { nom: "Attack tool", message: "Scan detected. Result: one open port, 25 (my e-mail). Service: motivated candidate." },
    nl: { nom: "Aanvalstool", message: "Scan gedetecteerd. Resultaat: één open poort, 25 (mijn e-mail). Dienst: gemotiveerde kandidaat." },
  },
  hollywood: {
    en: { nom: "Hollywood hacking", message: "ACCESS GRANTED. … Just kidding. But you typed that with a lot of conviction." },
    nl: { nom: "Hollywood-hacken", message: "TOEGANG VERLEEND. … Grapje. Maar je typte het wel met veel overtuiging." },
  },
  overflow: {
    en: { nom: "Buffer overflow", message: "Buffer overflow? This buffer grows on its own, it never overflows. Unlike my inbox, which is waiting for your e-mail." },
    nl: { nom: "Buffer overflow", message: "Buffer overflow? Deze buffer groeit vanzelf, hij loopt nooit over. In tegenstelling tot mijn inbox, die op jouw e-mail wacht." },
  },
};
