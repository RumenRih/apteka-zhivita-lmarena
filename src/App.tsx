import {
  ArrowUp,
  ArrowUpRight,
  Bookmark,
  Check,
  ChevronDown,
  CircleCheck,
  Clock3,
  MapPin,
  Menu,
  Navigation,
  Phone,
  ShieldCheck,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

const phone = "+359 52 607 033";
const phoneLink = "tel:+35952607033";
const street = "бул. Владислав Варненчик №65";
const placeLink = "https://maps.app.goo.gl/f5DCPwR8jh4D6vYF6";
const coordinates = encodeURIComponent("43.2119803,27.9053072");
const directionsLink =
  `https://www.google.com/maps/dir/?api=1&destination=${coordinates}&destination_place_id=ChIJGYGcsn5UpEARtwK5WuxsbI8`;
const wazeLink = `https://www.waze.com/ul?ll=${coordinates}&navigate=yes`;

const navigation = [
  { id: "nachalo", label: "Начало" },
  { id: "uslugi", label: "Услуги" },
  { id: "za-nas", label: "За нас" },
  { id: "lokatsiya", label: "Как да стигнете" },
  { id: "kontakti", label: "Контакти" },
];

const reasons = [
  "Работим 24/7",
  "Бързо обслужване",
  "Лесен достъп",
  "Професионални фармацевти",
  "Централна локация",
  "Приготвяне на екстемпорални лекарствени форми по лекарско предписание",
];

function MortarIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m27 20 9.8-13a3.4 3.4 0 1 1 5.3 4.2L34 20M36.5 8.3l5.1 4.1M8 25c0 8 5.5 12.9 12 14v3h10v-3c6.8-1.1 12-6.6 12-14M30 39H20" />
      <rect x="6" y="20" width="38" height="5" rx="2.5" />
      <path d="M12.5 29c.5 2 1.7 3.6 3.3 4.8" />
    </svg>
  );
}

const services = [
  {
    Icon: MortarIcon,
    title: "Приготвяне на екстемпорални лекарствени форми",
    text: "Приготвяме лекарства по рецепта във Варна с гарантирано качество.",
    href: "https://ekstemporalni.aptekazhivita24.bg/",
  },
  {
    Icon: ShieldCheck,
    title: "Качество, на което можете да се доверите",
    text: "Лицензирана аптека с професионално обслужване от квалифицирани фармацевти.",
  },
  {
    Icon: Clock3,
    title: "Денонощно обслужване",
    text: "Отворено 24 часа в денонощието, включително през почивните и празничните дни.",
  },
];

const questions = [
  {
    title: "Работи ли аптеката през нощта?",
    answer: "Да. Аптека Живита работи 24 часа в денонощието, 7 дни в седмицата, включително през почивните и празничните дни.",
  },
  {
    title: "Приготвяте ли лекарства по рецепта?",
    answer: "Да. Приготвяме капки, разтвори, прахчета, мази, кремове, суспензии и глобули по лекарско предписание. Носете рецептата си или ни се обадете предварително за информация.",
  },
  {
    title: "Как да проверя дали определен продукт е наличен?",
    answer: <>Обадете се на <a href={phoneLink}>{phone}</a> по всяко време. Нашият екип ще провери наличността.</>,
  },
];

function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <a className="brand" href="#nachalo" onClick={onClick} aria-label="Денонощна Аптека Живита, начало">
      <img src="./images/zhivita-mark.svg" width="48" height="48" alt="" />
      <span className="brand-type" aria-hidden="true">
        <span>ДЕНОНОЩНА АПТЕКА</span>
        <strong>ЖИВИТА</strong>
      </span>
    </a>
  );
}

function WazeButton() {
  return (
    <a className="button button-outline" href={wazeLink} aria-label="Навигация с Waze">
      <Navigation aria-hidden="true" />Навигация
    </a>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("nachalo");
  const header = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = navigation.map(({ id }) => document.getElementById(id));
    let frame = 0;
    function syncActive() {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const readingLine = Math.min(230, window.innerHeight * 0.3);
        let current = navigation[0].id;
        sections.forEach((section) => {
          if (section && section.getBoundingClientRect().top <= readingLine) current = section.id;
        });
        if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) {
          current = "kontakti";
        }
        setActive(current);
      });
    }
    syncActive();
    window.addEventListener("scroll", syncActive, { passive: true });
    window.addEventListener("resize", syncActive);
    return () => {
      window.removeEventListener("scroll", syncActive);
      window.removeEventListener("resize", syncActive);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    const closeOnOutsidePress = (event: PointerEvent) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    window.addEventListener("pointerdown", closeOnOutsidePress);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("pointerdown", closeOnOutsidePress);
    };
  }, [menuOpen]);

  function links() {
    return navigation.map(({ id, label }) => (
      <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined} onClick={() => setMenuOpen(false)}>
        {label}
      </a>
    ));
  }

  return (
    <header className="site-header" ref={header}>
      <div className="wrap header-inner">
        <Brand onClick={() => setMenuOpen(false)} />
        <nav className="desktop-nav" aria-label="Основна навигация">{links()}</nav>
        <div className="header-actions">
          <a className="button button-primary header-phone" href={phoneLink} aria-label={`Обади се на ${phone}`}>
            <Phone aria-hidden="true" /> <span>{phone}</span>
          </a>
          <button
            className="menu-toggle"
            type="button"
            ref={menuButton}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Затвори менюто" : "Отвори менюто"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>
      <nav id="mobile-navigation" className="mobile-nav" aria-label="Основна навигация" hidden={!menuOpen}>
        <div className="wrap">{links()}</div>
      </nav>
    </header>
  );
}

function ContactDetails({ compact = false }: { compact?: boolean }) {
  return (
    <ul className={compact ? "contact-list contact-list-compact" : "contact-list"}>
      <li>
        <MapPin aria-hidden="true" />
        <div>
          {!compact && <span className="contact-label">Адрес</span>}
          <a href={placeLink} target="_blank" rel="noopener noreferrer">{street}, Варна</a>
        </div>
      </li>
      <li>
        <Phone aria-hidden="true" />
        <div>
          {!compact && <span className="contact-label">Телефон</span>}
          <a href={phoneLink}>{phone}</a>
        </div>
      </li>
      <li>
        <Clock3 aria-hidden="true" />
        <div>
          {!compact && <span className="contact-label">Работно време</span>}
          <span>Денонощно, 7 дни в седмицата</span>
        </div>
      </li>
    </ul>
  );
}

function App({ initialYear = new Date().getFullYear() }: { initialYear?: number }) {
  const [copyrightYear, setCopyrightYear] = useState(initialYear);
  const [saving, setSaving] = useState(false);
  const saveTimer = useRef<number | undefined>(undefined);

  useEffect(() => setCopyrightYear(new Date().getFullYear()), []);
  useEffect(() => () => window.clearTimeout(saveTimer.current), []);

  function announceDownload() {
    window.clearTimeout(saveTimer.current);
    setSaving(true);
    saveTimer.current = window.setTimeout(() => setSaving(false), 6000);
  }

  return (
    <>
      <a className="skip-link" href="#main-content">Към съдържанието</a>
      <Header />

      <main id="main-content" tabIndex={-1}>
        <section id="nachalo" className="hero" aria-labelledby="hero-title">
          <img className="hero-photo" src="./images/pharmacy-hero.jpg" alt="" width="2063" height="762" fetchPriority="high" />
          <div className="hero-wash" aria-hidden="true" />
          <div className="wrap hero-inner">
            <div className="hero-copy">
              <p className="eyebrow hero-eyebrow"><Clock3 aria-hidden="true" /> ОТВОРЕНО ДЕНОНОЩНО <span aria-hidden="true">·</span> 24/7</p>
              <h1 id="hero-title">Денонощна<br />аптека <span>Живита</span></h1>
              <p className="hero-description">На разположение сме по всяко време за вашите спешни нужди.</p>
              <div className="hero-actions">
                <a className="button button-primary" href={phoneLink}><Phone aria-hidden="true" />Обади се</a>
                <WazeButton />
                <a className="button button-quiet" href="./apteka-zhivita.vcf" download="apteka-zhivita.vcf" onClick={announceDownload}><Bookmark aria-hidden="true" />Запази адреса</a>
              </div>
            </div>
          </div>
        </section>

        <section className="quick-access" aria-labelledby="quick-title">
          <div className="wrap quick-layout">
            <div className="quick-intro">
              <p className="eyebrow rule-eyebrow">За спешни случаи (24/7)</p>
              <h2 id="quick-title">Запазете нашата локация</h2>
              <p className="quick-hours">Работим 24 часа / 7 дни в седмицата.</p>
              <ul className="quick-facts">
                <li><MapPin aria-hidden="true" /><a href={placeLink} target="_blank" rel="noopener noreferrer">{street}, Варна</a></li>
                <li><Phone aria-hidden="true" /><a href={phoneLink}>{phone}</a></li>
              </ul>
            </div>
            <div className="quick-scan">
              <a className="qr-frame" href={directionsLink} target="_blank" rel="noopener noreferrer" aria-label="QR код: отвори маршрут до Аптека Живита в Google Maps">
                <img src="./images/zhivita-qr.svg" alt="" width="152" height="152" />
              </a>
              <div className="scan-copy">
                <h3>Бързи насоки</h3>
                <p>Сканирайте с телефона си за бърза навигация чрез Google Maps.</p>
                <a className="text-link" href={directionsLink} target="_blank" rel="noopener noreferrer">Отвори в Google Maps <ArrowUpRight aria-hidden="true" /></a>
              </div>
            </div>
          </div>
        </section>

        <section id="uslugi" className="services section-space" aria-labelledby="services-title">
          <div className="wrap">
            <div className="section-heading centered-heading">
              <p className="eyebrow">С какво помагаме</p>
              <h2 id="services-title">Нашите услуги</h2>
            </div>
            <ul className="services-grid">
              {services.map(({ Icon, title, text, href }) => (
                <li key={title} className="service">
                  <span className="service-icon"><Icon className="service-symbol" aria-hidden="true" /></span>
                  <h3>
                    {href ? (
                      <a
                        className="underline underline-offset-4"
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${title}: към сайта за екстемпорални лекарства (отваря се в нов раздел)`}
                      >
                        {title}
                      </a>
                    ) : title}
                  </h3>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="za-nas" className="about section-space" aria-labelledby="about-title">
          <div className="wrap about-layout">
            <img className="about-photo" src="./images/compounding.jpg" alt="Фармацевт приготвя лекарство в порцеланово хаванче" width="1536" height="1024" loading="lazy" />
            <div className="about-copy">
              <p className="eyebrow rule-eyebrow">Аптека Живита</p>
              <h2 id="about-title">Защо да изберете нас?</h2>
              <p>Професионално обслужване в центъра на Варна, по всяко време на денонощието.</p>
              <ul className="reasons-list">
                {reasons.map((reason) => (
                  <li key={reason}><span className="reason-check"><Check aria-hidden="true" /></span>{reason}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="lokatsiya" className="location section-space" aria-labelledby="location-title">
          <div className="wrap location-layout">
            <div className="location-copy">
              <p className="eyebrow rule-eyebrow">Намерете ни във Варна</p>
              <h2 id="location-title">Как да стигнете?</h2>
              <ContactDetails />
              <a className="button button-primary map-button" href={directionsLink} target="_blank" rel="noopener noreferrer">
                <Navigation aria-hidden="true" />Отвори в Google Maps<ArrowUpRight aria-hidden="true" />
              </a>
            </div>
            <figure className="map-preview">
              <a className="map-preview-link" href={placeLink} target="_blank" rel="noopener noreferrer" aria-label="Виж Денонощна аптека Живита на картата в Google Maps">
                <img className="map-art" src="./images/varna-map.svg" alt="" width="820" height="410" loading="lazy" />
                <span className="map-pin" aria-hidden="true">
                  <svg viewBox="0 0 42 52" fill="none">
                    <path d="M21 1C10.5 1 2 9.6 2 20.1c0 12.3 13.3 25.8 17.6 30a2 2 0 0 0 2.8 0C26.7 46 40 32.4 40 20.1 40 9.6 31.5 1 21 1Z" fill="currentColor" stroke="white" strokeWidth="2" />
                    <path d="M21 13v14m-7-7h14" stroke="white" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                </span>
                <span className="map-name"><strong>Аптека Живита</strong><span>Денонощно · 24/7</span></span>
              </a>
              <figcaption>© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a></figcaption>
            </figure>
          </div>
        </section>

        <section id="vaprosi" className="faq" aria-labelledby="faq-title">
          <div className="wrap faq-layout">
            <div className="faq-heading">
              <h2 id="faq-title">Често задавани въпроси</h2>
              <p>Имате друг въпрос? Обадете ни се по всяко време.</p>
              <a className="faq-phone" href={phoneLink}><Phone aria-hidden="true" />{phone}</a>
            </div>
            <div className="faq-items">
              {questions.map(({ title, answer }) => (
                <details key={title} name="apteka-faq">
                  <summary>{title}<ChevronDown aria-hidden="true" /></summary>
                  <div className="faq-answer"><p>{answer}</p></div>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer id="kontakti" className="footer">
        <div className="wrap">
          <div className="footer-main">
            <div className="footer-brand">
              <Brand />
              <p>
                <a
                  className="underline underline-offset-4"
                  href="https://aptekazhivita24.bg"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Основен сайт: aptekazhivita24.bg"
                  aria-label="Денонощна аптека във Варна. Основен сайт на Аптека Живита (отваря се в нов раздел)"
                >
                  Денонощна аптека във Варна. <ArrowUpRight className="inline" size={14} aria-hidden="true" />
                </a>
              </p>
            </div>
            <nav className="footer-nav" aria-labelledby="footer-nav-title">
              <h2 id="footer-nav-title">Навигация</h2>
              <ul>
                {navigation.slice(0, 4).map(({ id, label }) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}
                <li><a href="#vaprosi">Често задавани въпроси</a></li>
              </ul>
              <WazeButton />
            </nav>
            <div className="footer-contact">
              <h2>Контакти</h2>
              <ContactDetails compact />
            </div>
          </div>
          <div className="footer-bottom">
            <p>© {copyrightYear} Денонощна Аптека Живита.</p>
            <a href="#nachalo" className="back-top">Към началото <ArrowUp aria-hidden="true" /></a>
          </div>
        </div>
      </footer>

      <div className="toast-region" aria-live="polite" aria-atomic="true">
        {saving && (
          <div className="toast">
            <CircleCheck aria-hidden="true" />
            <div><strong>Визитката се изтегля</strong><p>Отворете файла, за да запазите адреса в контактите си.</p></div>
            <button type="button" onClick={() => setSaving(false)} aria-label="Затвори известието"><X aria-hidden="true" /></button>
          </div>
        )}
      </div>
    </>
  );
}

export default App;