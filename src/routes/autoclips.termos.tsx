import { createFileRoute } from "@tanstack/react-router";
import {
  AutoClipsShell,
  CONTACT_EMAIL,
  LangDivider,
  Section,
  UPDATED_AT,
} from "@/components/autoclips/AutoClipsPage";

export const Route = createFileRoute("/autoclips/termos")({
  head: () => ({
    meta: [
      { title: "Termos de Uso — AutoClips" },
      { name: "description", content: "Regras de uso do AutoClips e da publicação no TikTok." },
    ],
    links: [{ rel: "canonical", href: "/autoclips/termos" }],
  }),
  component: Terms,
});

const mail = (
  <a className="text-primary underline" href={`mailto:${CONTACT_EMAIL}`}>
    {CONTACT_EMAIL}
  </a>
);

function Terms() {
  return (
    <AutoClipsShell title="Termos de Uso / Terms of Service">
      <p className="text-sm text-muted-foreground">Última atualização: {UPDATED_AT}.</p>

      <Section title="1. Aceitação">
        <p>
          Ao usar o AutoClips, você concorda com estes termos e com a{" "}
          <a className="text-primary underline" href="/autoclips/privacidade">Política de Privacidade</a>. O
          AutoClips é fornecido por João Kelvin B. Novais (JK Systems), Teresina-PI, Brasil.
        </p>
      </Section>

      <Section title="2. O serviço">
        <p>
          O AutoClips é uma ferramenta que roda no seu computador para criar cortes verticais com legenda a partir
          dos seus vídeos e, se você quiser, publicá-los na sua conta do TikTok pela API oficial.
        </p>
      </Section>

      <Section title="3. Seu conteúdo e suas responsabilidades">
        <ul>
          <li>Use apenas vídeos <b>seus ou que você tem autorização para usar</b>, incluindo música, imagens e falas de terceiros.</li>
          <li>Você é responsável pelas legendas, hashtags, configurações e por tudo o que publicar.</li>
          <li>Você deve seguir os Termos de Serviço e as Diretrizes da Comunidade do TikTok, inclusive as regras de divulgação de conteúdo comercial.</li>
          <li>Não use o app para spam, para publicar em contas que não são suas ou para conteúdo ilegal.</li>
        </ul>
      </Section>

      <Section title="4. Publicação no TikTok">
        <ul>
          <li>O app só publica os vídeos que você agendou ou aprovou, com as opções que você escolheu.</li>
          <li>O TikTok pode recusar, atrasar ou limitar publicações. A disponibilidade da API não depende do AutoClips.</li>
          <li>Você pode desconectar sua conta a qualquer momento no próprio app.</li>
        </ul>
      </Section>

      <Section title="5. Garantias e responsabilidade">
        <p>
          O AutoClips é fornecido &quot;como está&quot;, sem garantia de funcionamento ininterrupto ou de
          resultados (como visualizações). Na medida permitida pela lei, não nos responsabilizamos por perdas
          decorrentes do uso do app ou de decisões de plataformas de terceiros.
        </p>
      </Section>

      <Section title="6. Mudanças e contato">
        <p>
          Estes termos podem ser atualizados; a data no topo indica a versão vigente. Aplica-se a lei brasileira.
          Contato: {mail}.
        </p>
      </Section>

      <LangDivider label="English" />

      <Section title="Terms of Service (English)">
        <ul>
          <li>By using AutoClips you agree to these terms and to the Privacy Policy. AutoClips is provided by João Kelvin B. Novais (JK Systems), Brazil.</li>
          <li>AutoClips runs on your computer to create vertical captioned clips from your videos and, if you choose, publish them to your own TikTok account through the official API.</li>
          <li>Only use videos you own or are authorized to use. You are responsible for captions, settings and everything you publish, and you must follow TikTok&apos;s Terms of Service and Community Guidelines, including commercial content disclosure rules.</li>
          <li>The app only publishes videos you scheduled or approved, with the options you chose. TikTok may reject, delay or limit posts. You can disconnect your account at any time.</li>
          <li>AutoClips is provided &quot;as is&quot;, without warranties, to the extent permitted by law. Brazilian law applies. Contact: {mail}.</li>
        </ul>
      </Section>
    </AutoClipsShell>
  );
}
