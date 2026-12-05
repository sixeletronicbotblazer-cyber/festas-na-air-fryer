import { useEffect, useRef, useState } from 'react';
import {
  BookOpen, Check, ChefHat, CookingPot, Gift,
  X, Mail, FileText,
} from 'lucide-react';
import { content } from './content.js';
import { comercial } from './comercial.js';
import { getHolidayTiming } from './calendar.js';
import ScrollRail from './ScrollRail.jsx';
import PurchaseToasts from './PurchaseToasts.jsx';

function CTA({ href = '#oferta', children, light = false }) {
  return <a className={`btn${light ? ' btn--light' : ''}`} href={href}>{children}</a>;
}

function Brand() {
  return (
    <div className="brand">
      <CookingPot aria-hidden="true" />
      <div><strong>Mesa de Casa</strong><span>Escola de Cozinha</span></div>
    </div>
  );
}

function SectionTitle({ children, lead }) {
  return (
    <header className="section-title">
      <h2>{children}</h2>
      {lead && <p>{lead}</p>}
    </header>
  );
}

function Cover({ fan = false }) {
  return (
    <div className={`book-composition${fan ? ' book-composition--fan' : ''}`}>
      {fan && (
        <div className="book-pages" aria-hidden="true">
          <img className="book-page book-page--left" src="/assets/previa-rabanada-thumb.webp" alt="" width="320" height="452" />
          <img className="book-page book-page--right" src="/assets/previa-tender-thumb.webp" alt="" width="320" height="452" />
        </div>
      )}
      <div className="book">
        <img
          src="/assets/capa-768.webp"
          srcSet="/assets/capa-480.webp 480w, /assets/capa-768.webp 768w"
          sizes="(min-width: 1040px) 250px, (min-width: 720px) 235px, 192px"
          alt="Festas na Air Fryer, edição com 150 receitas para Natal e Ano Novo, da Mesa de Casa"
          width="1024" height="1536"
          fetchPriority="high"
        />
      </div>
    </div>
  );
}

function Modal({ modal, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    if (modal && !dialog.open) dialog.showModal();
    if (!modal && dialog.open) dialog.close();
    // Native dialogs restore focus and support Escape without custom trapping.
  }, [modal]);

  return (
    <dialog
      className={`modal ${modal?.image ? 'modal--image' : ''}`}
      ref={ref}
      onClose={onClose}
      onClick={event => { if (event.target === event.currentTarget) onClose(); }}
    >
      <button type="button" className="modal-close" onClick={onClose} aria-label="Fechar"><X /></button>
      {modal && (modal.image ? (
        <><h2>{modal.title}</h2><img src={modal.image} alt={`Página completa de ${modal.title}`} /></>
      ) : (
        <div className="modal-copy">
          <BookOpen aria-hidden="true" />
          <h2>{modal.title}</h2><p>{modal.text}</p>
          <button className="btn" type="button" onClick={onClose}>Voltar à edição</button>
        </div>
      ))}
    </dialog>
  );
}

export default function App() {
  const [modal, setModal] = useState(null);
  const [season, setSeason] = useState(() => getHolidayTiming(new Date(), comercial.seasonYear));

  useEffect(() => {
    const refresh = () => setSeason(getHolidayTiming(new Date(), comercial.seasonYear));
    const timer = window.setInterval(refresh, 60000);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, []);
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (preference.matches || !('IntersectionObserver' in window)) return;
    const elements = [...document.querySelectorAll('.section-title, .bonus-card, .plan-card, .guarantee-card')];
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    elements.forEach(element => {
      if (element.getBoundingClientRect().top > window.innerHeight) {
        element.classList.add('reveal-ready');
        observer.observe(element);
      }
    });
    const stopMotion = () => {
      if (preference.matches) {
        elements.forEach(element => element.classList.remove('reveal-ready'));
        observer.disconnect();
      }
    };
    preference.addEventListener('change', stopMotion);
    return () => { observer.disconnect(); preference.removeEventListener('change', stopMotion); };
  }, []);
  const closeModal = () => setModal(null);
  const openPreview = (title, image) => setModal({ title, image });
  const checkout = () => {
    if (typeof window.fbq === 'function') {
      window.fbq('track', 'InitiateCheckout', {
        content_name: comercial.productName,
        value: comercial.priceValue,
        currency: 'BRL',
      });
    }
    if (comercial.checkoutUrl) {
      window.location.assign(comercial.checkoutUrl);
      return;
    }
    setModal({
      title: 'Em breve, sua edição especial.',
      text: 'O checkout desta edição está em preparação. A compra ficará disponível nesta página assim que o acesso estiver liberado.',
    });
  };

  return (
    <>
      <a className="skip-link" href="#previas">Ir para as prévias</a>
      {season && <div className="season-bar"><div className="container">{season.topLine}</div></div>}
      <main>
        <section className="hero">
          <div className="hero-brand"><div className="container"><Brand /></div></div>
          <div className="container hero-inner">
            <div className="hero-heading">
              <h1>150 receitas de Natal e Ano Novo para fazer na <em>sua air fryer.</em></h1>
              <p className="hero-sub">{content.hero.sub}</p>
            </div>
            <div className="hero-product">
              <div className="hero-book"><Cover fan /></div>
              <div className="hero-buy">
                <p className="hero-package">150 receitas + 4 bônus</p>
                <div className="hero-price">
                  <strong>{comercial.price}</strong>
                  <span>Pagamento único</span>
                </div>
                <CTA href="#oferta">Quero minhas receitas por {comercial.price}</CTA>
                <p className="hero-trust-line">Material digital • Acesso por e-mail • 7 dias de garantia</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section previews" id="previas">
          <div className="container">
            <SectionTitle lead="Entradas, carnes, acompanhamentos e sobremesas para as festas.">
              Veja o que pode sair da sua <em>air fryer.</em>
            </SectionTitle>
            <ScrollRail label="Amostras de receitas">
              {content.previews.map(recipe => (
                <article className="preview-card" key={recipe.id}>
                  <button
                    className="preview-image" type="button"
                    onClick={() => openPreview(recipe.title, `/assets/${recipe.id}.webp`)}
                    aria-label={`Ampliar página da receita ${recipe.title}`}
                  >
                    <img src={`/assets/${recipe.id}.webp`} alt={`Página da receita ${recipe.title}`} loading="lazy" width="1055" height="1491" />
                  </button>
                  <h3 className="preview-name">{recipe.title}</h3>
                </article>
              ))}
            </ScrollRail>
            <p className="preview-info">Cada receita traz ingredientes, porções, temperatura, tempo estimado e passo a passo.</p>
            <p className="photo-note">Fotos ilustrativas. Ajuste tempos e porções conforme seu aparelho.</p>
          </div>
        </section>

        <section className="section bonuses" id="bonus">
          <div className="container">
            <SectionTitle lead="Tudo isso acompanha seu livro, sem custo adicional.">
              Leve também <em>4 bônus incluídos.</em>
            </SectionTitle>
            <div className="bonus-grid">
              {content.bonuses.map(bonus => (
                <article className="bonus-card" key={bonus.id}>
                  <button
                    className="bonus-visual" type="button"
                    onClick={() => openPreview(bonus.title, `/assets/${bonus.id}.webp`)}
                    aria-label={`Ampliar capa do bônus ${bonus.title}`}
                  >
                    <span className="bonus-book"><img src={`/assets/${bonus.id}-480.webp`} srcSet={`/assets/${bonus.id}-240.webp 240w, /assets/${bonus.id}-480.webp 480w`} sizes="(min-width: 1040px) 120px, 100px" alt={`Capa do bônus ${bonus.title}`} loading="lazy" width="1024" height="1536" /></span>
                  </button>
                  <div className="bonus-body">
                    <h3>{bonus.title}</h3>
                    <p>{bonus.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section offer" id="oferta">
          <div className="container">
            <SectionTitle>
              Sua edição de <em>Natal e Ano Novo</em> está aqui.
            </SectionTitle>
            <article className="plan-card">
              <div className="offer-product">
                <img className="offer-bundle-banner" src="/assets/banner-oferta.webp" alt="Coleção Festas na Air Fryer com o livro de 150 receitas e os quatro bônus Ceia Planejada, Lista de Compras, Tudo Pronto na Hora e Mesa Bonita" width="1400" height="876" loading="lazy" />
              </div>
              <div className="offer-details">
                <div className="main-deliverable">
                  <span className="offer-edition">Você recebe</span>
                  <h3>{content.offer.name}</h3>
                  <p>{content.offer.summary}</p>
                </div>
                <ul className="offer-checklist">
                  {content.offer.checklist.map(item => <li key={item}><Check size={17} aria-hidden="true" />{item}</li>)}
                </ul>
                <div className="offer-buy">
                  <div className="price">
                    <strong>{comercial.price}</strong>
                    <small>Pagamento único</small>
                  </div>
                  <button className="btn btn--purchase" type="button" onClick={checkout}>Quero meu livro e os 4 bônus</button>
                  <p className="purchase-facts">Material digital • Acesso por e-mail • 7 dias de garantia</p>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section className="section access" aria-labelledby="access-title">
          <div className="container access-inner">
            <h2 id="access-title">Comprou? <em>Veja como acessar.</em></h2>
            <div className="access-steps">
              <article><ChefHat aria-hidden="true" /><p>{content.access.steps[0]}</p></article>
              <article><Mail aria-hidden="true" /><p>{content.access.steps[1]}</p></article>
              <article><FileText aria-hidden="true" /><p>{content.access.steps[2]}</p></article>
            </div>
            <div className="guarantee-card">
              <img src="/assets/garantia-sete-dias.webp" alt="Selo de garantia de 7 dias" loading="lazy" width="520" height="520" />
              <div>
                <h2 className="guarantee-title">{content.guarantee.title}</h2>
                <p>{content.guarantee.text}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section faq">
          <div className="container faq-layout">
            <h2>Dúvidas <em>rápidas.</em></h2>
            <div className="faq-list">{content.faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
          </div>
        </section>

        <section className="closing">
          <div className="container">
            <h2>Escolha o que você vai levar <em>neste Natal.</em></h2>
            <button className="btn btn--light" type="button" onClick={checkout}>Quero minhas receitas por {comercial.price}</button>
            <small>{content.closing.note}</small>
          </div>
        </section>
      </main>
      <footer><div className="container footer-inner"><Brand /><p>Festas na Air Fryer. Material digital para uso pessoal.</p><p>Fotos ilustrativas. Consulte as orientações do fabricante do seu aparelho.</p></div></footer>
      <Modal modal={modal} onClose={closeModal} />
      <PurchaseToasts />
    </>
  );
}
