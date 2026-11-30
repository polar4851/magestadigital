import React, { useEffect, useState } from 'react';
import './index.css';
import logo from './logo.svg';
import orbitalLogo from './logoc.svg';
import { ArrowDown, ArrowUpRight, Menu, X, MessageCircle } from 'lucide-react';
import { WHATSAPP_NUMBER, INSTAGRAM_LINK } from './constants';

const services = [
  { number: '01', title: 'Estratégia de marca', detail: 'Posicionamento, identidade e direção para sua marca ter uma presença reconhecível.' },
  { number: '02', title: 'Social media', detail: 'Planejamento e conteúdo visual com intenção, consistência e linguagem própria.' },
  { number: '03', title: 'Tráfego pago', detail: 'Campanhas orientadas por objetivos, testes e análise de resultado.' },
  { number: '04', title: 'Design & criação', detail: 'Peças, campanhas e materiais que mantêm a comunicação alinhada em cada ponto de contato.' },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [introVisible, setIntroVisible] = useState(true);
  const [introLeaving, setIntroLeaving] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      setIntroVisible(false);
      return;
    }

    const leaveTimer = window.setTimeout(() => setIntroLeaving(true), 6000);
    const removeTimer = window.setTimeout(() => setIntroVisible(false), 6620);

    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  const skipIntro = () => {
    setIntroLeaving(true);
    window.setTimeout(() => setIntroVisible(false), 650);
  };
  const closeMenu = () => setMenuOpen(false);
  const openContact = () => {
    setMenuOpen(false);
    setContactOpen(true);
  };

  const handleContactSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get('name') || '').trim();
    const brand = String(formData.get('brand') || '').trim();
    const service = String(formData.get('service') || '').trim();
    const message = String(formData.get('message') || '').trim();

    const whatsappMessage = [
      'Olá! Vim pelo site da Magestà Digital e gostaria de conversar sobre um projeto.',
      '',
      `Nome: ${name}`,
      brand ? `Marca/empresa: ${brand}` : '',
      `Assunto: ${service}`,
      message ? `Sobre o projeto: ${message}` : '',
    ].filter(Boolean).join('\n');

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setContactOpen(false);
    event.currentTarget.reset();
  };

  useEffect(() => {
    if (!contactOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setContactOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [contactOpen]);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    document.body.classList.add('motion-ready');
    const elements = document.querySelectorAll(
      '.hero-copy, .hero-art, .intro-content, .intro-signature, .services-intro, .service-item, .contact-inner > *'
    );
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    elements.forEach((element) => observer.observe(element));
    return () => {
      observer.disconnect();
      document.body.classList.remove('motion-ready');
    };
  }, []);

  return (
    <div className="site-shell">
      {introVisible && (
        <section
          className={introLeaving ? 'brand-intro is-leaving' : 'brand-intro'}
          aria-label="Apresentação da Magestà Digital"
        >
          <div className="intro-frame">
            <div className="intro-topline">
              <span className="intro-index">MAGESTÀ DIGITAL <i>／</i> 01</span>
              <span className="intro-location">TOCANTINS, BRASIL</span>
            </div>

            <div className="intro-main">
              <div className="intro-brand">
                <span className="intro-brand-rule" aria-hidden="true" />
                <img className="intro-logo" src={logo} alt="Magestà Digital" />
                <span className="intro-brand-note">ESTÚDIO CRIATIVO INDEPENDENTE</span>
              </div>

              <div className="intro-message">
                <p className="intro-kicker">ESTRATÉGIA <i>×</i> DESIGN <i>×</i> MARKETING</p>
                <h1 className="intro-title">
                  <span className="intro-title-mask">
                    <span className="intro-title-line intro-title-line-one">Ideias que ganham</span>
                  </span>
                  <span className="intro-title-mask">
                    <span className="intro-title-line intro-title-line-two"><em>presença.</em></span>
                  </span>
                </h1>
                <p className="intro-description">
                  Somos um estúdio criativo independente. Unimos pensamento estratégico e criação
                  para construir marcas com identidade e uma comunicação que tem propósito.
                </p>
                <div className="intro-disciplines" aria-label="Áreas de atuação">
                  <span className="intro-discipline intro-discipline-one">ESTRATÉGIA DE MARCA</span>
                  <i aria-hidden="true">×</i>
                  <span className="intro-discipline intro-discipline-two">CRIAÇÃO</span>
                  <i aria-hidden="true">×</i>
                  <span className="intro-discipline intro-discipline-three">MARKETING</span>
                </div>
              </div>
            </div>

            <div className="intro-bottom">
              <span className="intro-bottom-label">COMUNICAÇÃO COM INTENÇÃO.</span>
              <div className="intro-progress" aria-hidden="true"><span /></div>
            </div>
          </div>

          <button className="intro-skip" onClick={skipIntro}>
            <span className="intro-skip-label">Pular intro</span>
            <span className="intro-skip-icon" aria-hidden="true"><ArrowUpRight size={13} strokeWidth={1.8} /></span>
          </button>
        </section>
      )}
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#inicio" aria-label="Magestà Digital, início" onClick={closeMenu}>
            <img src={logo} alt="Magestà Digital" />
          </a>
          <button className="menu-toggle" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Navegação principal">
            <a href="#agencia" onClick={closeMenu}>A agência</a>
            <a href="#servicos" onClick={closeMenu}>Serviços</a>
            <a href="#processo" onClick={closeMenu}>Processo</a>
            <button type="button" className="nav-cta" onClick={openContact}>Fale com a gente <ArrowUpRight size={16} /></button>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero section-wrap" id="inicio">
          <div className="hero-meta"><span>ESTÚDIO CRIATIVO · TOCANTINS, BRASIL</span><span className="availability"><i /> NOVOS PROJETOS</span></div>
          <div className="hero-layout">
            <div className="hero-copy">
              <p className="eyebrow">MAGESTÀ DIGITAL</p>
              <h1>Ideias que<br />ganham <em>presença.</em></h1>
              <p className="hero-description">Estratégia, marketing e design para marcas que querem ser lembradas pelo que fazem e pela forma como se apresentam.</p>
              <div className="hero-actions">
                <button type="button" className="primary-link" onClick={openContact}>Começar um projeto <ArrowUpRight size={18} /></button>
                <a className="secondary-link" href="#agencia">Conheça a Magestà <ArrowDown size={16} /></a>
              </div>
            </div>
            <div className="hero-art" aria-label="Composição gráfica da Magestà Digital">
              <div className="orbit orbit-one">
                <span className="orbit-runner runner-a" /><span className="orbit-runner runner-b" /><span className="orbit-runner runner-c" />
              </div>
              <div className="orbit orbit-two">
                <span className="orbit-runner runner-a" /><span className="orbit-runner runner-b" /><span className="orbit-runner runner-c" />
              </div>
              <div className="orbit orbit-three">
                <span className="orbit-runner runner-a" /><span className="orbit-runner runner-b" /><span className="orbit-runner runner-c" />
              </div>
              <div className="art-core"><img className="art-core-logo" src={orbitalLogo} alt="Símbolo da Magestà" /></div>
              <div className="art-caption art-caption-top">ESTRATÉGIA<br />+ CRIATIVIDADE</div>
              <div className="art-caption art-caption-bottom">MD / 2026</div>
              <span className="art-dot dot-one" /><span className="art-dot dot-two" />
            </div>
          </div>
          <div className="hero-foot"><span>COMUNICAÇÃO COM INTENÇÃO.</span><span>01 — 04</span></div>
        </section>

        <section className="intro-section section-wrap" id="agencia">
          <div className="section-label"><span>01 / A AGÊNCIA</span><span>MENOS RUÍDO. MAIS IDENTIDADE.</span></div>
          <div className="intro-content">
            <h2>Não fazemos<br />mais do mesmo<span>.</span></h2>
            <div className="intro-copy">
              <p className="intro-lead">A Magestà conecta estratégia e criação para transformar a comunicação de negócios em marcas com personalidade.</p>
              <p>Antes de pensar em uma peça, entendemos o que sua empresa precisa comunicar. Cada escolha visual e cada ação de marketing parte de um objetivo claro.</p>
              <a className="inline-link" href={INSTAGRAM_LINK} target="_blank" rel="noreferrer">Acompanhe nosso trabalho <ArrowUpRight size={16} /></a>
            </div>
          </div>
          <div className="intro-signature"><span>ESTRATÉGIA</span><b>×</b><span>CRIATIVIDADE</span><b>×</b><span>RESULTADO</span></div>
        </section>

        <section className="services-section" id="servicos">
          <div className="section-wrap services-wrap">
            <div className="section-label"><span>02 / O QUE FAZEMOS</span><span>IDEIA, DIREÇÃO E EXECUÇÃO</span></div>
            <div className="services-intro">
              <h2>O que sua marca<br /><em>pode alcançar.</em></h2>
              <p>Um conjunto de soluções criativas e estratégicas para construir uma presença consistente.</p>
            </div>
            <div className="services-list">
              {services.map((service) => (
                <article className="service-item" key={service.number}>
                  <span className="service-number">{service.number}</span>
                  <h3>{service.title}</h3>
                  <p>{service.detail}</p>
                  <ArrowUpRight className="service-arrow" size={21} />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="process-section section-wrap" id="processo">
          <div className="section-label"><span>03 / NOSSO PROCESSO</span><span>DO PRIMEIRO CONTATO À EVOLUÇÃO</span></div>
          <div className="process-layout">
            <div className="process-heading">
              <p className="eyebrow">UM FLUXO, SEM FÓRMULAS PRONTAS</p>
              <h2>Boas ideias precisam de <em>direção.</em></h2>
              <p className="process-intro-copy">
                Cada projeto começa entendendo o que a marca precisa e termina com próximos passos claros.
                O caminho é construído em conjunto, respeitando seus objetivos, o momento do negócio e o serviço contratado.
              </p>
              <div className="process-principle">
                <span className="process-principle-mark">MD</span>
                <p><strong>Você participa de cada decisão importante.</strong> Apresentamos a direção, alinhamos expectativas e validamos as entregas antes de avançar.</p>
              </div>
            </div>

            <div className="process-list">
              <article className="process-step">
                <span className="process-number">01</span>
                <div className="process-step-content">
                  <div className="process-step-meta">ETAPA 01 <i>／</i> IMERSÃO</div>
                  <h3>Entender antes de propor</h3>
                  <p>Conhecemos a empresa, o público, os diferenciais e o momento atual da marca. Também alinhamos o desafio, as expectativas e o que precisa mudar na comunicação.</p>
                  <div className="process-step-details">
                    <div><span>O QUE INVESTIGAMOS</span><p>Contexto do negócio, referências, público e objetivos.</p></div>
                    <div><span>O QUE FICA CLARO</span><p>O problema a resolver e as prioridades do projeto.</p></div>
                  </div>
                </div>
              </article>

              <article className="process-step">
                <span className="process-number">02</span>
                <div className="process-step-content">
                  <div className="process-step-meta">ETAPA 02 <i>／</i> DIREÇÃO</div>
                  <h3>Planejar com intenção</h3>
                  <p>Transformamos o diagnóstico em um caminho de trabalho. Definimos a mensagem, a linguagem, os canais e as ações mais coerentes com o objetivo.</p>
                  <div className="process-step-details">
                    <div><span>O QUE DEFINIMOS</span><p>Posicionamento, prioridades, escopo e linha criativa.</p></div>
                    <div><span>O QUE VOCÊ VALIDA</span><p>A direção do projeto antes de começarmos a produzir.</p></div>
                  </div>
                </div>
              </article>

              <article className="process-step">
                <span className="process-number">03</span>
                <div className="process-step-content">
                  <div className="process-step-meta">ETAPA 03 <i>／</i> DESENVOLVIMENTO</div>
                  <h3>Criar, apresentar e refinar</h3>
                  <p>Desenvolvemos as peças, conteúdos e soluções previstas no projeto. Você acompanha as apresentações, compartilha percepções e participa dos ajustes necessários.</p>
                  <div className="process-step-details">
                    <div><span>O QUE DESENVOLVEMOS</span><p>Conceitos visuais, materiais, conteúdos ou campanhas.</p></div>
                    <div><span>O QUE ACONTECE</span><p>Apresentação, feedback e refinamento das entregas.</p></div>
                  </div>
                </div>
              </article>

              <article className="process-step">
                <span className="process-number">04</span>
                <div className="process-step-content">
                  <div className="process-step-meta">ETAPA 04 <i>／</i> IMPLEMENTAÇÃO</div>
                  <h3>Colocar em prática e evoluir</h3>
                  <p>Organizamos a entrega final e os próximos passos. Quando o escopo inclui execução ou campanhas, acompanhamos a implementação e identificamos oportunidades de melhoria.</p>
                  <div className="process-step-details">
                    <div><span>O QUE ENTREGAMOS</span><p>Materiais finais e orientações para aplicação.</p></div>
                    <div><span>O QUE VEM DEPOIS</span><p>Próximas ações de acordo com os objetivos do projeto.</p></div>
                  </div>
                </div>
              </article>
            </div>
          </div>
          <div className="process-footer-note">
            <span>UM PROCESSO COLABORATIVO</span>
            <p>As etapas se adaptam à necessidade de cada trabalho. O objetivo é o mesmo: decisões bem pensadas e comunicação com propósito.</p>
          </div>
        </section>

        <section className="contact-section">
          <div className="contact-orb" aria-hidden="true" />
          <div className="section-wrap contact-inner">
            <p className="eyebrow">04 / VAMOS CONVERSAR?</p>
            <h2>Sua marca tem<br />muito a <em>mostrar.</em></h2>
            <div className="contact-bottom">
              <p>Conta para a gente o que você está construindo. Vamos pensar no próximo passo.</p>
              <button type="button" className="contact-link" onClick={openContact}>Falar com a Magestà <ArrowUpRight size={20} /></button>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-wrap">
          <div className="footer-main">
            <div className="footer-brand"><img src={logo} alt="Magestà Digital" /><p>Estratégia e criação<br />para marcas com presença.</p></div>
            <div className="footer-links"><span>EXPLORE</span><a href="#agencia">A agência</a><a href="#servicos">Serviços</a><a href="#processo">Processo</a></div>
            <div className="footer-links"><span>CONTATO</span><button type="button" onClick={openContact}>WhatsApp <ArrowUpRight size={14} /></button><a href="mailto:magestadigital@gmail.com">magestadigital@gmail.com</a><a href={INSTAGRAM_LINK} target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={14} /></a></div>
            <div className="footer-note"><span>TOCANTINS · BRASIL</span><strong>Ideias em<br /><em>movimento.</em></strong></div>
          </div>
          <div className="footer-bottom"><span>© {new Date().getFullYear()} MAGESTÀ DIGITAL</span><a href="#inicio">VOLTAR AO INÍCIO ↑</a></div>
        </div>
      </footer>
      {contactOpen && (
        <div
          className="contact-modal-backdrop"
          role="presentation"
          onClick={(event) => {
            if (event.target === event.currentTarget) setContactOpen(false);
          }}
        >
          <section className="contact-modal" role="dialog" aria-modal="true" aria-labelledby="contact-modal-title" aria-describedby="contact-modal-description">
            <div className="contact-modal-head">
              <div>
                <p className="eyebrow">VAMOS CONVERSAR?</p>
                <h2 id="contact-modal-title">Conte um pouco<br />do seu <em>projeto.</em></h2>
              </div>
              <button type="button" className="contact-modal-close" onClick={() => setContactOpen(false)} aria-label="Fechar formulário">
                <X size={20} />
              </button>
            </div>
      
            <p id="contact-modal-description" className="contact-modal-intro">
              Preencha os campos abaixo. Vamos abrir o WhatsApp com essas informações para continuar a conversa.
            </p>
      
            <form className="contact-form" onSubmit={handleContactSubmit}>
              <div className="contact-form-grid">
                <label className="contact-field">
                  <span>Seu nome <i>*</i></span>
                  <input name="name" type="text" placeholder="Como podemos chamar você?" autoComplete="name" required autoFocus />
                </label>
      
                <label className="contact-field">
                  <span>Marca ou empresa</span>
                  <input name="brand" type="text" placeholder="Nome do negócio (opcional)" autoComplete="organization" />
                </label>
      
                <label className="contact-field contact-field-full">
                  <span>O que você procura? <i>*</i></span>
                  <select name="service" defaultValue="" required>
                    <option value="" disabled>Selecione uma opção</option>
                    <option>Estratégia de marca</option>
                    <option>Social media</option>
                    <option>Tráfego pago</option>
                    <option>Design e criação</option>
                    <option>Quero orientação</option>
                  </select>
                </label>
      
                <label className="contact-field contact-field-full">
                  <span>Fale um pouco sobre o que precisa</span>
                  <textarea name="message" rows={3} placeholder="Conte brevemente sobre sua ideia, necessidade ou objetivo..." />
                </label>
              </div>
      
              <div className="contact-form-footer">
                <p>Seus dados serão usados apenas para iniciar este atendimento.</p>
                <button type="submit" className="contact-form-submit">
                  Continuar no WhatsApp <ArrowUpRight size={17} />
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
      <button type="button" className="whatsapp-float" onClick={openContact} aria-label="Abrir formulário de contato"><MessageCircle size={21} /></button>
      
    </div>
  );
}
