import { createFileRoute, Link } from "@tanstack/react-router";
import { AutoClipsShell, CONTACT_EMAIL, LangDivider, Section } from "@/components/autoclips/AutoClipsPage";

export const Route = createFileRoute("/autoclips/")({
  head: () => ({
    meta: [
      { title: "AutoClips — cortes verticais com legenda para criadores" },
      {
        name: "description",
        content:
          "AutoClips transforma vídeos longos do próprio criador em cortes verticais com legenda e os publica na conta do TikTok dele, só com a escolha dele.",
      },
    ],
    links: [{ rel: "canonical", href: "/autoclips" }],
  }),
  component: AutoClipsHome,
});

function AutoClipsHome() {
  return (
    <AutoClipsShell title="AutoClips">
      <p className="text-lg text-muted-foreground">
        Ferramenta de computador que ajuda um criador a transformar os próprios vídeos longos (podcasts,
        lives, aulas) em cortes verticais com legenda, prontos para TikTok, Reels e Shorts.
      </p>

      <Section title="Como funciona">
        <ul>
          <li>O criador envia um vídeo próprio ou autorizado. O AutoClips transcreve a fala e sugere os melhores trechos.</li>
          <li>Cada corte sai em 9:16 com legenda gravada, volume ajustado e uma capa no estilo do vídeo.</li>
          <li>O criador revisa o corte, escreve ou edita a legenda, escolhe a privacidade e as interações (comentários, dueto, costura) e agenda.</li>
          <li>
            No horário escolhido, o AutoClips publica o vídeo <b>na conta do TikTok do próprio criador</b>, pela
            Content Posting API oficial. Nada é publicado sem a escolha explícita do criador para aquele corte.
          </li>
        </ul>
      </Section>

      <Section title="Integração com o TikTok">
        <ul>
          <li><b>Login Kit:</b> o criador conecta a própria conta e pode desconectar a qualquer momento.</li>
          <li><b>user.info.basic:</b> mostrar dentro do app a conta conectada (nome e foto).</li>
          <li><b>video.publish:</b> publicar o corte agendado com a legenda, a privacidade e as interações escolhidas.</li>
          <li><b>video.upload:</b> alternativa opcional: mandar o corte para os rascunhos do TikTok, para o criador finalizar no app.</li>
        </ul>
        <p>
          Antes de cada post, o AutoClips consulta as opções da conta e só oferece a privacidade e as interações
          que a conta permite. Os dados de acesso ficam no computador do criador.
        </p>
      </Section>

      <p className="text-sm">
        Leia a{" "}
        <Link to="/autoclips/privacidade" className="text-primary underline">
          Política de Privacidade
        </Link>{" "}
        e os{" "}
        <Link to="/autoclips/termos" className="text-primary underline">
          Termos de Uso
        </Link>
        . Dúvidas: <a className="text-primary underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>

      <LangDivider label="English" />

      <Section title="What AutoClips does">
        <p>
          AutoClips is a desktop tool that helps a single creator turn their own long videos (podcasts, lives,
          lessons) into short vertical clips with captions. The creator reviews each clip, writes or edits the
          caption, picks the privacy level and interaction settings, and schedules it. At the scheduled time the
          app posts the video to the creator&apos;s own TikTok account through the Content Posting API (Direct
          Post). Nothing is posted without the creator&apos;s explicit choice for that clip.
        </p>
        <ul>
          <li><b>user.info.basic:</b> show the connected account (display name and avatar) inside the app.</li>
          <li><b>video.publish:</b> publish the clip the creator scheduled, with the caption, privacy level and interaction settings they chose.</li>
          <li><b>video.upload:</b> optional fallback: send the clip to the creator&apos;s TikTok inbox as a draft.</li>
        </ul>
        <p>
          See the{" "}
          <Link to="/autoclips/privacidade" className="text-primary underline">Privacy Policy</Link> and the{" "}
          <Link to="/autoclips/termos" className="text-primary underline">Terms of Service</Link>.
        </p>
      </Section>
    </AutoClipsShell>
  );
}
