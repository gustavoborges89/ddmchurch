
"use client";

import { useRef, useState } from "react";
import Image from "next/image";

import "./globals.css";

export default function Home() {
  const [language, setLanguage] = useState<"en" | "pt">("en");
  const [radioOpen, setRadioOpen] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [radioPlaying, setRadioPlaying] = useState(false);
  const content = {
    en: {
      nav: ["HOME", "ABOUT", "MINISTRIES", "EVENTS", "MEDIA", "RADIO", "CONTACT"],
      welcome: "WELCOME TO DDM CHURCH",
      title: "A PLACE TO",
      highlight: "BELONG.",
      subtitle:
        "Teaching, Healing and Revival. Discover a community where faith grows, lives are transformed and families find a home.",
      visit: "PLAN YOUR VISIT",
      discover: "DISCOVER OUR CHURCH",
      label: "YOU ARE WELCOME HERE",
      services: "ONLINE WORSHIP SERVICES",
      days: ["EVERY TUESDAY", "EVERY SATURDAY"],
      time: "6:30 PM",
      brasiliaTime: "8:30 PM",
      orlando: "ORLANDO, FLORIDA",
      brasilia: "BRASÍLIA, BRAZIL",
      platform: "LIVE ON GOOGLE MEET",
      meetingInfo: "The meeting link is shared by the pastor before each service.",
      about: "MORE THAN A CHURCH.",
      aboutTitle: "WE ARE A FAMILY.",
      aboutText:
        "We believe in the power of faith, the strength of community and the transformation that comes through God's presence.",
      vision: "OUR VISION",
      visionText: "Teaching, Healing & Revival",
      ministries: "GROW WITH US",
      ministriesTitle: "FIND YOUR PLACE.",
      cards: ["WORSHIP", "NEXT GENERATION", "COMMUNITY"],
      instagramTitle: "LIFE AT DDM.",
      instagramSubtitle: "Faith. Worship. Family. Every day, together.",
      instagramButton: "INSTAGRAM",
      footer: "Teaching, Healing & Revival.,",
      pillars: [
        {
          title: "A WELCOMING COMMUNITY",
          text: "Here, you do not walk alone. We are a church that lives in fellowship, where relationships are built with love, respect, and care. Connect, make friends, and grow together with people who walk in the same faith."
        },
        {
          title: "PURPOSE IN GOD",
          text: "We believe that God has a plan for every life. Through the Word and discipleship, we help you discover and live the purpose He has prepared. Your story matters and can be transformed."
        },
        {
          title: "SPIRITUAL GROWTH",
          text: "Our mission is to help you grow spiritually in a practical and consistent way. Through services, small groups, and biblical teaching, you will be strengthened in faith and in your relationship with God. Growth is a process — and we walk it together."
        },
        {
          title: "FAMILY AND GENERATIONS",
          text: "We believe in a strong church for all generations. Here, families are built up, and children, teens, and young adults learn biblical values for life. We invest in the present to shape a future grounded in Christ."
        }
      ],
      childrenTitle: "LITTLE HEARTS. BIG PURPOSE.",
      childrenSubtitle: "CHILDREN'S MINISTRY",
      childrenDescription: "At DDM Church, we value and care for every child with love, safety, and purpose. During our services, children participate in age-appropriate Bible lessons in a joyful and welcoming environment.",
      childrenTeacher: "Classes are led by an American teacher who also speaks Portuguese, helping children from different backgrounds feel comfortable and included. Our goal is to teach biblical principles in a simple and meaningful way, supporting children as they grow in faith.",
      childrenTagline: "BUILDING FAITH, ONE GENERATION AT A TIME.",
    },
    pt: {
      nav: ["INÍCIO", "SOBRE", "MINISTÉRIOS", "EVENTOS", "MÍDIA", "RÁDIO", "CONTATO"],
      welcome: "BEM-VINDO À DDM CHURCH",
      title: "UM LUGAR PARA",
      highlight: "PERTENCER.",
      subtitle:
        "Ensino, Cura e Avivamento. Descubra uma comunidade onde a fé cresce, vidas são transformadas e famílias encontram um lar.",
      visit: "PLANEJE SUA VISITA",
      discover: "CONHEÇA NOSSA IGREJA",
      label: "VOCÊ É BEM-VINDO AQUI",
      services: "VENHA CULTUAR CONOSCO",
      days: ["TERÇA-FEIRA", "SÁBADO"],
      time: "18H30",
      brasiliaTime: "20H30",
      orlando: "ORLANDO, FLÓRIDA",
      brasilia: "BRASÍLIA, BRASIL",
      about: "MAIS QUE UMA IGREJA.",
      aboutTitle: "SOMOS UMA FAMÍLIA.",
      aboutText:
        "Acreditamos no poder da fé, na força da comunidade e na transformação que acontece através da presença de Deus.",
      vision: "NOSSA VISÃO",
      visionText: "Ensino, Cura e Avivamento",
      ministries: "CRESÇA CONOSCO",
      ministriesTitle: "ENCONTRE SEU LUGAR.",
      cards: ["LOUVOR", "PRÓXIMA GERAÇÃO", "COMUNIDADE"],
      instagramTitle: "VIDA NA DDM.",
      instagramSubtitle: "Fé. Adoração. Família. Todos os dias, juntos.",
      instagramButton: "INSTAGRAM",
      footer: "Ensino, Cura e Avivamento.",
      pillars: [
        {
          title: "UMA COMUNIDADE ACOLHEDORA",
          text: "Aqui você não caminha sozinho. Somos uma igreja que vive em comunhão, onde relacionamentos são construídos com amor, respeito e cuidado. Conecte-se, faça amizades e cresça junto com pessoas que compartilham da mesma fé."
        },
        {
          title: "PROPÓSITO EM DEUS",
          text: "Acreditamos que Deus tem um plano para cada vida. Por meio da Palavra e do discipulado, ajudamos você a descobrir e viver o propósito que Ele preparou. Sua história importa e pode ser transformada."
        },
        {
          title: "CRESCIMENTO ESPIRITUAL",
          text: "Nossa missão é ajudar você a crescer espiritualmente de maneira prática e consistente. Por meio dos cultos, pequenos grupos e ensino bíblico, você será fortalecido na fé e em seu relacionamento com Deus. Crescer é um processo — e caminhamos juntos."
        },
        {
          title: "FAMÍLIA E GERAÇÕES",
          text: "Acreditamos em uma igreja forte para todas as gerações. Aqui, famílias são fortalecidas, e crianças, adolescentes e jovens aprendem valores bíblicos para a vida. Investimos no presente para construir um futuro firmado em Cristo."
        }
      ],
      childrenTitle: "PEQUENOS CORAÇÕES. GRANDE PROPÓSITO.",
      childrenSubtitle: "MINISTÉRIO INFANTIL",
      childrenDescription: "Na DDM Church, valorizamos e cuidamos de cada criança com amor, segurança e propósito. Durante nossos cultos, as crianças participam de aulas bíblicas adequadas à sua idade, em um ambiente alegre e acolhedor.",
      childrenTeacher: "As aulas são conduzidas por uma professora americana que também fala português, ajudando crianças de diferentes origens a se sentirem confortáveis e incluídas. Nosso objetivo é ensinar princípios bíblicos de maneira simples e significativa, apoiando as crianças enquanto crescem na fé.",
      childrenTagline: "CONSTRUINDO A FÉ, UMA GERAÇÃO DE CADA VEZ.",
    }
  };

  const t = content[language];

  return (
    <main>
      <header className="site-header">
        <a href="#" className="brand">
          <Image
            src="/logo/ddm-logo.webp"
            alt="DDM Church"
            width={115}
            height={115}
            priority
          />
        </a>

        <nav className="desktop-nav">
          {t.nav.map((item, index) => (
            <a
              key={item}
              href={["#", "#about", "#ministries", "#events", "#media", "#radio", "#contact"][index]}
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            className={language === "en" ? "language active" : "language"}
            onClick={() => setLanguage("en")}
          >
            EN
          </button>
          <span className="language-divider">|</span>
          <button
            className={language === "pt" ? "language active" : "language"}
            onClick={() => setLanguage("pt")}
          >
            PT
          </button>
          <a href="#visit" className="header-visit">
            {t.visit}
            <span>↗</span>
          </a>
        </div>
      </header>

      <section className="hero">
        <Image
          src="/images/kids-ministry-02.webp"
          alt="DDM Church Orlando worship service"
          fill
          priority
          sizes="100vw"
          className="hero-image"
        />
        <div className="hero-content">
          <span className="eyebrow">
            <span className="gold-line" />
            {t.welcome}
          </span>

          <h1>
            {t.title}
            <br />
            <span>{t.highlight}</span>
          </h1>

          <p>{t.subtitle}</p>

          <div className="hero-buttons">
            <a href="#visit" className="button-gold">
              {t.visit} <span>↗</span>
            </a>
            <a href="#about" className="button-outline">
              {t.discover}
            </a>
          </div>
        </div>

        <div className="hero-bottom">
          <span>{t.label}</span>
          <span className="hero-cross">✝</span>
          <span>ORLANDO, FLORIDA</span>
        </div>
      </section>

      <section className="services" id="visit">
        <div className="section-heading">
          <span className="eyebrow">
            <span className="gold-line" />
            DDM CHURCH ORLANDO
          </span>
          <h2>{t.services}</h2>
        </div>



        <div className="service-days-layout">

          <div className="service-day-card">
            <span className="service-day">{t.days[0]}</span>

            <strong>{t.time}</strong>
            <span className="service-location">{t.orlando}</span>

            <strong>{t.brasiliaTime}</strong>
            <span className="service-location">{t.brasilia}</span>
          </div>

          <div className="service-day-card">
            <span className="service-day">{t.days[1]}</span>

            <strong>{t.time}</strong>
            <span className="service-location">{t.orlando}</span>

            <strong>{t.brasiliaTime}</strong>
            <span className="service-location">{t.brasilia}</span>
          </div>

        </div>


      </section>


      <section className="about-section" id="about">
        <div className="about-content">
          <span className="eyebrow">
            <span className="gold-line" />
            {t.about}
          </span>

          <h2>{t.aboutTitle}</h2>
          <p>{t.aboutText}</p>

          <div className="vision-block">
            <span>{t.vision}</span>
            <strong>{t.visionText}</strong>
          </div>
        </div>

        <div className="about-image">
          <img
            src="/images/worship-service-01.webp"
            alt="Prayer moment at DDM Church"
          />
          <div className="about-image-caption">
            <span>A place to belong.</span>
            <strong>A family in Christ.</strong>
          </div>
        </div>
      </section>



      <section className="ministries-section" id="ministries">

        <div className="section-heading">
          <span className="eyebrow">
            <span className="gold-line" />
            {t.ministries}
          </span>

          <h2>{t.ministriesTitle}</h2>
        </div>

        {/* MINISTRY PHOTOS */}
        <div className="ministry-grid">
          {t.cards.map((card, index) => {
            const images = [
              "/images/worship-prayer-01.webp",
              "/images/next-generation.webp",
              "/images/community.webp"
            ];

            return (
              <div
                className={`ministry-card ministry-${index + 1} ${index === 2 ? "community-card" : ""
                  }`}
                key={card}
                style={{
                  backgroundImage: `url(${images[index]})`,
                  backgroundPosition: index === 1 ? "center 35%" : "center"
                }}
              >
                <span>0{index + 1}</span>

                <div className="ministry-card-content">
                  <h3>{card}</h3>
                  <a href="#contact">
                    {language === "en" ? "DISCOVER MORE" : "SAIBA MAIS"} ↗
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* DDM CHURCH PILLARS */}
        <div className="church-pillars">

          <div className="pillars-heading">
            <span className="eyebrow">
              <span className="gold-line" />
              {language === "en" ? "WHAT WE BELIEVE" : "NO QUE ACREDITAMOS"}
            </span>

            <h2>
              {language === "en"
                ? "A place to belong. A purpose to live."
                : "Um lugar para pertencer. Um propósito para viver."}
            </h2>
          </div>

          <div className="pillars-grid">
            {t.pillars.map((pillar, index) => (
              <article className="pillar-card" key={pillar.title}>
                <span className="pillar-number">
                  0{index + 1}
                </span>

                <h3>{pillar.title}</h3>

                <p>{pillar.text}</p>

                <span className="pillar-line" />
              </article>
            ))}
          </div>

        </div>


        {/* CHILDREN'S MINISTRY */}


        <section className="children-ministry">

          <div className="children-heading">
            <span className="eyebrow">
              <span className="gold-line" />
              {t.childrenSubtitle}
            </span>
            <h2>{t.childrenTitle}</h2>
          </div>

          <div className="children-media-grid">

            <div className="children-image">
              <img
                src="/images/kids-mistry.webp"
                alt="Children at DDM Church"
              />
              <span className="children-image-label">
                DDM NEXT GENERATION
              </span>
            </div>

            <div className="children-video">
              <video
                controls
                preload="metadata"
                playsInline

              >
                <source
                  src="/videos/childrens-ministry.mp4"
                  type="video/mp4"
                />
                Your browser does not support video playback.
              </video>

              <span className="children-video-label">
                MEET OUR TEACHER
              </span>
            </div>

          </div>

          <div className="children-content">
            <p>{t.childrenDescription}</p>
            <p>{t.childrenTeacher}</p>

            <div className="children-tagline">
              {t.childrenTagline}
            </div>
          </div>

        </section>



      </section>




      <section className="instagram-section" id="media">

        <div className="footer-social">
          <strong>CONNECT WITH US</strong>

          {/* Instagram */}
          <a
            href="https://www.instagram.com/ddmchurchorlando/"
            target="_blank"
            rel="noopener noreferrer"
            className="instagram-social-link"
            aria-label="Visit DDM Church Orlando on Instagram"
          >
            <svg
              width="25"
              height="25"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r=".8" fill="currentColor" />
            </svg>

            <span> INSTAGRAM ↗</span>
          </a>

          {/* YouTube */}
          <a
            href="https://www.youtube.com/channel/UCf4n7CTr8i6Sc3SuB-R0_zQ"
            target="_blank"
            rel="noopener noreferrer"
            className="youtube-social-link"
            aria-label="Watch DDM Church Orlando on YouTube"
          >
            <svg
              width="25"
              height="25"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1C24 15.9 24 12 24 12s0-3.9-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
            </svg>

            <span>WATCH US ON YOUTUBE ↗</span>
          </a>
        </div>

      </section>




      <section className="radio-section" id="radio">
        <div className="radio-content">
          <span className="eyebrow">
            <span className="gold-line" />
            DDM GOSPEL RADIO
          </span>

          <h2>
            {language === "en" ? "SOUND OF FAITH." : "A VOZ DA FÉ."}
          </h2>

          <p>
            {language === "en"
              ? "Faith, worship and inspiration wherever you are."
              : "Fé, adoração e inspiração onde quer que você esteja."}
          </p>

          <div className="radio-status">
            <span className="radio-status-dot" />
            DDM GOSPEL RADIO
          </div>


          <button
            type="button"
            className="radio-button"
            onClick={async () => {
              const audio = audioRef.current;
              if (!audio) return;

              if (audio.paused) {
                try {
                  await audio.play();
                  setRadioPlaying(true);
                } catch (error) {
                  console.error("Could not start radio:", error);
                }
              } else {
                audio.pause();
                setRadioPlaying(false);
              }
            }}
          >
            <span>{radioPlaying ? "Ⅱ" : "▶"}</span>
            {radioPlaying
              ? (language === "en" ? "PAUSE RADIO" : "PAUSAR RÁDIO")
              : (language === "en" ? "LISTEN LIVE" : "OUVIR AO VIVO")}
          </button>

          <audio
            ref={audioRef}
            src="https://stm4.srvif.com:7060/stream"
            preload="none"
            onEnded={() => setRadioPlaying(false)}
            onPause={() => setRadioPlaying(false)}
            onPlay={() => setRadioPlaying(true)}
          />


          {radioOpen && (
            <div className="radio-inline-player">
              <iframe
                src="https://player.srvif.com/player-app-multi-plataforma/7060?app-multi=preview"
                title="Radio DDM Gospel"
                allow="autoplay"
              />
            </div>
          )}


          <small>
            {language === "en"
              ? "Listen to our official radio broadcast."
              : "Ouça a transmissão oficial da nossa rádio."}
          </small>
        </div>
      </section>




      <section className="visit-section" id="contact">
        <span className="eyebrow">{t.label}</span>

        <h2>
          {language === "en"
            ? "WE WOULD LOVE TO MEET YOU."
            : "SERÁ UMA ALEGRIA CONHECER VOCÊ."}
        </h2>

        <p>
          {language === "en"
            ? "No matter where you are, there is a place for you in our family."
            : "Não importa onde você esteja, existe um lugar para você em nossa família."}
        </p>

        <div className="online-contact">
          <div className="online-heading">
            <span className="online-icon">✦</span>
            <strong>
              {language === "en" ? "ONLINE CHURCH SERVICES" : "CULTOS ONLINE"}
            </strong>
            <span>
              {language === "en"
                ? "Every Tuesday & Saturday"
                : "Todas as terças e sábados"}
            </span>
          </div>

          <div className="online-times">
            <div>
              <strong>6:30 PM</strong>
              <span>Orlando, Florida</span>
            </div>

            <div>
              <strong>8:30 PM</strong>
              <span>Brasília, Brazil</span>
            </div>
          </div>

          <small>
            {language === "en"
              ? "Google Meet link shared by the pastor before each service."
              : "O link do Google Meet é enviado pelo pastor antes de cada culto."}
          </small>
        </div>

        <div className="pastor-contact">
          <span className="eyebrow">
            {language === "en" ? "NEED MORE INFORMATION?" : "PRECISA DE MAIS INFORMAÇÕES?"}
          </span>

          <h3>
            {language === "en" ? "CONTACT US" : "FALE CONOSCO"}
          </h3>

          <a href="tel:+16892268747" className="pastor-phone">
            (689) 226-8747
          </a>

          <a
            href="http://wa.link/nnis6v"
            target="_blank"
            rel="noopener noreferrer"
            className="pastor-whatsapp"
          >
            <span>WHATSAPP</span>
            {language === "en" ? "CONTACT US" : "FALE CONOSCO"} ↗
          </a>
        </div>
      </section>




      <footer className="site-footer" id="footer">
        <div className="footer-main">
          <div className="footer-brand">
            <Image
              src="/logo/ddm-logo.webp"
              alt="DDM Church"
              width={100}
              height={100}
            />
            <h3>DDM CHURCH ORLANDO</h3>
            <span>TEACHING, HEALING & REVIVAL</span>
          </div>

          <div className="footer-message">
            <h2>A PLACE TO BELONG.</h2>
            <p>
              A family in Christ. Connected through faith, wherever you are.
            </p>
          </div>

          <div className="footer-links">
            <strong>EXPLORE</strong>
            <a href="#">HOME</a>
            <a href="#about">ABOUT</a>
            <a href="#ministries">MINISTRIES</a>
            <a href="#media">MEDIA</a>
            <a href="#radio">RADIO</a>
            <a href="#contact">CONTACT</a>
          </div>




          <div className="footer-social">
            <strong>CONNECT WITH US</strong>

            <a
              href="https://www.instagram.com/ddmchurchorlando/"
              target="_blank"
              rel="noopener noreferrer"
              className="instagram-social-link"
              aria-label="DDM Church Orlando Instagram"
            >
              <svg viewBox="0 0 24 24" width="23" height="23"
                fill="none" stroke="currentColor" strokeWidth="1.7"
                strokeLinecap="round" strokeLinejoin="round"
                aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r=".8" fill="currentColor" />
              </svg>
              <span>INSTAGRAM ↗</span>
            </a>

            <a
              href="https://www.youtube.com/channel/UCf4n7CTr8i6Sc3SuB-R0_zQ"
              target="_blank"
              rel="noopener noreferrer"
              className="youtube-social-link"
              aria-label="DDM Church Orlando YouTube"
            >
              <svg viewBox="0 0 24 24" width="25" height="25"
                fill="currentColor" aria-hidden="true">
                <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
              </svg>
              <span>YOUTUBE ↗</span>
            </a>
          </div>



        </div>

        <div className="footer-bottom">
          <span>© 2026 DDM CHURCH ORLANDO</span>
          <span>TEACHING. HEALING. REVIVAL.</span>
        </div>
      </footer>

    </main>
  );
}
