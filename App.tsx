import React, { useState } from 'react';
import {
  ArrowUpRight, ArrowRight, Menu, X, Instagram, MessageCircle,
  PenTool, Layers3, Megaphone, Camera, ChartNoAxesCombined,
  ArrowDownRight, MoveUpRight
} from 'lucide-react';
import { WHATSAPP_LINK, INSTAGRAM_LINK } from './constants';

const services = [
  { n: '01', title: 'Identidade visual', desc: 'Marcas com direção, consistência e personalidade. Do conceito ao sistema visual que funciona em todos os pontos de contato.', icon: PenTool, tags: 'Estratégia · Branding · Design' },
  { n: '02', title: 'Social media', desc: 'Conteúdo pensado para a realidade do negócio. Planejamento, linguagem e design trabalhando na mesma direção.', icon: Layers3, tags: 'Planejamento · Conteúdo · Gestão' },
  { n: '03', title: 'Tráfego pago', desc: 'Campanhas estruturadas para alcançar as pessoas certas, testar ofertas e acompanhar o que realmente importa.', icon: ChartNoAxesCombined, tags: 'Meta Ads · Otimização · Análise' },
  { n: '04', title: 'Direção de arte', desc: 'Peças gráficas e campanhas com conceito visual claro, acabamento cuidadoso e unidade em cada formato.', icon: Camera, tags: 'Campanhas · Criativos · Design' },
];

const App: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#inicio" aria-label="Magestà Digital, início" onClick={closeMenu}>
            <img src="/logo.svg" alt="Magestà Digital" />
          </a>
          <button className="menu-toggle" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
          <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Navegação principal">
            <a href="#servicos" onClick={closeMenu}>O que fazemos</a>
            <a href="#agencia" onClick={closeMenu}>A agência</a>
            <a href="#metodo" onClick={closeMenu}>Nosso método</a>
            <a className="nav-contact" href={WHATSAPP_LINK} target="_blank" rel="noreferrer" onClick={closeMenu}>Vamos conversar <ArrowUpRight size={16}/></a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero section-wrap" id="inicio">
          <div className="hero-topline">
            <span>ESTÚDIO DE MARKETING & DESIGN</span>
            <span className="topline-right"><i /> DISPONÍVEL PARA NOVOS PROJETOS</span>
          </div>
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">MAGESTÀ DIGITAL — TOCANTINS, BRASIL</p>
              <h1>Marcas fortes<br/>não passam <em>despercebidas.</em></h1>
              <p className="hero-lead">Estratégia, design e comunicação para empresas que querem construir uma presença marcante — dentro e fora das telas.</p>
              <div className="hero-actions">
                <a className="button button-dark" href={WHATSAPP_LINK} target="_blank" rel="noreferrer">Converse com a agência <ArrowUpRight size={17}/></a>
                <a className="text-link" href="#servicos">Conheça nosso trabalho <ArrowDownRight size={17}/></a>
              </div>
            </div>
            <div className="hero-art" aria-label="Composição editorial de design e direção de arte">
              <div className="art-frame">
                <img src="https://images.unsplash.com/photo-1531058020387-3be344556be6?q=85&w=1200&auto=format&fit=crop" alt="Instalação visual com composição gráfica e luz" fetchPriority="high"/>
                <div className="art-label"><span>01 / 04</span><span>IDEIAS COM INTENÇÃO</span></div>
              </div>
              <div className="art-stamp">M<br/>D<span>®</span></div>
              <div className="art-caption">CRIATIVIDADE<br/>COM DIREÇÃO.</div>
            </div>
          </div>
          <div className="hero-bottom">
            <span>DESIGN COM PROPÓSITO. COMUNICAÇÃO COM CLAREZA.</span>
            <a href="#agencia" aria-label="Rolar para conhecer a agência"><ArrowDownRight size={20}/></a>
          </div>
        </section>

        <section className="manifesto section-wrap" id="agencia">
          <div className="section-kicker"><span>01 — SOBRE A MAGESTÀ</span><span>ESTRATÉGIA ANTES DA ESTÉTICA</span></div>
          <div className="manifesto-grid">
            <h2>Não é sobre<br/>aparecer mais.<br/><em>É sobre marcar.</em></h2>
            <div className="manifesto-text">
              <p className="manifesto-big">A Magestà é uma agência de marketing que une pensamento estratégico e cuidado visual para dar forma à presença das marcas.</p>
              <p>Cada negócio tem uma história, um público e um momento. Nosso trabalho é entender esse contexto e transformar objetivos em comunicação clara, coerente e bem executada.</p>
              <a className="text-link dark-link" href={INSTAGRAM_LINK} target="_blank" rel="noreferrer">Acompanhe a Magestà <ArrowUpRight size={16}/></a>
            </div>
          </div>
          <div className="manifesto-strip">
            <span>01 <b>IDEIA</b></span><span>02 <b>ESTRATÉGIA</b></span><span>03 <b>LINGUAGEM</b></span><span>04 <b>EXECUÇÃO</b></span>
          </div>
        </section>

        <section className="services-section" id="servicos">
          <div className="section-wrap services-wrap">
            <div className="section-kicker light-kicker"><span>02 — O QUE FAZEMOS</span><span>COMPETÊNCIA CRIATIVA E TÉCNICA</span></div>
            <div className="services-heading">
              <h2>O que sua marca<br/><em>precisa dizer?</em></h2>
              <p>Serviços que se conectam para construir uma comunicação consistente, do primeiro contato à relação com o cliente.</p>
            </div>
            <div className="service-list">
              {services.map((service) => {
                const Icon = service.icon;
                return <article className="service-row" key={service.n}>
                  <span className="service-number">{service.n}</span>
                  <div className="service-title"><h3>{service.title}</h3><span>{service.tags}</span></div>
                  <p>{service.desc}</p>
                  <span className="service-icon"><Icon size={23} strokeWidth={1.4}/></span>
                </article>;
              })}
            </div>
          </div>
        </section>

        <section className="visual-section section-wrap">
          <div className="section-kicker"><span>03 — LINGUAGEM VISUAL</span><span>FORMA, RITMO E CONSISTÊNCIA</span></div>
          <div className="visual-grid">
            <div className="visual-image visual-image-main">
              <img src="https://images.unsplash.com/photo-1503602642458-232111445657?q=85&w=1100&auto=format&fit=crop" alt="Composição de produto e direção de arte em ambiente minimalista" loading="lazy"/>
              <span>01 / DIREÇÃO DE ARTE</span>
            </div>
            <div className="visual-note">
              <span className="note-index">UM BOM DESIGN TEM FUNÇÃO.</span>
              <h2>Estética que<br/><em>faz sentido.</em></h2>
              <p>Da escolha tipográfica ao último detalhe de uma campanha, cada decisão visual precisa reforçar a mensagem — não competir com ela.</p>
              <a className="text-link dark-link" href={WHATSAPP_LINK} target="_blank" rel="noreferrer">Fale sobre seu projeto <ArrowUpRight size={16}/></a>
            </div>
            <div className="visual-image visual-image-secondary">
              <img src="https://images.unsplash.com/photo-1545235617-9465d2a55698?q=85&w=900&auto=format&fit=crop" alt="Materiais impressos e estudo de identidade visual" loading="lazy"/>
              <span>02 / IDENTIDADE E MATÉRIA</span>
            </div>
            <div className="visual-aside"><span>MAGESTÀ DIGITAL</span><b>MD.</b><span>COMUNICAÇÃO<br/>COM INTENÇÃO.</span></div>
          </div>
          <p className="visual-disclaimer">Imagens ilustrativas de referência visual. Projetos autorais e cases serão apresentados nesta área conforme forem publicados.</p>
        </section>

        <section className="method-section" id="metodo">
          <div className="section-wrap">
            <div className="section-kicker light-kicker"><span>04 — COMO TRABALHAMOS</span><span>PROCESSO TRANSPARENTE</span></div>
            <div className="method-heading"><h2>Do primeiro papo<br/>à <em>entrega final.</em></h2><p>Um processo próximo, organizado e sem complicação. Você sabe o que está sendo feito e por quê.</p></div>
            <div className="method-steps">
              <article><span>01</span><h3>Imersão</h3><p>Entendemos o negócio, os objetivos, o público e o cenário da marca.</p></article>
              <article><span>02</span><h3>Direção</h3><p>Definimos prioridades, estratégia e linguagem para o projeto.</p></article>
              <article><span>03</span><h3>Criação</h3><p>Desenvolvemos as soluções e alinhamos os detalhes com você.</p></article>
              <article><span>04</span><h3>Entrega</h3><p>Finalizamos os materiais e orientamos os próximos passos.</p></article>
            </div>
          </div>
        </section>

        <section className="contact-section section-wrap" id="contato">
          <div className="contact-overline"><span>05 — PRÓXIMO PASSO</span><span>SEU PROJETO COMEÇA COM UMA CONVERSA</span></div>
          <div className="contact-main">
            <h2>Vamos dar forma<br/>à sua <em>próxima ideia?</em></h2>
            <a className="contact-arrow" href={WHATSAPP_LINK} target="_blank" rel="noreferrer" aria-label="Solicitar orçamento pelo WhatsApp"><ArrowUpRight size={36}/></a>
          </div>
          <div className="contact-bottom"><p>Conte um pouco sobre o seu negócio. A gente conversa sobre o que faz sentido para sua marca.</p><a className="button button-dark" href={WHATSAPP_LINK} target="_blank" rel="noreferrer">Solicitar orçamento <ArrowUpRight size={17}/></a></div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-wrap">
          <div className="footer-main">
            <div className="footer-brand"><img src="/logo.svg" alt="Magestà Digital"/><p>Estratégia e criação para marcas<br/>que têm algo a dizer.</p></div>
            <div className="footer-col"><span>NAVEGAÇÃO</span><a href="#servicos">Serviços</a><a href="#agencia">A agência</a><a href="#metodo">Nosso método</a><a href="#contato">Contato</a></div>
            <div className="footer-col"><span>CONTATO</span><a href={WHATSAPP_LINK} target="_blank" rel="noreferrer">WhatsApp <MoveUpRight size={14}/></a><a href="mailto:magestadigital@gmail.com">magestadigital@gmail.com</a><a href={INSTAGRAM_LINK} target="_blank" rel="noreferrer">Instagram <MoveUpRight size={14}/></a></div>
            <div className="footer-signoff"><span>TOCANTINS, BRASIL</span><b>Ideias<br/><em>em movimento.</em></b></div>
          </div>
          <div className="footer-legal"><span>© {new Date().getFullYear()} MAGESTÀ DIGITAL. TODOS OS DIREITOS RESERVADOS.</span><a href="#inicio">VOLTAR AO TOPO ↑</a></div>
        </div>
      </footer>

      <a className="whatsapp-float" href={WHATSAPP_LINK} target="_blank" rel="noreferrer" aria-label="Fale conosco pelo WhatsApp"><MessageCircle size={21}/></a>
    </div>
  );
};

export default App;
