import { useEffect, useRef, useState } from 'react';
import {
  BookOpen, Check, ChefHat, CookingPot, Gift, ListChecks,
  Timer, Utensils, X, Mail, FileText, Star, ArrowDown,
} from 'lucide-react';
import { content } from './content.js';
import { comercial } from './comercial.js';
import { getHolidayTiming } from './calendar.js';
import ScrollRail from './ScrollRail.jsx';
import PurchaseToasts from './PurchaseToasts.jsx';

function CTA({ href = '#oferta', children = 'Quero minha edição especial', light = false }) {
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

function Cover({ compact = false, fan = false }) {
  return (
    <div className={`book-composition${compact ? ' book-composition--small' : ''}${fan ? ' book-composition--fan' : ''}`}>
      {fan && (
        <div className="book-pages" aria-hidden="true">
          <img className="book-page book-page--left" src="/assets/previa-rabanada-thumb.webp" alt="" width="1055" height="1491" />
          <img className="book-page book-page--right" src="/assets/previa-tender-thumb.webp" alt="" width="1055" height="1491" />
        </div>
      )}
      <div className="book">
        <img
          src="/assets/capa-768.webp"
          srcSet="/assets/capa-480.webp 480w, /assets/capa-768.webp 768w"
          sizes={compact ? "(min-width: 720px) 190px, 80px" : "(min-width: 1040px) 250px, (min-width: 720px) 235px, 192px"}
          alt="Festas na Air Fryer, edição especial com 150 receitas para Natal e Ano Novo, da Mesa de Casa"
          width="1024" height="1536"
          loading={compact ? 'lazy' : undefined}
          fetchPriority={compact ? undefined : 'high'}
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
  const unitPrice = new Intl.NumberFormat('pt-BR', {
    style: 'currency', currency: 'BRL',
  }).format(comercial.priceValue / comercial.recipeCount);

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
    const elements = [...document.querySelectorAll('.section-title, .method-grid article, .bonus-card, .plan-card, .guarantee-card, .transformation-grid article, .launch-inner')];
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
              <h1>Neste Natal, leve o prato que <em>todo mundo vai elogiar.</em></h1>
              <p className="hero-sub">{content.hero.sub}</p>
            </div>
            <div className="hero-product">
              <Cover fan />
              <div className="hero-copy">
                <CTA href="#previas">Quero escolher meu prato de Natal</CTA>
                <div className="hero-value" aria-label="150 receitas e 4 bônus incluídos">
                  <div><strong>150</strong><span>receitas para as festas</span></div>
                  <span className="hero-value-plus" aria-hidden="true">+</span>
                  <div><strong>4 bônus</strong><span>para organizar sua ceia</span></div>
                </div>
                <p className="hero-trust">Pagamento único · Acesso por e-mail · 7 dias de garantia</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section intro">
          <div className="container intro-layout">
            <h2>A lista de pratos<br className="desktop-break" /> <em>já está chegando.</em></h2>
            <div>
              <p>Em algum momento, alguém vai abrir o grupo da família e perguntar <strong>“Quem leva o quê?”</strong></p>
              <p>Você pode responder na hora, com um prato que já escolheu. Ou pode esperar, ficar com o que sobrou e repetir a mesma maionese de todo ano.</p>
              <p>O elogio começa quando o prato chega à mesa. Uma entrada que abre o apetite. Um assado dourado. A rabanada com açúcar e canela para encerrar a noite.</p>
              <p>E tudo isso na air fryer que já está na sua bancada.</p>
            </div>
          </div>
        </section>

        <section className="section transformation">
          <div className="container">
            <div className="transformation-grid">
              <article className="transformation-before"><span>Antes</span><h2>“O que eu levo?”<br /><em>na véspera da ceia.</em></h2><p>A angústia de escolher em cima da hora, a receita que não deu certo e o prato igual ao do ano passado.</p></article>
              <article className="transformation-after"><span>Depois</span><h2>Cardápio escolhido.<br /><em>Ingredientes comprados.</em></h2><p>Você chega com um prato que ninguém esperava e já sabe como vai preparar e servir.</p></article>
            </div>
            <p className="transformation-bridge"><strong>Festas na Air Fryer.</strong> Escolha a receita, siga o passo a passo e prepare em levas, com o preparo organizado.</p>
          </div>
        </section>

        <section className="section previews" id="previas">
          <div className="container">
            <SectionTitle lead="Algumas das 150 receitas que você pode escolher para as festas.">
              Veja o que pode sair da sua <em>air fryer.</em>
            </SectionTitle>
            <ScrollRail label="Amostras de receitas">
              {content.previews.map(recipe => (
                <article className="preview-card" key={recipe.id}>
                  <div className="preview-image">
                    <img src={`/assets/${recipe.id}.webp`} alt={`Página de amostra de ${recipe.title}`} loading="lazy" width="1055" height="1491" />
                  </div>
                  <div className="preview-caption">
                    <p>{recipe.category}</p><h3>{recipe.title}</h3><span>{recipe.text}</span>
                  </div>
                </article>
              ))}
            </ScrollRail>
            <p className="photo-note">Fotos ilustrativas. Os tempos variam conforme o aparelho, a porção e o tamanho dos ingredientes.</p>
            <div className="sample-download"><BookOpen aria-hidden="true" /><div><h3>Experimente uma receita de amostra.</h3><p>Baixe a rabanada com canela e veja como o material funciona.</p></div><a href="/downloads/rabanada-amostra.pdf" download="Receita-Amostra-Rabanada-Air-Fryer.pdf" className="btn btn--sample">Baixar amostra grátis</a></div>
            <a className="recipe-access" href="#oferta"><span>Quero minhas <strong>150 receitas</strong></span><ArrowDown aria-hidden="true" /></a>
          </div>
        </section>

        <section className="section method">
          <div className="container">
            <SectionTitle lead="Escolha o prato, siga o passo a passo e prepare-se para ouvir: “Que delícia! Como você fez?”">Neste ano, a dúvida sai da mesa.<br /><em>Os elogios entram.</em></SectionTitle>
            <div className="method-grid">
              <article><BookOpen aria-hidden="true" /><h3>Escolha seu cardápio</h3><p>Entradas, carnes, acompanhamentos e sobremesas para combinar com a ocasião.</p></article>
              <article><ListChecks aria-hidden="true" /><h3>Separe os ingredientes</h3><p>Confira porções, recipientes e o que precisa ficar pronto antes de ligar o aparelho.</p></article>
              <article><Timer aria-hidden="true" /><h3>Prepare em etapas</h3><p>Acompanhe temperatura, tempo estimado e ponto. Divida em levas quando necessário.</p></article>
            </div>
            <div className="capacity-note"><CookingPot aria-hidden="true" /><p><strong>Cada cesta tem seu espaço.</strong> Ajuste as porções à capacidade da sua air fryer e mantenha espaço para o ar circular.</p></div>
          </div>
        </section>

        <section className="section collection">
          <div className="container collection-layout">
            <div className="collection-visual"><img src="/assets/mesa-brasileira.webp" alt="Cena ilustrativa de uma família brasileira compartilhando uma ceia simples em casa" loading="lazy" width="1400" height="1050" /></div>
            <div className="collection-copy">
              <h2>Seja quem todo mundo <em>espera na ceia.</em></h2>
              <p>Todo grupo de família tem uma pessoa que sempre leva aquele prato. Neste ano, pode ser você.</p>
              <p>Escolha uma entrada para compartilhar, um prato para o centro da mesa e os acompanhamentos. Feche com uma sobremesa que dê vontade de repetir.</p>
              <ul className="collection-list">
                <li><ChefHat aria-hidden="true" /><span><strong>Entradas e petiscos</strong>Para receber os convidados.</span></li>
                <li><Utensils aria-hidden="true" /><span><strong>Carnes e acompanhamentos</strong>Para montar o prato principal.</span></li>
                <li><Gift aria-hidden="true" /><span><strong>Doces e sobremesas</strong>Para o final da comemoração.</span></li>
              </ul>
              <CTA light>Quero minha edição especial</CTA>
            </div>
          </div>
        </section>

        {content.testimonials.length > 0 ? (
          <section className="section testimonials" aria-labelledby="reviews-title">
            <div className="container">
              <header className="section-title"><h2 id="reviews-title">Quem já preparou <em>conta como foi.</em></h2></header>
              <div className="testimonial-grid">
                {content.testimonials.map(review => (
                  <figure className="testimonial-card" key={review.id}>
                    <div className="review-stars" aria-label={`${review.rating} de 5 estrelas`}>
                      {Array.from({ length: review.rating }, (_, index) => <Star key={index} size={14} fill="currentColor" aria-hidden="true" />)}
                    </div>
                    <blockquote>{review.text}</blockquote>
                    <figcaption>{review.name}<span>{review.city}</span></figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        ) : (
          <section className="section launch-invitation">
            <div className="container launch-inner"><BookOpen aria-hidden="true" /><div><h2>Edição especial <em>de lançamento.</em></h2><p>Seja uma das primeiras a testar e nos conte como ficou.</p></div><a className="next-section" href="#bonus" aria-label="Conhecer os quatro bônus"><ArrowDown aria-hidden="true" /></a></div>
          </section>
        )}

        <section className="section bonuses" id="bonus">
          <div className="container">
            <SectionTitle lead="Junto com suas 150 receitas, receba tudo isso sem custo adicional.">
              <span className="bonus-intro">Comprando agora, você leva</span><br /><em className="bonus-highlight"><Gift aria-hidden="true" />4 bônus de presente</em>
            </SectionTitle>
            <div className="bonus-grid">
              {content.bonuses.map(bonus => (
                <article className="bonus-card" key={bonus.id}>
                  <button
                    className="bonus-visual" type="button"
                    onClick={() => openPreview(bonus.title, `/assets/${bonus.id}.webp`)}
                    aria-label={`Ampliar capa do bônus ${bonus.title}`}
                  >
                    <span className="bonus-book"><img src={`/assets/${bonus.id}-480.webp`} srcSet={`/assets/${bonus.id}-240.webp 240w, /assets/${bonus.id}-480.webp 480w`} sizes="(min-width: 1040px) 135px, 105px" alt={`Capa do bônus ${bonus.title}`} loading="lazy" width="1024" height="1536" /></span>
                  </button>
                  <div className="bonus-body">
                    <span className="included-label"><Gift size={14} aria-hidden="true" /> Bônus de presente</span>
                    <h3>{bonus.title}</h3>
                    <p className="bonus-subtitle">{bonus.subtitle}</p>
                    <p>{bonus.text}</p>
                    <p className="bonus-gain"><Check size={16} aria-hidden="true" />{bonus.gain}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section offer" id="oferta">
          <div className="container">
            <SectionTitle lead="Um pacote para escolher os pratos, organizar a compra e planejar o preparo.">
              Sua edição especial de <em>Natal e Ano Novo.</em>
            </SectionTitle>
            <article className="plan-card">
              <div className="offer-product">
                <img className="offer-bundle-banner" src="/assets/banner-oferta.webp" alt="Coleção Festas na Air Fryer com o livro de 150 receitas e os quatro bônus Ceia Planejada, Lista de Compras, Tudo Pronto na Hora e Mesa Bonita" width="1400" height="876" loading="lazy" />
              </div>
              <div className="offer-details">
                <div className="main-deliverable">
                  <span className="offer-edition">Você recebe</span>
                  <h3>Festas na Air Fryer</h3>
                  <p>O livro digital com 150 receitas para Natal e Ano Novo.</p>
                </div>
                <div className="offer-bonus-box">
                  <p className="offer-bonus-heading"><Gift size={20} aria-hidden="true" /> Mais 4 bônus de presente</p>
                  <ul>
                    {content.bonuses.map(bonus => <li key={bonus.id}><Check size={17} aria-hidden="true" /><span>{bonus.title}</span></li>)}
                  </ul>
                  <small>Todos incluídos na sua compra agora.</small>
                </div>
                <p className="unit-price">Isso dá cerca de <strong>{unitPrice} por receita.</strong></p>
                <button className="btn btn--purchase" type="button" onClick={checkout}>Quero minhas 150 receitas + 4 bônus</button>
                <div className="price"><span>Edição Especial por</span><strong>{comercial.price}</strong><small>Pagamento único</small></div>
                {season && <p className="offer-calendar"><strong>{season.offerLine}</strong> Escolha agora e teste seu prato antes da ceia.</p>}
                <p className="purchase-facts">7 dias de garantia · Acesso por e-mail · Material digital</p>
              </div>
            </article>
          </div>
        </section>

        <section className="section access" aria-labelledby="access-title">
          <div className="container access-inner">
            <p className="access-label">Depois da compra</p>
            <h2 id="access-title">Compra feita? Abra o e-mail<br /><em>e escolha sua primeira receita.</em></h2>
            <div className="access-steps">
              <article><Mail aria-hidden="true" /><div><h3>Confira o e-mail da compra</h3><p>A confirmação e as instruções de acesso chegam ao endereço informado no checkout, após a aprovação do pagamento.</p></div></article>
              <article><FileText aria-hidden="true" /><div><h3>Abra o PDF de acesso</h3><p>Nele você encontra os links para o livro e os quatro bônus, com a orientação para abrir cada material.</p></div></article>
              <article><CookingPot aria-hidden="true" /><div><h3>Escolha seu cardápio e prepare</h3><p>Confira os ingredientes, organize as levas da air fryer e siga o passo a passo da receita escolhida.</p></div></article>
            </div>
          </div>
        </section>

        <section className="section guarantee" aria-labelledby="guarantee-title">
          <div className="container">
            <div className="guarantee-card">
              <img src="/assets/garantia-sete-dias.webp" alt="Garantia de 7 dias" loading="lazy" width="520" height="520" />
              <div><p className="guarantee-label">Sua compra com tranquilidade</p><h2 id="guarantee-title">7 dias para conhecer, sem risco.</h2><p>Abra o livro, confira as receitas e veja como ele se encaixa na sua cozinha. Se não for o que você esperava, solicite o reembolso em até 7 dias após a compra pelo canal de suporte indicado no checkout.</p></div>
            </div>
          </div>
        </section>

        <section className="section faq">
          <div className="container faq-layout">
            <div><h2>Antes de colocar<br /><em>o avental.</em></h2><p>As dúvidas mais comuns sobre a edição.</p></div>
            <div className="faq-list">{content.faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
          </div>
        </section>

        <section className="closing">
          <div className="container">
            <CookingPot aria-hidden="true" /><h2>Quando abrirem a lista de pratos, <em>você já sabe o que vai levar.</em></h2>
            <p>Escolha seu cardápio agora e chegue na ceia com o prato de que todo mundo vai falar. Neste ano, você não leva “o de sempre”. Nem chega de mãos vazias.</p>
            <CTA light>Quero ser a primeira da lista</CTA><small>150 receitas + 4 bônus · R$ 19,90</small>
          </div>
        </section>
      </main>
      <footer><div className="container footer-inner"><Brand /><p>Festas na Air Fryer. Material digital para uso pessoal.</p><p>Fotos ilustrativas. Consulte as orientações do fabricante do seu aparelho.</p></div></footer>
      <Modal modal={modal} onClose={closeModal} />
      <PurchaseToasts />
    </>
  );
}
