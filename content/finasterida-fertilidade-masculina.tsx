import type { PostMeta } from "@/lib/blog/types";
import Link from "next/link";
import { P, H2, H3, UL, OL, LI, Strong, Callout, Cta } from "@/components/article-ui";
import { AUTHOR, WHATSAPP_URL } from "@/lib/blog/site";

export const meta: PostMeta = {
  slug: "finasterida-fertilidade-masculina",
  title: "Finasterida e fertilidade masculina: altera o espermograma?",
  description: "Finasterida e fertilidade masculina: o que estudos em humanos mostram sobre o espermograma, quem tem mais risco, se o efeito é reversível e quando investigar.",
  publishedAt: "2026-12-07",
  updatedAt: "2026-12-07",
  readingTime: 9,
  category: "Tratamentos capilares",
  author: AUTHOR,
  coverImage: {
    src: "/blog/finasterida-fertilidade-masculina/cover.jpg",
    alt: "Cartela de comprimidos ao lado de um microscópio e de um frasco de coleta em bancada clínica, ilustrando a relação entre finasterida e fertilidade masculina",
  },
};

export default function Article() {
  return (
    <>
      <H2 id="resposta-direta">{"Resposta direta"}</H2>
      <P>{"A relação entre finasterida e fertilidade masculina preocupa muitos homens jovens que tratam a calvície e pensam em ter filhos. Pelo que os estudos em humanos mostram até hoje, a finasterida de 1 mg, a dose usada para queda de cabelo, não alterou o espermograma de homens com sêmen normal no principal ensaio controlado sobre o tema. O cenário muda em quem já tem contagem de espermatozoides baixa: nesse grupo, há registros de piora do espermograma durante o uso e de melhora depois que o remédio foi interrompido."}</P>
      <P>{"Em outras palavras, o risco não é igual para todos. Ele se concentra em homens com fertilidade já comprometida, muitas vezes sem saber disso. Por esse motivo, planos de ter filhos, tempo de tentativa e histórico reprodutivo entram na conversa antes de prescrever o medicamento."}</P>
      <Cta href={WHATSAPP_URL}>{"Está tentando ter filhos, ou pretende tentar em breve, e usa finasterida? Converse antes de mudar qualquer coisa: a avaliação ajuda a decidir com segurança o que fazer com o tratamento da calvície."}</Cta>

      <H2 id="por-que-a-duvida-existe">{"Por que a finasterida pode mexer com a fertilidade?"}</H2>
      <P>{"A finasterida reduz a produção de DHT (di-hidrotestosterona), um hormônio derivado da testosterona. Ela faz isso bloqueando a enzima 5-alfa-redutase tipo 2. No couro cabeludo, menos DHT significa menos miniaturização dos folículos, que é o mecanismo da alopecia androgenética (a calvície de padrão hereditário). O funcionamento do remédio no cabelo está explicado com mais detalhe no artigo sobre "}<Link href="/blog/finasterida-para-calvicie" className="underline">{"finasterida para calvície"}</Link>{"."}</P>
      <P>{"A mesma enzima também atua na próstata, nas vesículas seminais e em outras estruturas do aparelho reprodutor. Uma revisão de 2017 sobre inibidores da 5-alfa-redutase e reprodução masculina descreve que, em quem usa esses remédios, a DHT cai bastante enquanto a testosterona fica relativamente estável. A mesma revisão lembra que esses medicamentos podem reduzir o volume do ejaculado e, em alguns homens, a contagem e a motilidade dos espermatozoides."}</P>
      <P>{"Há um detalhe importante: grande parte desses dados vem de doses maiores, usadas para o aumento benigno da próstata. A dose da calvície é menor e foi estudada em menos trabalhos. A própria revisão de 2017 aponta que nenhum estudo avaliou desfechos reais de fertilidade, como taxa de gravidez. O que existe são medidas do sêmen."}</P>

      <H2 id="o-que-mostra-o-ensaio-controlado">{"Finasterida 1 mg altera o espermograma de homens saudáveis?"}</H2>
      <P>{"No principal ensaio controlado sobre o assunto, não. Em um estudo duplo-cego publicado em 1999, 181 homens de 19 a 41 anos receberam finasterida 1 mg ou placebo por 48 semanas, seguidas de 60 semanas sem o remédio. Um subgrupo de 79 participantes coletou amostras de sêmen ao longo do estudo."}</P>
      <P>{"Os pesquisadores não encontraram efeito significativo sobre concentração de espermatozoides, total por ejaculado, motilidade ou morfologia. O volume do ejaculado caiu 0,3 ml no grupo da finasterida e 0,2 ml no grupo placebo, uma diferença sem significado estatístico. Houve pequena redução do volume da próstata e do PSA, que se reverteu depois da suspensão."}</P>
      <P>{"Esse ensaio tem limitações que precisam ser ditas. Ele é antigo, o subgrupo do espermograma é pequeno, o acompanhamento foi de menos de um ano de uso e os participantes eram homens saudáveis. Ele não responde o que acontece com quem já chega ao tratamento com o sêmen alterado."}</P>

      <H2 id="quem-tem-mais-risco">{"Quem tem mais risco de ter o espermograma afetado?"}</H2>
      <P>{"Os relatos de piora do espermograma com finasterida 1 mg se concentram em homens que já tinham alguma condição ligada à infertilidade. É nesse grupo que o remédio parece somar um efeito negativo a um problema pré-existente."}</P>
      <UL>
        <LI><Strong>{"Oligospermia (contagem baixa de espermatozoides) já conhecida."}</Strong>{" Um relato de caso japonês de 2011 descreve um homem com oligospermia diagnosticada anos antes que chegou à clínica de infertilidade com azoospermia (ausência de espermatozoides no sêmen) depois de um ano de finasterida 1 mg."}</LI>
        <LI><Strong>{"Varicocele e obesidade."}</Strong>{" Uma série brasileira de 2004 relatou três homens jovens com sêmen de qualidade muito baixa durante o uso, dois deles com varicocele (dilatação das veias do testículo) e um com obesidade. A qualidade melhorou bastante depois da suspensão."}</LI>
        <LI><Strong>{"Casais que já tentam engravidar sem sucesso."}</Strong>{" A infertilidade masculina costuma ser silenciosa. Muitos homens só descobrem uma contagem baixa quando o casal procura investigação."}</LI>
      </UL>

      <H2 id="o-efeito-e-reversivel">{"O efeito da finasterida na fertilidade é reversível?"}</H2>
      <P>{"Nos estudos disponíveis, a maior parte dos homens com contagem baixa durante o uso de finasterida melhorou depois da suspensão. A melhora, porém, leva meses, porque a produção de espermatozoides tem um ciclo longo."}</P>
      <P>{"O dado mais robusto vem de uma clínica canadense de infertilidade masculina, publicado em 2013. Entre 4.400 homens avaliados de 2008 a 2012, 27 (0,6%) usavam finasterida, por uma média de 57,4 meses e dose média próxima de 1 mg por dia. Depois da suspensão, a contagem de espermatozoides aumentou em média 11,6 vezes. Entre os que tinham oligospermia grave (menos de 5 milhões por ml), 57% passaram a ter mais de 15 milhões por ml. Nenhum teve queda da contagem. Motilidade, morfologia e hormônios não mudaram."}</P>
      <P>{"É um resultado expressivo, mas vem de um grupo pequeno e selecionado: homens que já estavam em investigação de infertilidade. Não dá para aplicar esse número a quem usa finasterida e não tem problema reprodutivo. No relato de caso de 2011, o volume do sêmen subiu logo depois da suspensão e a concentração passou de 10 milhões por ml em 16 semanas, o que permitiu ao casal tentar um tratamento de reprodução menos invasivo."}</P>

      <H2 id="quando-investigar">{"Quando vale a pena investigar a fertilidade em quem usa finasterida?"}</H2>
      <P>{"A investigação faz sentido quando há plano concreto de ter filhos e algum sinal de alerta, não como exame de rotina para todo usuário. Na prática, o médico costuma considerar o espermograma nas situações abaixo:"}</P>
      <OL>
        <LI>{"O casal tenta engravidar há cerca de um ano sem sucesso (ou há menos tempo, se a parceira tem mais idade ou algum fator conhecido)."}</LI>
        <LI>{"O homem já teve espermograma alterado, varicocele, cirurgia testicular, caxumba com inflamação nos testículos ou tratamento oncológico."}</LI>
        <LI>{"Há redução perceptível do volume do ejaculado, dor testicular ou alteração sexual persistente."}</LI>
        <LI>{"O paciente pretende iniciar a finasterida e já tem planos de paternidade próximos."}</LI>
        <LI>{"Há uso associado de outras substâncias que afetam a fertilidade, como testosterona exógena ou anabolizantes."}</LI>
      </OL>
      <P>{"O espermograma é um exame simples, mas sua interpretação depende de mais de uma amostra, de abstinência adequada antes da coleta e de avaliação do casal. Quem deve interpretar e conduzir é o médico, de preferência em conjunto com um urologista ou especialista em reprodução quando o exame vier alterado."}</P>

      <H2 id="devo-parar">{"Quem quer ter filhos deve parar a finasterida?"}</H2>
      <P>{"Não existe regra única. Para um homem com espermograma normal e sem dificuldade para engravidar a parceira, os dados do ensaio controlado não indicam necessidade de suspender. Para quem tem oligospermia ou está em tratamento de infertilidade, o grupo canadense concluiu que a finasterida deveria ser suspensa nos homens subférteis com contagem baixa e usada com cautela em quem deseja filhos."}</P>
      <P>{"A decisão envolve pesar dois lados. Parar a finasterida significa que a calvície volta a progredir ao longo dos meses seguintes, e parte do ganho conquistado pode se perder. O que acontece com o cabelo depois da suspensão está no artigo sobre "}<Link href="/blog/parar-de-tomar-finasterida" className="underline">{"parar de tomar finasterida"}</Link>{". Manter o remédio num homem com fertilidade comprometida pode atrasar a gravidez do casal. O peso de cada lado muda de pessoa para pessoa."}</P>
      <P>{"Uma revisão brasileira de 2020, publicada nos Anais Brasileiros de Dermatologia, recomenda que o uso de inibidores da 5-alfa-redutase em pacientes com histórico de infertilidade seja avaliado de forma cuidadosa e individual. É exatamente essa a postura que adoto: não suspender nem iniciar por conta própria, e sim decidir em consulta, com o casal informado."}</P>

      <H3>{"Existem alternativas durante a fase de tentativa?"}</H3>
      <P>{"Sim. Durante um período de tentativa de gravidez, o médico pode discutir manter o tratamento da calvície com opções que não agem sobre a DHT, como o minoxidil, e retomar a finasterida depois, se fizer sentido. A dutasterida, que bloqueia a DHT de forma ainda mais ampla, também exige cautela nesse cenário, conforme explicado no artigo sobre "}<Link href="/blog/dutasterida-para-calvicie" className="underline">{"dutasterida para calvície"}</Link>{". Nenhuma dessas trocas deve ser feita sem orientação."}</P>

      <H2 id="mitos">{"Mitos comuns sobre finasterida e fertilidade masculina"}</H2>
      <UL>
        <LI><Strong>{"“Finasterida deixa todo homem estéril.”"}</Strong>{" Não é o que os estudos mostram. No ensaio controlado com homens saudáveis, o espermograma não mudou de forma significativa."}</LI>
        <LI><Strong>{"“Se meu espermograma piorou, o dano é permanente.”"}</Strong>{" Na maior parte dos casos descritos, a contagem melhorou depois da suspensão, embora isso leve meses e não seja garantido para todos."}</LI>
        <LI><Strong>{"“Notificações de efeito adverso provam que o remédio causa infertilidade.”"}</Strong>{" Bancos de farmacovigilância registram suspeitas relatadas, não calculam frequência nem estabelecem causa. Servem como alerta para pesquisa, não como prova."}</LI>
        <LI><Strong>{"“Testosterona baixa explica tudo.”"}</Strong>{" A finasterida reduz a DHT, mas a testosterona tende a ficar estável. No estudo canadense, os hormônios não mudaram após a suspensão."}</LI>
      </UL>

      <H2 id="perguntas-frequentes">{"Perguntas frequentes"}</H2>
      <H3>{"Finasterida diminui o volume do sêmen?"}</H3>
      <P>{"Pode diminuir em alguns homens, efeito mais descrito com doses altas. No ensaio com 1 mg, a redução do volume foi parecida com a do placebo. Se a mudança for perceptível e persistente, vale comunicar ao médico."}</P>
      <H3>{"Preciso fazer espermograma antes de começar a finasterida?"}</H3>
      <P>{"Não para todos. O exame é considerado quando há plano próximo de ter filhos, histórico de infertilidade ou fatores de risco, como varicocele."}</P>
      <H3>{"Quanto tempo depois de parar o sêmen volta ao normal?"}</H3>
      <P>{"Nos relatos disponíveis, a melhora aparece ao longo de meses. Em um caso descrito, a concentração passou de 10 milhões por ml em 16 semanas. O prazo varia e depende da causa de base da infertilidade."}</P>
      <H3>{"E a exposição da parceira grávida ao remédio?"}</H3>
      <P>{"É outro tema. A bula orienta que mulheres grávidas ou que possam engravidar não manipulem comprimidos quebrados ou triturados. Dúvidas sobre gestação com o parceiro em uso devem ser levadas ao médico que prescreveu e ao obstetra."}</P>

      <H2 id="conclusao">{"O que levar para a consulta"}</H2>
      <P>{"Finasterida e fertilidade masculina se cruzam principalmente em um grupo: homens que já têm o sêmen alterado. Para a maioria dos usuários com espermograma normal, os dados controlados disponíveis não mostram prejuízo, mas a evidência tem limites e nenhum estudo mediu taxa de gravidez. Se você usa ou pretende usar finasterida e quer ter filhos, leve para a avaliação o tempo de uso, a dose, qualquer espermograma antigo, o tempo de tentativa do casal e eventuais diagnósticos urológicos. Com isso, dá para planejar o tratamento da calvície sem atrapalhar o projeto de família."}</P>
      <Callout>{"Este conteúdo é educativo e não substitui consulta, diagnóstico ou prescrição individual. Não inicie, suspenda ou altere finasterida ou qualquer outro medicamento por conta própria. Questões de fertilidade devem ser avaliadas por médico, de preferência com participação de urologista ou especialista em reprodução humana. Os resultados e os riscos variam de pessoa para pessoa."}</Callout>
      <H2 id="referencias">{"Referências"}</H2>
      <UL>
        <LI><a href="https://pubmed.ncbi.nlm.nih.gov/10492183/" className="underline" target="_blank" rel="noopener noreferrer">{"Overstreet JW et al. Chronic treatment with finasteride daily does not affect spermatogenesis or semen production in young men. J Urol, 1999."}</a></LI>
        <LI><a href="https://pubmed.ncbi.nlm.nih.gov/24012200/" className="underline" target="_blank" rel="noopener noreferrer">{"Samplaski MK et al. Finasteride use in the male infertility population: effects on semen and hormone parameters. Fertil Steril, 2013."}</a>{" "}<a href="https://doi.org/10.1016/j.fertnstert.2013.07.2000" className="underline" target="_blank" rel="noopener noreferrer">{"DOI"}</a></LI>
        <LI><a href="https://pubmed.ncbi.nlm.nih.gov/21193189/" className="underline" target="_blank" rel="noopener noreferrer">{"Chiba K et al. Finasteride-associated male infertility. Fertil Steril, 2011."}</a>{" "}<a href="https://doi.org/10.1016/j.fertnstert.2010.12.001" className="underline" target="_blank" rel="noopener noreferrer">{"DOI"}</a></LI>
        <LI><a href="https://pubmed.ncbi.nlm.nih.gov/15361986/" className="underline" target="_blank" rel="noopener noreferrer">{"Glina S et al. Finasteride-associated male infertility. Rev Hosp Clin Fac Med Sao Paulo, 2004."}</a>{" "}<a href="https://doi.org/10.1590/s0041-87812004000400009" className="underline" target="_blank" rel="noopener noreferrer">{"DOI"}</a></LI>
        <LI><a href="https://pubmed.ncbi.nlm.nih.gov/29256127/" className="underline" target="_blank" rel="noopener noreferrer">{"Drobnis EZ, Nangia AK. 5α-Reductase Inhibitors (5ARIs) and Male Reproduction. Adv Exp Med Biol, 2017."}</a>{" "}<a href="https://doi.org/10.1007/978-3-319-69535-8_7" className="underline" target="_blank" rel="noopener noreferrer">{"DOI"}</a></LI>
        <LI><a href="https://pubmed.ncbi.nlm.nih.gov/32317131/" className="underline" target="_blank" rel="noopener noreferrer">{"Pereira AFJR, Coelho TOA. Post-finasteride syndrome. An Bras Dermatol, 2020."}</a>{" "}<a href="https://doi.org/10.1016/j.abd.2020.02.001" className="underline" target="_blank" rel="noopener noreferrer">{"DOI"}</a></LI>
      </UL>
      <P>{"Se você quer tratar a calvície sem perder de vista seus planos de paternidade, o próximo passo é uma avaliação com o Dr. Vitor Frauches. "}<a href={WHATSAPP_URL} className="underline" target="_blank" rel="noopener noreferrer"><Strong>{"Agende pelo WhatsApp"}</Strong></a>{"."}</P>
      <P>{"Este artigo faz parte do nosso "}<Link href="/blog/guia-tratamentos-capilares" className="underline">{"guia completo de tratamentos capilares"}</Link>{"."}</P>
    </>
  );
}
