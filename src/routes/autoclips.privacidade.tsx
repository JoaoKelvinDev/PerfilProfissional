import { createFileRoute } from "@tanstack/react-router";
import {
  AutoClipsShell,
  CONTACT_EMAIL,
  LangDivider,
  Section,
  UPDATED_AT,
} from "@/components/autoclips/AutoClipsPage";

export const Route = createFileRoute("/autoclips/privacidade")({
  head: () => ({
    meta: [
      { title: "Política de Privacidade — AutoClips" },
      { name: "description", content: "Como o AutoClips trata os dados do criador e da conta do TikTok." },
    ],
    links: [{ rel: "canonical", href: "/autoclips/privacidade" }],
  }),
  component: Privacy,
});

const mail = (
  <a className="text-primary underline" href={`mailto:${CONTACT_EMAIL}`}>
    {CONTACT_EMAIL}
  </a>
);

function Privacy() {
  return (
    <AutoClipsShell title="Política de Privacidade / Privacy Policy">
      <p className="text-sm text-muted-foreground">Última atualização: {UPDATED_AT}.</p>

      <Section title="1. Quem somos">
        <p>
          O AutoClips é desenvolvido por João Kelvin B. Novais (JK Systems), Teresina-PI, Brasil, responsável pelo
          tratamento dos dados descritos aqui. Contato: {mail}.
        </p>
      </Section>

      <Section title="2. Onde o app roda">
        <p>
          O AutoClips roda <b>no computador do próprio criador</b>. Os vídeos, as transcrições, os cortes e os
          dados de acesso ao TikTok ficam guardados localmente, nesse computador. Não mantemos servidor que
          receba ou armazene os vídeos ou as contas dos usuários.
        </p>
      </Section>

      <Section title="3. Dados do TikTok que o app usa">
        <ul>
          <li><b>Identificador da conta (open_id), nome de exibição e foto:</b> para mostrar qual conta está conectada.</li>
          <li><b>Tokens de acesso e de renovação:</b> para publicar em nome do criador, só o que ele agendou.</li>
          <li><b>Opções da conta</b> (privacidade permitida, interações liberadas, duração máxima): para oferecer só o que a conta aceita.</li>
          <li><b>Status da publicação</b> e o link do post: para mostrar ao criador se o vídeo saiu.</li>
        </ul>
        <p>
          Esses dados ficam só no computador do criador. Não são vendidos, compartilhados com terceiros nem
          usados para publicidade.
        </p>
      </Section>

      <Section title="4. O que é enviado a terceiros">
        <ul>
          <li>
            <b>TikTok:</b> o vídeo do corte, a legenda, as hashtags e as configurações de privacidade e interação
            escolhidas, enviados pela API oficial na hora agendada.
          </li>
          <li>
            <b>Google Gemini (opcional):</b> só se o criador configurar a própria chave de API. Nesse caso, o texto
            transcrito dos trechos e alguns quadros do vídeo são enviados ao Google para sugerir trechos, legendas
            e o estilo da capa. Sem a chave, tudo é feito localmente. O uso segue os termos do Google.
          </li>
        </ul>
      </Section>

      <Section title="5. Seus controles">
        <ul>
          <li><b>Desconectar:</b> o botão &quot;Desconectar&quot; no app revoga o acesso no TikTok e apaga os tokens guardados.</li>
          <li>Você também pode remover o acesso pelo app do TikTok, em Configurações e privacidade → Segurança → Apps e serviços.</li>
          <li><b>Apagar dados:</b> excluir um projeto no app apaga o vídeo, a transcrição e os cortes desse projeto do computador.</li>
          <li>Nenhum vídeo é publicado sem que o criador tenha agendado aquele corte.</li>
        </ul>
      </Section>

      <Section title="6. Segurança, crianças e mudanças">
        <p>
          Os dados ficam no computador do criador; recomendamos manter o computador protegido por senha. O app é
          destinado a criadores maiores de 18 anos ou com a idade mínima exigida pelo TikTok. Se esta política
          mudar, a data no topo será atualizada. Direitos previstos na LGPD (Lei 13.709/2018) podem ser exercidos
          pelo e-mail {mail}.
        </p>
      </Section>

      <LangDivider label="English" />

      <Section title="Privacy Policy (English)">
        <p>
          AutoClips is developed by João Kelvin B. Novais (JK Systems), Teresina, Brazil. Contact: {mail}.
        </p>
        <ul>
          <li>
            <b>Local app:</b> AutoClips runs on the creator&apos;s own computer. Videos, transcripts, clips and
            TikTok access data are stored locally. We do not run a server that receives or stores users&apos;
            videos or accounts.
          </li>
          <li>
            <b>TikTok data used:</b> account identifier (open_id), display name and avatar (to show the connected
            account); access and refresh tokens (to publish only what the creator scheduled); account options
            from creator_info (allowed privacy levels, interactions, max duration); publish status and post link.
            This data stays on the creator&apos;s computer and is never sold, shared with third parties or used
            for advertising.
          </li>
          <li>
            <b>Sent to TikTok:</b> the clip video, caption, hashtags, privacy and interaction settings chosen by
            the creator, through the official API at the scheduled time.
          </li>
          <li>
            <b>Google Gemini (optional):</b> only if the creator configures their own API key, transcript text and
            a few video frames are sent to Google to suggest clips, captions and the cover style.
          </li>
          <li>
            <b>Your controls:</b> &quot;Disconnect&quot; in the app revokes TikTok access and deletes the stored
            tokens; you can also remove access in the TikTok app. Deleting a project removes its video, transcript
            and clips from the computer. Nothing is posted unless the creator scheduled that clip.
          </li>
          <li>Requests and questions: {mail}.</li>
        </ul>
      </Section>
    </AutoClipsShell>
  );
}
