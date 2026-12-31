import type { PostMeta } from "@/lib/blog/types";
import Link from "next/link";
import { P, H2, UL, LI, Strong, Callout } from "@/components/article-ui";
import { AUTHOR, WHATSAPP_URL } from "@/lib/blog/site";

export const meta: PostMeta = {
  slug: "guia-transplante-capilar",
  title: "Transplante capilar: comece por aqui",
  description:
    "Por onde começar sobre transplante capilar: técnica FUE, área doadora, preço, dor, recuperação, resultado e como escolher uma clínica, tudo em um só lugar.",
  publishedAt: "2026-07-26",
  updatedAt: "2026-12-31",
  readingTime: 6,
  category: "Guias",
  author: AUTHOR,
  coverImage: {
    src: "/blog/guia-transplante-capilar/cover.jpg",
    alt: "Ilustração editorial representando o planejamento cirúrgico do transplante capilar",
  },
};

export default function Article() {
  return (
    <>
      <P>{"Transplante capilar envolve decisões em sequência: entender a técnica, avaliar a área doadora, planejar a linha frontal, entender o que esperar de dor e recuperação, e só depois chegar ao resultado final. Este guia organiza os artigos do blog na ordem em que essas dúvidas costumam aparecer."}</P>

      <H2 id="a-tecnica">{"A técnica"}</H2>
      <UL>
        <LI><Link href="/blog/transplante-capilar-fue-o-que-e" className="underline">{"O que é transplante capilar FUE"}</Link>{": guia completo sobre a técnica, do início ao fim."}</LI>
        <LI><Link href="/blog/tecnica-fue-transplante-capilar" className="underline">{"Como funciona a técnica FUE"}</Link>{": extração, punch, cicatrizes e diferenças para a FUT."}</LI>
        <LI><Link href="/blog/fue-ou-fut" className="underline">{"FUE ou FUT"}</Link>{": qual a diferença e por que a FUE é hoje a mais usada."}</LI>
        <LI><Link href="/blog/dhi-ou-fue" className="underline">{"DHI ou FUE"}</Link>{": por que FUE descreve a extração e DHI a implantação, e o que realmente muda na cirurgia."}</LI>
        <LI><Link href="/blog/tecnologias-transplante-capilar" className="underline">{"Tecnologias no transplante capilar"}</Link>{": o que cada equipamento realmente muda no resultado."}</LI>
        <LI><Link href="/blog/graftis-contagem-ao-vivo-transplante-capilar" className="underline">{"Graftis: controle de qualidade no transplante capilar"}</Link>{": o sistema próprio do Instituto Frauches para contagem folicular ao vivo."}</LI>
        <LI><Link href="/blog/microscopio-no-transplante-capilar" className="underline">{"Microscópio no transplante capilar"}</Link>{": por que a triagem sob aumento reduz a transecção e ajuda na sobrevivência do enxerto."}</LI>
        <LI><Link href="/blog/punch-transplante-capilar" className="underline">{"Punch no transplante capilar"}</Link>{": por que o diâmetro e o tipo do instrumento influenciam a extração e a cicatrização da área doadora."}</LI>
        <LI><Link href="/blog/transplante-capilar-coroa-redemoinho" className="underline">{"Transplante da coroa: por que o redemoinho torna essa região mais difícil"}</Link>{": desafios técnicos únicos da coroa, incluindo whorl, direção complexa dos fios e alto consumo de enxertos."}</LI>
        <LI><Link href="/blog/armazenamento-enxertos-transplante-capilar" className="underline">{"Armazenamento dos enxertos no transplante capilar"}</Link>{": solução, temperatura e tempo fora do corpo na sobrevivência dos folículos."}</LI>
      </UL>

      <H2 id="planejamento-e-area-doadora">{"Planejamento e área doadora"}</H2>
      <UL>
        <LI><Link href="/blog/area-doadora-transplante-capilar" className="underline">{"Área doadora: o patrimônio do transplante capilar"}</Link>{": por que ela é limitada e como se preserva."}</LI>
        <LI><Link href="/blog/quantos-fios-transplante-capilar" className="underline">{"Quantos fios preciso no transplante capilar"}</Link>{": como estágio da calvície, densidade e área doadora definem esse número."}</LI>
        <LI><Link href="/blog/miniaturizacao-area-doadora-transplante-capilar" className="underline">{"Miniaturização na área doadora: por que muda o planejamento"}</Link>{": como a tricoscopia pré-operatória mostra se a nuca e as laterais são estáveis o bastante para a cirurgia."}</LI>
        <LI><Link href="/blog/area-doadora-fraca-transplante-capilar" className="underline">{"Área doadora fraca: ainda dá para fazer transplante capilar?"}</Link>{": o que ainda é possível com reserva limitada, quando pelos do corpo entram e quando operar não compensa."}</LI>
        <LI><Link href="/blog/densidade-area-doadora-transplante-capilar" className="underline">{"Densidade da área doadora: como é calculada antes do transplante"}</Link>{": unidades foliculares por cm², calibre dos fios e quanto dá para extrair com segurança."}</LI>
        <LI><Link href="/blog/donor-dominance-transplante-capilar" className="underline">{"Donor dominance no transplante capilar: por que o fio não cai?"}</Link>{": o princípio que faz o fio da nuca manter a resistência à calvície, seus limites e a zona segura."}</LI>
        <LI><Link href="/blog/dense-packing-transplante-capilar" className="underline">{"Dense packing no transplante capilar"}</Link>{": quando enxertos muito próximos ajudam, quais são os riscos e como a densidade é definida."}</LI>
        <LI><Link href="/blog/cor-do-cabelo-transplante-capilar" className="underline">{"Cor do cabelo e transplante capilar"}</Link>{": como o contraste entre fio e pele muda a densidade percebida, e o que considerar em cabelos escuros, claros e grisalhos."}</LI>
        <LI><Link href="/blog/hairline-natural-transplante-capilar" className="underline">{"Hairline natural"}</Link>{": como é desenhada a linha frontal."}</LI>
        <LI><Link href="/blog/como-identificar-transplante-capilar-natural" className="underline">{"Como identificar um transplante capilar natural"}</Link>{": os sinais de um bom planejamento."}</LI>
        <LI><Link href="/blog/calvicie-feminina-transplante-capilar" className="underline">{"Calvície feminina: transplante capilar funciona?"}</Link>{": causas da queda em mulheres, critérios de candidatura e o que muda no planejamento."}</LI>
      </UL>

      <H2 id="decisao-e-orcamento">{"Decisão e orçamento"}</H2>
      <UL>
        <LI><Link href="/blog/quanto-custa-transplante-capilar" className="underline">{"Quanto custa um transplante capilar"}</Link>{": o que define o preço, e por que desconfiar de valores muito baixos."}</LI>
        <LI><Link href="/blog/como-escolher-clinica-transplante-capilar" className="underline">{"Como escolher uma clínica de transplante capilar"}</Link>{": os critérios que realmente importam."}</LI>
        <LI><Link href="/blog/transplante-capilar-espirito-santo-como-escolher-clinica" className="underline">{"Transplante capilar no ES: como escolher a clínica certa"}</Link>{": o mesmo checklist aplicado a quem pesquisa no Espírito Santo."}</LI>
        <LI><Link href="/blog/o-que-perguntar-consulta-transplante-capilar" className="underline">{"O que perguntar antes do transplante capilar"}</Link>{": o checklist pra levar na consulta."}</LI>
        <LI><Link href="/blog/quem-realiza-transplante-capilar" className="underline">{"Quem realiza o transplante capilar"}</Link>{": o que cabe ao médico, o que a equipe faz sob supervisão e o que perguntar sobre isso."}</LI>
        <LI><Link href="/blog/exames-antes-do-transplante-capilar" className="underline">{"Exames antes do transplante capilar"}</Link>{": o que costuma ser pedido na avaliação pré-operatória."}</LI>
        <LI><Link href="/blog/diabetes-transplante-capilar" className="underline">{"Diabetes e transplante capilar"}</Link>{": quando dá para operar com segurança, o peso do controle glicêmico e o que muda na avaliação e no pós-operatório."}</LI>
        <LI><Link href="/blog/anticoagulante-transplante-capilar" className="underline">{"Anticoagulante e transplante capilar"}</Link>{": quando a cirurgia é possível, por que o sangramento pesa nos enxertos e quem decide sobre o remédio."}</LI>
        <LI><Link href="/blog/transplante-capilar-apos-60-anos" className="underline">{"Transplante capilar depois dos 60 anos"}</Link>{": por que a idade não é uma barreira, e como a avaliação muda quando você é paciente mais velho."}</LI>
      </UL>

      <H2 id="cirurgia-dor-e-recuperacao">{"Cirurgia, dor e recuperação"}</H2>
      <UL>
        <LI><Link href="/blog/transplante-capilar-doi" className="underline">{"Transplante capilar dói?"}</Link>{": anestesia, sedação e o que esperar durante a cirurgia."}</LI>
        <LI><Link href="/blog/sedacao-transplante-capilar" className="underline">{"Sedação no transplante capilar"}</Link>{": como funciona e a segurança do procedimento."}</LI>
        <LI><Link href="/blog/quanto-tempo-dura-transplante-capilar" className="underline">{"Quanto tempo dura a cirurgia"}</Link>{": as etapas do dia da cirurgia e os fatores que influenciam a duração total."}</LI>
        <LI><Link href="/blog/dormir-durante-transplante-capilar" className="underline">{"Posso dormir durante a cirurgia?"}</Link>{": como funciona a sedação venosa e por que o paciente dorme o procedimento inteiro."}</LI>
        <LI><Link href="/blog/recuperacao-transplante-capilar" className="underline">{"Recuperação do transplante capilar"}</Link>{": cuidados e cronograma dos primeiros dias."}</LI>
        <LI><Link href="/blog/minoxidil-apos-transplante-capilar" className="underline">{"Quando reiniciar minoxidil após o transplante"}</Link>{": timing, irritação e como combinar com o plano médico de recuperação."}</LI>
        <LI><Link href="/blog/finasterida-dutasterida-apos-transplante" className="underline">{"Continuar finasterida ou dutasterida após o transplante capilar"}</Link>{": por que manter o medicamento é essencial para preservar o cabelo nativo e quando é obrigatório."}</LI>
        <LI><Link href="/blog/shock-loss-transplante-capilar" className="underline">{"O que é shock loss"}</Link>{": por que alguns fios caem nas primeiras semanas após a cirurgia, e quando isso é esperado."}</LI>
        <LI><Link href="/blog/primeiras-24-horas-transplante-capilar" className="underline">{"Primeiras 24 horas após o transplante capilar"}</Link>{": o que é normal no primeiro dia, checklist de cuidados e sinais de alerta."}</LI>
        <LI><Link href="/blog/como-dormir-depois-transplante-capilar" className="underline">{"Como dormir depois do transplante capilar"}</Link>{": posição, altura da cabeça, travesseiro, relação com o inchaço e quando voltar a dormir de lado."}</LI>
        <LI><Link href="/blog/inchaco-transplante-capilar" className="underline">{"Inchaço depois do transplante capilar"}</Link>{": por que a testa e as pálpebras incham, quantos dias dura e quais sinais pedem atendimento."}</LI>
        <LI><Link href="/blog/vermelhidao-apos-transplante-capilar" className="underline">{"Vermelhidão após o transplante capilar"}</Link>{": quanto tempo dura, o que muda com o tom de pele, o que prolonga e quando ela é sinal de problema."}</LI>
        <LI><Link href="/blog/nadar-apos-transplante-capilar" className="underline">{"Nadar após transplante capilar"}</Link>{": por que piscina, mar e sauna precisam esperar, e como voltar à água com segurança."}</LI>
        <LI><Link href="/blog/voltar-ao-trabalho-apos-transplante-capilar" className="underline">{"Voltar ao trabalho após transplante capilar"}</Link>{": prazos por tipo de trabalho, efeito da raspagem e do inchaço e como planejar a folga."}</LI>
      </UL>

      <H2 id="resultado">{"Resultado"}</H2>
      <UL>
        <LI><Link href="/blog/resultado-transplante-capilar-linha-do-tempo" className="underline">{"Quanto tempo demora o resultado"}</Link>{": a linha do tempo mês a mês, da queda inicial ao resultado final."}</LI>
        <LI><Link href="/blog/antes-e-depois-transplante-capilar" className="underline">{"Antes e depois do transplante capilar"}</Link>{": como analisar fotos de resultado com critério."}</LI>
        <LI><Link href="/blog/sinais-transplante-capilar-mal-feito" className="underline">{"Sinais de transplante capilar mal feito"}</Link>{": o que observar, e quando vale buscar uma correção."}</LI>
        <LI><Link href="/blog/transplante-capilar-e-definitivo" className="underline">{"Transplante capilar dura para sempre?"}</Link>{": a durabilidade dos fios e o papel do tratamento clínico complementar."}</LI>
        <LI><Link href="/blog/segunda-cirurgia-transplante-capilar" className="underline">{"Segunda cirurgia de transplante capilar"}</Link>{": quando faz sentido reoperar, quantas cirurgias a área doadora permite e quanto tempo esperar."}</LI>
        <LI><Link href="/blog/correcao-transplante-capilar" className="underline">{"Correção de transplante capilar"}</Link>{": como tratar plugs antigos, hairline artificial e cicatriz de FUT, e o que a área doadora ainda permite."}</LI>
      </UL>

      <H2 id="casos-especiais">{"Casos especiais"}</H2>
      <UL>
        <LI><Link href="/blog/transplante-de-barba" className="underline">{"Transplante de barba"}</Link>{": como funciona a mesma técnica FUE aplicada ao rosto, e quem é candidato."}</LI>
        <LI><Link href="/blog/transplante-de-sobrancelha" className="underline">{"Transplante de sobrancelha"}</Link>{": quem pode fazer, por que a direção dos fios é o ponto mais crítico e como é a recuperação."}</LI>
        <LI><Link href="/blog/body-hair-transplant" className="underline">{"Body hair transplant"}</Link>{": quando pelos da barba e do tórax entram como área doadora, e quais são os limites desse recurso."}</LI>
        <LI><Link href="/blog/transplante-capilar-apos-queimadura" className="underline">{"Transplante capilar após queimadura"}</Link>{": quando a cicatriz aceita enxertos, o que os estudos mostram e quando o caso pede outra abordagem."}</LI>
        <LI><Link href="/blog/transplante-capilar-apos-micropigmentacao" className="underline">{"Transplante capilar após micropigmentação"}</Link>{": quando o pigmento pode ficar, quando sai antes com laser e como as duas técnicas se combinam."}</LI>
        <LI><Link href="/blog/transplante-capilar-cabelo-cacheado" className="underline">{"Transplante capilar em cabelo cacheado"}</Link>{": por que o folículo curvo muda a extração FUE, o que os estudos mostram e por que o cacho ajuda na cobertura."}</LI>
        <LI><Link href="/blog/transplante-capilar-cabelo-crespo" className="underline">{"Transplante capilar em cabelo crespo"}</Link>{": o diagnóstico que vem antes da cirurgia, a densidade da área doadora, o risco de queloide e os cuidados com tranças e química."}</LI>
      </UL>

      <H2 id="perguntas-frequentes">{"Perguntas frequentes"}</H2>
      <P>{"Reunimos as dúvidas mais comuns sobre transplante capilar, com respostas diretas, em um só lugar: "}<Link href="/blog/faq-transplante-capilar" className="underline">{"FAQ completo sobre transplante capilar"}</Link>{"."}</P>

      <Callout>{"Este conteúdo tem caráter educativo e não substitui uma consulta médica. O planejamento cirúrgico depende de avaliação individual da área doadora e do padrão de calvície."}</Callout>

      <P>{"Se você já entendeu o processo e quer saber como ele se aplica ao seu caso, o próximo passo é uma avaliação com o Dr. Vitor Frauches. "}<a href={WHATSAPP_URL} className="underline" target="_blank" rel="noopener noreferrer"><Strong>{"Agende pelo WhatsApp"}</Strong></a>{"."}</P>
    </>
  );
}
