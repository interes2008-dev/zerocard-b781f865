import { Link } from "react-router-dom";
import { useI18n, type Lang } from "@/lib/i18n";

// Honest pre-order facts and sourced opinions. Every claim here must stay
// backed by a link in SRC below; conditions are those reported for autumn 2026.
const signupUrlFor = (lang: string) => `https://www.pionex.com/${lang === "ru" ? "ru" : "en"}/signUp?r=0uHzysLVYQh`;

const SRC = {
  pionex: "https://www.pionex.com/blog/pionex-card-review/",
  closed: "https://blogbankir.ru/post/18825-pionex-vzyal-i-zakryl-mne-kripto-kartu/",
  guru: "https://cryptocardsguru.com/karty-kriptobirzh/pionex-karta-obzor/",
  advisor: "https://cryptocardadvisor.com/exchange-cards/pionex-card-review/",
  trustpilot: "https://www.trustpilot.com/review/pionex.com",
};

type Fact = { title: string; text: string };
type Opinion = { source: string; score: string; good: string; bad: string };
type Copy = {
  badge: string; title: string; desc: string; facts: Fact[];
  fit: string; cta: string; note: string; srcLabel: string; srcPionex: string; srcUser: string;
  artTitle: string;
  rvBadge: string; rvTitle: string; rvDesc: string; goodLabel: string; badLabel: string;
  opinions: Opinion[]; rvMore?: { label: string; href: string };
};

const COPY: Record<Lang, Copy> = {
  ru: {
    badge: "Без прикрас",
    title: "Что нужно знать до заказа карты",
    desc: "Карта удобная, но у неё есть ограничения. Лучше узнать о них сейчас, а не после регистрации.",
    facts: [
      { title: "Карта только виртуальная", text: "Пластик сейчас не выпускают. Платить можно онлайн и телефоном через Apple Pay или Google Pay. Пополнение только в USDT." },
      { title: "Выпуск 0, но комиссия с покупок есть", text: "Выпуск и обслуживание бесплатны. С каждой покупки Visa берёт 1%, Mastercard до 3,5%. Кэшбэк до 1% покрывает комиссию только у Visa." },
      { title: "Visa или Mastercard выбирает Pionex", text: "Сеть зависит от страны, где вы прошли проверку личности. Какая достанется вам, приложение покажет при оформлении." },
      { title: "В России карта не платит", text: "Оплата не проходит у продавцов из России, Беларуси, Украины и ещё пяти стран. За рубежом и в зарубежных сервисах карта работает." },
      { title: "Редко используемую карту могут закрыть", text: "Осенью 2026 года Pionex закрывал такие карты без повторного выпуска. Деньги возвращались на основной счёт. Платите картой регулярно." },
      { title: "Одобрение не гарантировано", text: "Нужна проверка личности на Pionex, заявку могут отклонить. Держите на карте сумму на траты, а не все сбережения." },
    ],
    fit: "Карта подходит, если у вас уже есть USDT и вы платите за зарубежные сервисы или живёте за границей.",
    cta: "Меня это устраивает, оформить карту",
    note: "Кнопка ведёт на официальный сайт Pionex, оформление проходит там.",
    srcLabel: "Источники:", srcPionex: "обзор карты от Pionex", srcUser: "рассказ владельца закрытой карты",
    artTitle: "Коротко: что нужно знать до заказа",
    rvBadge: "Отзывы",
    rvTitle: "Что говорят о карте\nнезависимые обзоры",
    rvDesc: "Мы не придумываем отзывы. Здесь оценки с других сайтов, со ссылками, вместе с плюсами и претензиями.",
    goodLabel: "Что хвалят", badLabel: "На что жалуются",
    opinions: [
      { source: "CryptoCardsGuru, обзор карты", score: "5,3 из 10", good: "Быстрый способ тратить USDT, который уже лежит на Pionex. Годовой платы и платы за простой нет.", bad: "Только виртуальная карта, банк-выпускающий не назван, неактивные карты закрывали." },
      { source: "Блог Банкира, личный опыт", score: "Владелец карты", good: "Автор отметил доступность, бесплатность, кэшбэк, процент на остаток и работу с Apple Pay и Google Pay.", bad: "Карту закрыли после 4 месяцев без операций. Деньги вернулись на основной счёт." },
      { source: "Trustpilot, отзывы о бирже Pionex", score: "2,5 из 5", good: "Хвалят торговых ботов, низкие комиссии и понятное приложение.", bad: "Жалуются на блокировки счетов и внезапные проверки документов. Оценка на 3 декабря 2026 года, 647 отзывов." },
    ],
    rvMore: { label: "Подробный разбор отзывов о Pionex", href: "/blog/pionex-otzyvy" },
  },
  en: {
    badge: "No sugarcoating",
    title: "What to know before you order",
    desc: "The card is handy, but it has limits. Better to learn them now than after you sign up.",
    facts: [
      { title: "Virtual card only", text: "No plastic is issued right now. You pay online and by phone with Apple Pay or Google Pay. Top-ups are in USDT only." },
      { title: "Free to get, but purchases carry a fee", text: "Issuance and upkeep cost nothing. Visa charges 1% per purchase, Mastercard up to 3.5%. Cashback of up to 1% offsets the fee on Visa only." },
      { title: "Pionex picks Visa or Mastercard", text: "The network depends on the country where you passed identity verification. The app shows yours when you apply." },
      { title: "Some merchants are blocked", text: "Payments fail at merchants from Russia, Belarus, Ukraine and five more countries. Elsewhere the card works." },
      { title: "Rarely used cards can be closed", text: "In autumn 2026 Pionex closed such cards with no reissue. Funds went back to the main account. Use the card regularly." },
      { title: "Approval is not guaranteed", text: "You need identity verification on Pionex and an application can be declined. Keep spending money on the card, not all your savings." },
    ],
    fit: "The card fits if you already hold USDT and pay for international services or live abroad.",
    cta: "That works for me, get the card",
    note: "The button opens the official Pionex website, where you complete the order.",
    srcLabel: "Sources:", srcPionex: "Pionex card review", srcUser: "a cardholder's account of a closed card (in Russian)",
    artTitle: "In short: what to know before you order",
    rvBadge: "Reviews",
    rvTitle: "What independent reviews\nsay about the card",
    rvDesc: "We do not invent testimonials. These are ratings from other sites, with links, praise and complaints alike.",
    goodLabel: "Praised", badLabel: "Criticized",
    opinions: [
      { source: "Crypto Card Advisor, card review", score: "4.8 of 10", good: "The card works and the fees are readable: 1% on Visa, no annual fee, no inactivity fee.", bad: "Virtual only, USDT only, and inactive cards were cancelled in batches in 2026." },
      { source: "Blog Bankira, personal experience", score: "Cardholder", good: "The author valued easy access, zero cost, cashback, interest on the balance and Apple Pay and Google Pay support.", bad: "The card was closed after 4 months without use. The money returned to the main account." },
      { source: "Trustpilot, Pionex exchange reviews", score: "2.5 of 5", good: "Users praise the trading bots, low fees and a clear app.", bad: "Users complain about account freezes and sudden document checks. Rating as of December 3, 2026, 647 reviews." },
    ],
    rvMore: { label: "Our full Pionex Card review", href: "/en/blog/pionex-card-review" },
  },
  de: {
    badge: "Ohne Schönfärberei",
    title: "Was Sie vor der Bestellung wissen sollten",
    desc: "Die Karte ist praktisch, hat aber Grenzen. Besser jetzt davon erfahren als nach der Anmeldung.",
    facts: [
      { title: "Nur virtuelle Karte", text: "Plastikkarten gibt es derzeit nicht. Bezahlt wird online und per Handy mit Apple Pay oder Google Pay. Aufladen nur in USDT." },
      { title: "Kostenlos, aber Käufe kosten Gebühr", text: "Ausgabe und Führung sind gratis. Visa nimmt 1% pro Kauf, Mastercard bis zu 3,5%. Cashback bis 1% gleicht die Gebühr nur bei Visa aus." },
      { title: "Pionex wählt Visa oder Mastercard", text: "Das Netzwerk hängt vom Land Ihrer Identitätsprüfung ab. Die App zeigt es beim Antrag." },
      { title: "Manche Händler sind gesperrt", text: "Zahlungen scheitern bei Händlern aus Russland, Belarus, der Ukraine und fünf weiteren Ländern." },
      { title: "Selten genutzte Karten können geschlossen werden", text: "Im Herbst 2026 schloss Pionex solche Karten ohne Neuausgabe. Das Geld ging aufs Hauptkonto zurück. Nutzen Sie die Karte regelmäßig." },
      { title: "Keine Garantie auf Zusage", text: "Nötig ist eine Identitätsprüfung bei Pionex, Anträge können abgelehnt werden. Halten Sie nur Ausgabengeld auf der Karte." },
    ],
    fit: "Die Karte passt, wenn Sie bereits USDT halten und internationale Dienste bezahlen oder im Ausland leben.",
    cta: "Das passt für mich, Karte bestellen",
    note: "Der Button führt zur offiziellen Pionex-Website, dort schließen Sie die Bestellung ab.",
    srcLabel: "Quellen:", srcPionex: "Kartenübersicht von Pionex", srcUser: "Bericht eines Karteninhabers (Russisch)",
    artTitle: "Kurz: was Sie vor der Bestellung wissen sollten",
    rvBadge: "Erfahrungen",
    rvTitle: "Was unabhängige Tests\nüber die Karte sagen",
    rvDesc: "Wir erfinden keine Erfahrungsberichte. Hier stehen Bewertungen anderer Seiten, mit Links, Lob und Kritik.",
    goodLabel: "Gelobt", badLabel: "Kritisiert",
    opinions: [
      { source: "Crypto Card Advisor, Kartentest", score: "4,8 von 10", good: "Die Karte funktioniert, die Gebühren sind klar: 1% bei Visa, keine Jahres- und keine Inaktivitätsgebühr.", bad: "Nur virtuell, nur USDT, inaktive Karten wurden 2026 stapelweise gekündigt." },
      { source: "Blog Bankira, eigene Erfahrung", score: "Karteninhaber", good: "Der Autor schätzte Zugang, Nullkosten, Cashback, Zinsen aufs Guthaben und Apple Pay sowie Google Pay.", bad: "Die Karte wurde nach 4 Monaten ohne Nutzung geschlossen. Das Geld kam aufs Hauptkonto zurück." },
      { source: "Trustpilot, Bewertungen der Börse Pionex", score: "2,5 von 5", good: "Nutzer loben Trading-Bots, niedrige Gebühren und die klare App.", bad: "Nutzer klagen über Kontosperren und plötzliche Dokumentenprüfungen. Stand 3. Dezember 2026, 647 Bewertungen." },
    ],
  },
  es: {
    badge: "Sin adornos",
    title: "Lo que conviene saber antes de pedirla",
    desc: "La tarjeta es práctica, pero tiene límites. Mejor conocerlos ahora que después del registro.",
    facts: [
      { title: "Solo tarjeta virtual", text: "Ahora no se emite plástico. Se paga en línea y con el móvil mediante Apple Pay o Google Pay. Recargas solo en USDT." },
      { title: "Gratis, pero las compras llevan comisión", text: "Emisión y mantenimiento no cuestan nada. Visa cobra 1% por compra, Mastercard hasta 3,5%. El reembolso de hasta 1% compensa la comisión solo en Visa." },
      { title: "Pionex elige Visa o Mastercard", text: "La red depende del país donde verificó su identidad. La app la muestra al solicitar." },
      { title: "Algunos comercios están bloqueados", text: "Los pagos fallan en comercios de Rusia, Bielorrusia, Ucrania y cinco países más." },
      { title: "Pueden cerrar tarjetas poco usadas", text: "En otoño de 2026 Pionex cerró esas tarjetas sin reemisión. El dinero volvió a la cuenta principal. Use la tarjeta con regularidad." },
      { title: "La aprobación no está garantizada", text: "Hace falta verificar la identidad en Pionex y la solicitud puede rechazarse. Guarde en la tarjeta dinero para gastos, no todos sus ahorros." },
    ],
    fit: "La tarjeta encaja si ya tiene USDT y paga servicios internacionales o vive en el extranjero.",
    cta: "Me sirve, pedir la tarjeta",
    note: "El botón abre el sitio oficial de Pionex, donde se completa el pedido.",
    srcLabel: "Fuentes:", srcPionex: "reseña de la tarjeta de Pionex", srcUser: "relato de un titular (en ruso)",
    artTitle: "En breve: lo que conviene saber antes de pedirla",
    rvBadge: "Opiniones",
    rvTitle: "Qué dicen las reseñas\nindependientes",
    rvDesc: "No inventamos testimonios. Son valoraciones de otros sitios, con enlaces, elogios y quejas.",
    goodLabel: "Elogian", badLabel: "Critican",
    opinions: [
      { source: "Crypto Card Advisor, reseña", score: "4,8 de 10", good: "La tarjeta funciona y las comisiones son claras: 1% en Visa, sin cuota anual ni por inactividad.", bad: "Solo virtual, solo USDT, y en 2026 se cancelaron tarjetas inactivas por lotes." },
      { source: "Blog Bankira, experiencia personal", score: "Titular", good: "El autor valoró el acceso, el coste cero, el reembolso, el interés sobre el saldo y Apple Pay y Google Pay.", bad: "La tarjeta se cerró tras 4 meses sin uso. El dinero volvió a la cuenta principal." },
      { source: "Trustpilot, opiniones sobre Pionex", score: "2,5 de 5", good: "Elogian los bots de trading, las comisiones bajas y una app clara.", bad: "Se quejan de bloqueos de cuentas y verificaciones repentinas. Dato del 3 de diciembre de 2026, 647 opiniones." },
    ],
  },
  pt: {
    badge: "Sem enfeites",
    title: "O que saber antes de pedir",
    desc: "O cartão é prático, mas tem limites. Melhor conhecê-los agora do que depois do cadastro.",
    facts: [
      { title: "Só cartão virtual", text: "Não há plástico no momento. Paga-se online e pelo celular com Apple Pay ou Google Pay. Recarga só em USDT." },
      { title: "Grátis, mas compras têm taxa", text: "Emissão e manutenção não custam nada. A Visa cobra 1% por compra, a Mastercard até 3,5%. O cashback de até 1% compensa a taxa só na Visa." },
      { title: "A Pionex escolhe Visa ou Mastercard", text: "A bandeira depende do país onde você verificou a identidade. O app mostra no pedido." },
      { title: "Alguns lojistas são bloqueados", text: "Pagamentos falham em lojistas da Rússia, Belarus, Ucrânia e mais cinco países." },
      { title: "Cartões pouco usados podem ser fechados", text: "No outono de 2026 a Pionex fechou esses cartões sem reemissão. O dinheiro voltou à conta principal. Use o cartão com regularidade." },
      { title: "Aprovação não é garantida", text: "É preciso verificar a identidade na Pionex e o pedido pode ser recusado. Deixe no cartão o valor de gastos, não toda a reserva." },
    ],
    fit: "O cartão serve se você já tem USDT e paga serviços internacionais ou mora fora.",
    cta: "Serve para mim, pedir o cartão",
    note: "O botão abre o site oficial da Pionex, onde o pedido é concluído.",
    srcLabel: "Fontes:", srcPionex: "análise do cartão pela Pionex", srcUser: "relato de um titular (em russo)",
    artTitle: "Resumo: o que saber antes de pedir",
    rvBadge: "Avaliações",
    rvTitle: "O que dizem as análises\nindependentes",
    rvDesc: "Não inventamos depoimentos. São notas de outros sites, com links, elogios e queixas.",
    goodLabel: "Elogiam", badLabel: "Criticam",
    opinions: [
      { source: "Crypto Card Advisor, análise", score: "4,8 de 10", good: "O cartão funciona e as taxas são claras: 1% na Visa, sem anuidade e sem taxa de inatividade.", bad: "Só virtual, só USDT, e em 2026 cartões inativos foram cancelados em lotes." },
      { source: "Blog Bankira, experiência pessoal", score: "Titular", good: "O autor valorizou o acesso, o custo zero, o cashback, o rendimento do saldo e Apple Pay e Google Pay.", bad: "O cartão foi fechado após 4 meses sem uso. O dinheiro voltou à conta principal." },
      { source: "Trustpilot, avaliações da Pionex", score: "2,5 de 5", good: "Elogiam os bots de trading, as taxas baixas e o app claro.", bad: "Reclamam de bloqueios de conta e verificações repentinas. Dado de 3 de dezembro de 2026, 647 avaliações." },
    ],
  },
  it: {
    badge: "Senza fronzoli",
    title: "Cosa sapere prima di ordinare",
    desc: "La carta è comoda, ma ha dei limiti. Meglio conoscerli ora che dopo la registrazione.",
    facts: [
      { title: "Solo carta virtuale", text: "Al momento non c'è plastica. Si paga online e con il telefono tramite Apple Pay o Google Pay. Ricariche solo in USDT." },
      { title: "Gratis, ma gli acquisti hanno una commissione", text: "Emissione e gestione non costano nulla. Visa prende l'1% per acquisto, Mastercard fino al 3,5%. Il cashback fino all'1% copre la commissione solo su Visa." },
      { title: "Pionex sceglie Visa o Mastercard", text: "Il circuito dipende dal paese in cui avete verificato l'identità. L'app lo mostra alla richiesta." },
      { title: "Alcuni esercenti sono bloccati", text: "I pagamenti falliscono presso esercenti di Russia, Bielorussia, Ucraina e altri cinque paesi." },
      { title: "Le carte poco usate possono essere chiuse", text: "Nell'autunno 2026 Pionex ha chiuso queste carte senza riemissione. Il denaro è tornato sul conto principale. Usate la carta con regolarità." },
      { title: "L'approvazione non è garantita", text: "Serve la verifica dell'identità su Pionex e la richiesta può essere respinta. Tenete sulla carta il denaro per le spese, non tutti i risparmi." },
    ],
    fit: "La carta è adatta se avete già USDT e pagate servizi internazionali o vivete all'estero.",
    cta: "Mi va bene, ordina la carta",
    note: "Il pulsante apre il sito ufficiale di Pionex, dove si completa l'ordine.",
    srcLabel: "Fonti:", srcPionex: "recensione della carta di Pionex", srcUser: "racconto di un titolare (in russo)",
    artTitle: "In breve: cosa sapere prima di ordinare",
    rvBadge: "Recensioni",
    rvTitle: "Cosa dicono le recensioni\nindipendenti",
    rvDesc: "Non inventiamo testimonianze. Sono valutazioni di altri siti, con link, lodi e critiche.",
    goodLabel: "Apprezzato", badLabel: "Criticato",
    opinions: [
      { source: "Crypto Card Advisor, recensione", score: "4,8 su 10", good: "La carta funziona e le commissioni sono chiare: 1% su Visa, nessun canone annuo né di inattività.", bad: "Solo virtuale, solo USDT, e nel 2026 le carte inattive sono state annullate a blocchi." },
      { source: "Blog Bankira, esperienza personale", score: "Titolare", good: "L'autore ha apprezzato accesso, costo zero, cashback, interessi sul saldo e Apple Pay e Google Pay.", bad: "La carta è stata chiusa dopo 4 mesi senza utilizzo. Il denaro è tornato sul conto principale." },
      { source: "Trustpilot, recensioni di Pionex", score: "2,5 su 5", good: "Si lodano i bot di trading, le commissioni basse e l'app chiara.", bad: "Si lamentano blocchi dei conti e verifiche improvvise. Dato del 3 dicembre 2026, 647 recensioni." },
    ],
  },
  fr: {
    badge: "Sans fard",
    title: "À savoir avant de commander",
    desc: "La carte est pratique, mais elle a des limites. Mieux vaut les connaître maintenant qu'après l'inscription.",
    facts: [
      { title: "Carte virtuelle uniquement", text: "Pas de plastique pour l'instant. On paie en ligne et au téléphone avec Apple Pay ou Google Pay. Recharge en USDT uniquement." },
      { title: "Gratuite, mais les achats ont des frais", text: "L'émission et la tenue ne coûtent rien. Visa prend 1% par achat, Mastercard jusqu'à 3,5%. Le cashback jusqu'à 1% ne compense les frais que sur Visa." },
      { title: "Pionex choisit Visa ou Mastercard", text: "Le réseau dépend du pays où vous avez vérifié votre identité. L'appli l'indique lors de la demande." },
      { title: "Certains marchands sont bloqués", text: "Les paiements échouent chez les marchands de Russie, Biélorussie, Ukraine et cinq autres pays." },
      { title: "Une carte peu utilisée peut être fermée", text: "À l'automne 2026, Pionex a fermé ces cartes sans réémission. L'argent est revenu sur le compte principal. Utilisez la carte régulièrement." },
      { title: "L'accord n'est pas garanti", text: "Il faut vérifier son identité chez Pionex et la demande peut être refusée. Gardez sur la carte l'argent des dépenses, pas toute votre épargne." },
    ],
    fit: "La carte convient si vous détenez déjà des USDT et payez des services internationaux ou vivez à l'étranger.",
    cta: "Cela me convient, commander la carte",
    note: "Le bouton ouvre le site officiel de Pionex, où la commande se termine.",
    srcLabel: "Sources :", srcPionex: "présentation de la carte par Pionex", srcUser: "récit d'un titulaire (en russe)",
    artTitle: "En bref : à savoir avant de commander",
    rvBadge: "Avis",
    rvTitle: "Ce que disent les tests\nindépendants",
    rvDesc: "Nous n'inventons pas de témoignages. Ce sont des notes d'autres sites, avec liens, éloges et critiques.",
    goodLabel: "Apprécié", badLabel: "Critiqué",
    opinions: [
      { source: "Crypto Card Advisor, test", score: "4,8 sur 10", good: "La carte fonctionne et les frais sont lisibles : 1% sur Visa, ni cotisation annuelle ni frais d'inactivité.", bad: "Virtuelle uniquement, USDT uniquement, et des cartes inactives ont été annulées par lots en 2026." },
      { source: "Blog Bankira, expérience personnelle", score: "Titulaire", good: "L'auteur a apprécié l'accès, le coût nul, le cashback, les intérêts sur le solde et Apple Pay et Google Pay.", bad: "La carte a été fermée après 4 mois sans utilisation. L'argent est revenu sur le compte principal." },
      { source: "Trustpilot, avis sur Pionex", score: "2,5 sur 5", good: "Les utilisateurs saluent les bots de trading, les frais bas et l'appli claire.", bad: "Ils se plaignent de blocages de comptes et de contrôles soudains. Note au 3 décembre 2026, 647 avis." },
    ],
  },
};

const OPINION_URLS = (lang: Lang) => [lang === "ru" ? SRC.guru : SRC.advisor, SRC.closed, SRC.trustpilot];

function Sources({ c, className }: { c: Copy; className?: string }) {
  return (
    <p className={className} style={{ fontSize: 12, lineHeight: 1.6 }}>
      {c.srcLabel}{" "}
      <a href={SRC.pionex} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">{c.srcPionex}</a>,{" "}
      <a href={SRC.closed} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">{c.srcUser}</a>.
    </p>
  );
}

/* Homepage: full "what to know before ordering" section */
export function BeforeOrderSection() {
  const { lang } = useI18n();
  const c = COPY[lang] ?? COPY.en;
  return (
    <section id="before-order" className="py-20 px-5 md:px-10">
      <div className="max-w-[1160px] mx-auto">
        <div className="section-head mb-2">
          <div className="section-badge">{c.badge}</div>
          <h2 className="section-title mb-4">{c.title}</h2>
          <p className="text-[17px] leading-[1.7]" style={{ color: "var(--text2)", textWrap: "pretty" }}>{c.desc}</p>
        </div>
        <ol className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10 list-none p-0" style={{ alignItems: "stretch" }}>
          {c.facts.map((f, i) => (
            <li key={i} className="glass-card p-6 flex flex-col h-full">
              <span className="text-xs font-bold mb-3" style={{ color: "var(--accent-color)", fontFamily: "'JetBrains Mono', monospace" }}>{String(i + 1).padStart(2, "0")}</span>
              <h3 className="text-base font-bold mb-2" style={{ letterSpacing: "-0.3px" }}>{f.title}</h3>
              <p className="text-[13.5px] leading-[1.7]" style={{ color: "var(--text2)" }}>{f.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 text-center mx-auto" style={{ maxWidth: 640 }}>
          <p className="text-[15px] leading-[1.7] mb-6" style={{ color: "var(--text)", textWrap: "balance" }}>{c.fit}</p>
          <a href={signupUrlFor(lang)} target="_blank" rel="sponsored noopener" className="btn-primary" data-cta="before-order">{c.cta}</a>
          <p className="mt-4 text-xs" style={{ color: "var(--text3)" }}>{c.note}</p>
          <Sources c={c} className="mt-3" />
        </div>
      </div>
    </section>
  );
}

/* Homepage: opinions from independent sources, each linked */
export function ReviewsSection() {
  const { lang } = useI18n();
  const c = COPY[lang] ?? COPY.en;
  const urls = OPINION_URLS(lang);
  return (
    <section id="reviews" className="py-20 px-5 md:px-10">
      <div className="max-w-[1160px] mx-auto">
        <div className="section-head mb-2">
          <div className="section-badge">{c.rvBadge}</div>
          <h2 className="section-title mb-4" style={{ whiteSpace: "pre-line" }}>{c.rvTitle}</h2>
          <p className="text-[17px] leading-[1.7]" style={{ color: "var(--text2)", textWrap: "pretty" }}>{c.rvDesc}</p>
        </div>
        <div className="grid md:grid-cols-3 gap-5 mt-10" style={{ alignItems: "stretch" }}>
          {c.opinions.map((o, i) => (
            <article key={i} className="review-card flex flex-col h-full">
              <div className="text-2xl font-bold mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif", color: "var(--accent-color)" }}>{o.score}</div>
              <a href={urls[i]} target="_blank" rel="noopener noreferrer" className="text-[13px] font-bold underline underline-offset-2 mb-4">{o.source}</a>
              <div className="text-xs font-bold uppercase mb-1" style={{ color: "var(--text3)", letterSpacing: "0.5px" }}>{c.goodLabel}</div>
              <p className="text-sm leading-[1.7] mb-4" style={{ color: "var(--text2)" }}>{o.good}</p>
              <div className="text-xs font-bold uppercase mb-1" style={{ color: "var(--text3)", letterSpacing: "0.5px" }}>{c.badLabel}</div>
              <p className="text-sm leading-[1.7]" style={{ color: "var(--text2)" }}>{o.bad}</p>
            </article>
          ))}
        </div>
        {c.rvMore && (
          <p className="mt-8 text-center text-sm">
            <Link to={c.rvMore.href} className="underline underline-offset-2" style={{ color: "var(--accent-color)" }}>{c.rvMore.label}</Link>
          </p>
        )}
      </div>
    </section>
  );
}

/* Article: compact honest box with the order button, placed mid-text */
export function ArticleOrderBox({ lang, showButton = true }: { lang: string; showButton?: boolean }) {
  const c = COPY[lang as Lang] ?? COPY.en;
  return (
    <aside className="my-10 rounded-2xl border border-primary/25 p-6 md:p-7" aria-label={c.artTitle}
      style={{ background: "linear-gradient(135deg, hsl(var(--primary) / 0.08), hsl(var(--primary) / 0.02))" }}>
      <h3 className="text-foreground font-bold mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.15rem", lineHeight: 1.35 }}>{c.artTitle}</h3>
      <ul className="space-y-2.5 mb-5">
        {c.facts.map((f, i) => (
          <li key={i} className="text-[0.92rem] text-muted-foreground" style={{ lineHeight: 1.65 }}>
            <strong className="text-foreground">{f.title}.</strong> {f.text}
          </li>
        ))}
      </ul>
      {showButton && (
        <>
          <a href={signupUrlFor(lang)} target="_blank" rel="sponsored noopener" data-cta="article-mid"
            className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-primary-foreground bg-primary hover:opacity-90 transition-all">
            {c.cta}
          </a>
          <p className="mt-3 text-xs text-muted-foreground">{c.note}</p>
        </>
      )}
      <Sources c={c} className="mt-2 text-muted-foreground" />
    </aside>
  );
}
