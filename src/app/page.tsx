"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import AboutMetric from '@/components/sections/about/AboutMetric';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardTwentyOne from '@/components/sections/feature/FeatureCardTwentyOne';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroBillboardTestimonial from '@/components/sections/hero/HeroBillboardTestimonial';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';
import { Award, Smile, Sparkles } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-shift"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="smallMedium"
        sizing="mediumLarge"
        background="noiseDiagonalGradient"
        cardStyle="layered-gradient"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="solid"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Início",
          id: "hero",
        },
        {
          name: "Sobre",
          id: "about",
        },
        {
          name: "Destaques",
          id: "features",
        },
        {
          name: "Depoimentos",
          id: "testimonials",
        },
        {
          name: "Contato",
          id: "contact",
        },
      ]}
      brandName="SL Hair Beauty"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardTestimonial
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars",
      }}
      title="Transformando sua autoestima com dedicação e arte"
      description="No SL Hair Beauty, cada detalhe é planejado para realçar sua beleza natural. Sob o comando da talentosa Simone, entregamos um atendimento exclusivo em um ambiente preparado para seu conforto absoluto."
      testimonials={[
        {
          name: "Neide S.",
          handle: "@cliente",
          testimonial: "Atendimento nota 10 com uma profissional dedicada e educada.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-messy-makeup-products-table_23-2149363784.jpg?_wi=1",
          imageAlt: "elegant salon interior modern hair",
        },
        {
          name: "Mairini T.",
          handle: "@cliente",
          testimonial: "Ambiente muito aconchegante e profissional incrível.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-posing-with-photo-tape-red-background_114579-60942.jpg?_wi=1",
          imageAlt: "elegant salon interior modern hair",
        },
        {
          name: "Shirllei S.",
          handle: "@cliente",
          testimonial: "Excelente profissional, rápida e caprichosa.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/make-up-artist-work-her-beauty-visage-studio-salon-woman-professional-make-up-master-beauty-club-concept_627829-9066.jpg?_wi=1",
          imageAlt: "elegant salon interior modern hair",
        },
        {
          name: "Ana B.",
          handle: "@cliente",
          testimonial: "A Simone tem mãos de fada, o resultado foi impecável.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/two-women-taking-selfie-together-after-session-shopping_23-2148673258.jpg",
          imageAlt: "elegant salon interior modern hair",
        },
        {
          name: "Julia M.",
          handle: "@cliente",
          testimonial: "O melhor atendimento que já tive em um salão.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-smiling-redhaired-woman-sitting-windowsill_231208-14235.jpg",
          imageAlt: "elegant salon interior modern hair",
        },
      ]}
      buttons={[
        {
          text: "Agendar Agora",
          href: "https://wa.me/5500000000000",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/high-angle-messy-makeup-products-table_23-2149363784.jpg?_wi=2"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/flower-shop-collection-concept_23-2151921106.jpg",
          alt: "Client avatar 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/selfconfident-young-calm-woman-stylish-black-silk-home-suit-looks-into-window-stands-cozy-l_197531-33674.jpg",
          alt: "Client avatar 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/blurred-vanity-with-plenty-mirrors_1203-80.jpg",
          alt: "Client avatar 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/african-american-woman-applying-hairdresser-hairstylist-beauty-saloon_627829-4642.jpg",
          alt: "Client avatar 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/professional-barber-man-apron-holding-trimmer-hair-brushes-happy-cheerfuul-smiling_141793-37016.jpg",
          alt: "Client avatar 5",
        },
      ]}
      avatarText="Mais de 500 clientes atendidas"
      marqueeItems={[
        {
          type: "text",
          text: "Excelência Técnica",
        },
        {
          type: "text",
          text: "Atendimento Exclusivo",
        },
        {
          type: "text",
          text: "Ambiente Acolhedor",
        },
        {
          type: "text",
          text: "Beleza Natural",
        },
        {
          type: "text",
          text: "Resultados Impecáveis",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <AboutMetric
      useInvertedBackground={true}
      title="Nossa Essência"
      metrics={[
        {
          icon: Sparkles,
          label: "Talento",
          value: "Profissional",
        },
        {
          icon: Smile,
          label: "Ambiente",
          value: "Acolhedor",
        },
        {
          icon: Award,
          label: "Compromisso",
          value: "Exclusivo",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyOne
      useInvertedBackground={false}
      title="Destaques de Atendimento"
      description="Nossa excelência técnica unida a um atendimento humanizado cria a experiência que você merece."
      accordionItems={[
        {
          id: "f1",
          title: "Rapidez e Precisão",
          content: "Excelência técnica com agilidade que valoriza seu tempo sem perder a qualidade dos resultados.",
        },
        {
          id: "f2",
          title: "Cuidado com o Cliente",
          content: "Atendimento educado e focado no seu bem-estar, garantindo conforto em cada etapa.",
        },
        {
          id: "f3",
          title: "Talento Comprovado",
          content: "Profissionalismo reconhecido por quem entende de beleza e valoriza um atendimento impecável.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/make-up-artist-work-her-beauty-visage-studio-salon-woman-professional-make-up-master-beauty-club-concept_627829-9066.jpg?_wi=2"
      mediaAnimation="blur-reveal"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="split"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t1",
          name: "Neide S.",
          date: "10/2023",
          title: "Cliente Satisfeita",
          quote: "Atendimento nota 10 com uma profissional dedicada e educada.",
          tag: "Excelente",
          avatarSrc: "http://img.b2bpic.net/free-photo/two-women-taking-selfie-together-after-session-shopping_23-2148673258.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-messy-makeup-products-table_23-2149363784.jpg?_wi=3",
          imageAlt: "smiling woman beauty salon portrait",
        },
        {
          id: "t2",
          name: "Mairini T.",
          date: "11/2023",
          title: "Ambiente nota 10",
          quote: "Ambiente muito aconchegante e profissional incrível.",
          tag: "Adorei",
          avatarSrc: "http://img.b2bpic.net/free-photo/portrait-young-smiling-redhaired-woman-sitting-windowsill_231208-14235.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-posing-with-photo-tape-red-background_114579-60942.jpg?_wi=2",
          imageAlt: "smiling woman beauty salon portrait",
        },
        {
          id: "t3",
          name: "Shirllei S.",
          date: "12/2023",
          title: "Experiência Ótima",
          quote: "Excelente profissional, rápida e caprichosa.",
          tag: "Recomendo",
          avatarSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-blissful-fair-haired-girl-with-sincere-smile-posing-her-birthday-blue-eyed-lady-with-blonde-curly-hair-enjoying-photoshoot-with-party-balloons-laughing_197531-21415.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/make-up-artist-work-her-beauty-visage-studio-salon-woman-professional-make-up-master-beauty-club-concept_627829-9066.jpg?_wi=3",
          imageAlt: "smiling woman beauty salon portrait",
        },
        {
          id: "t4",
          name: "Ana B.",
          date: "01/2024",
          title: "Transformação",
          quote: "A Simone tem mãos de fada, o resultado foi impecável.",
          tag: "Perfeito",
          avatarSrc: "http://img.b2bpic.net/free-photo/best-friends-smiling-each-other_23-2148238236.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/team-bride-celebrating-before-wedding_23-2149329119.jpg",
          imageAlt: "smiling woman beauty salon portrait",
        },
        {
          id: "t5",
          name: "Julia M.",
          date: "02/2024",
          title: "Atendimento Premium",
          quote: "O melhor atendimento que já tive em um salão.",
          tag: "5 Estrelas",
          avatarSrc: "http://img.b2bpic.net/free-photo/retired-adult-taking-room-key-card_482257-76507.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/flower-shop-collection-concept_23-2151921106.jpg",
          imageAlt: "smiling woman beauty salon portrait",
        },
      ]}
      title="O Que Dizem Nossas Clientes"
      description="A satisfação das nossas clientes é o reflexo da dedicação e carinho que colocamos em cada transformação."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "Como faço para agendar um horário?",
          content: "Você pode agendar seu horário diretamente pelo nosso WhatsApp clicando no botão no topo da página.",
        },
        {
          id: "q2",
          title: "Onde fica localizado o salão?",
          content: "Estamos em um local planejado para o seu conforto. Entre em contato para saber mais detalhes sobre a localização.",
        },
        {
          id: "q3",
          title: "Atendem todos os tipos de cabelo?",
          content: "Sim, a Simone tem alta competência técnica para diversos tipos e necessidades de cabelos.",
        },
      ]}
      sideTitle="Dúvidas Frequentes"
      faqsAnimation="blur-reveal"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={true}
      title="Agende sua transformação"
      description="Estamos prontos para atender você com exclusividade. Envie sua mensagem e venha conhecer o SL Hair Beauty."
      inputs={[
        {
          name: "nome",
          type: "text",
          placeholder: "Seu nome",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Seu e-mail",
          required: true,
        },
      ]}
      textarea={{
        name: "mensagem",
        placeholder: "Como posso te ajudar?",
        rows: 4,
        required: true,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/retired-adult-taking-room-key-card_482257-76507.jpg"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "SL Hair Beauty",
          items: [
            {
              label: "Início",
              href: "#hero",
            },
            {
              label: "Sobre",
              href: "#about",
            },
          ],
        },
        {
          title: "Atendimento",
          items: [
            {
              label: "WhatsApp",
              href: "https://wa.me/5500000000000",
            },
            {
              label: "Contato",
              href: "#contact",
            },
          ],
        },
      ]}
      bottomLeftText="© 2024 SL Hair Beauty"
      bottomRightText="Todos os direitos reservados."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
