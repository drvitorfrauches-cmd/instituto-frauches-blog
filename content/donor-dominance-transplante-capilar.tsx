import type { PostMeta } from "@/lib/blog/types";
import Link from "next/link";
import { P, H2, H3, UL, OL, LI, Strong, Callout, Cta } from "@/components/article-ui";
import { AUTHOR, WHATSAPP_URL, INSTAGRAM_URL } from "@/lib/blog/site";

export const meta: PostMeta = {
  slug: "donor-dominance-transplante-capilar",
  title: "Donor dominance no transplante capilar: por que o fio não cai?",
  description: "Donor dominance no transplante capilar: por que o fio tirado da nuca mantém a resistência à calvície quando muda de lugar, e os limites desse princípio.",
  publishedAt: "2026-12-02",
  updatedAt: "2026-12-02",
  readingTime: 11,
  category: "Técnica FUE",
  author: AUTHOR,
  coverImage: {
    src: "/blog/donor-dominance-transplante-capilar/cover.jpg",
    alt: "Cabeça de manequim em perfil ao lado de uma placa de vidro com enxertos de fios e uma pinça cirúrgica, sobre mesa clínica, ilustrando o donor dominance no transplante capilar",
  },
};

export default function Article() {
  return (
    <>
      <P>{"Donor dominance é o princípio que explica por que o transplante capilar funciona: o fio retirado da nuca leva junto a resistência à calvície que tinha no lugar de origem, mesmo depois de implantado numa região que ficou careca. Sem esse fenômeno, o cabelo transplantado cairia de novo em poucos anos, pelo mesmo motivo que fez cair o cabelo original."}</P>
      <P>{"Pouca gente fora da área conhece o termo, e quase nenhum texto em português explica o que ele garante e o que ele não garante. É uma pena, porque entender o donor dominance ajuda a responder dúvidas que aparecem em toda consulta: o fio transplantado é definitivo? Por que tirar só da nuca? Por que ainda preciso de tratamento clínico depois da cirurgia?"}</P>

      <H2 id="resposta-direta">{"Resposta direta"}</H2>
      <P>{"Donor dominance (dominância da área doadora) significa que o folículo transplantado mantém as características biológicas da região de onde saiu, e não as da região onde foi implantado. Como os folículos da parte de trás e das laterais da cabeça costumam ser pouco sensíveis ao processo hormonal da calvície, eles continuam crescendo na frente ou no topo da cabeça. O princípio foi descrito em 1959 pelo dermatologista Norman Orentreich e continua sendo a base do transplante capilar moderno, mas estudos posteriores mostraram que a área receptora também tem alguma influência sobre o fio."}</P>

      <Cta href={WHATSAPP_URL}>{"Quer saber se a sua nuca tem folículos resistentes o bastante para um transplante duradouro? Na avaliação, a área doadora é examinada com tricoscopia antes de qualquer plano."}</Cta>

      <H2 id="o-que-e-donor-dominance">{"O que é donor dominance no transplante capilar?"}</H2>
      <P>{"Donor dominance é a observação de que o comportamento de um folículo piloso depende principalmente da sua própria programação, e não do lugar onde ele está. O folículo é a pequena estrutura dentro da pele que produz o fio. Quando ele muda de endereço, leva consigo a sensibilidade (ou a resistência) aos hormônios que tinha antes."}</P>
      <P>{"Na alopecia androgenética, a calvície de padrão genético, os folículos da região frontal e do topo da cabeça são sensíveis à DHT (di-hidrotestosterona, um derivado da testosterona). Com o tempo, eles encolhem, produzem fios cada vez mais finos e param de produzir. Já os folículos da nuca e das laterais tendem a resistir a esse processo a vida inteira, e é por isso que mesmo um homem com calvície avançada costuma manter aquela \"coroa\" de cabelo em formato de ferradura."}</P>
      <P>{"O transplante capilar aproveita essa diferença. Uma revisão de 2025 publicada na Dermatologic Surgery, que analisou a literatura dos cinco anos anteriores, descreve o procedimento exatamente assim: uma cirurgia baseada no princípio de donor dominance, em que o cabelo transplantado mantém suas características genéticas no novo local. É uma revisão narrativa, então resume o consenso da área, sem medir um desfecho novo."}</P>

      <H2 id="de-onde-veio-a-ideia">{"De onde veio a ideia de donor dominance?"}</H2>
      <P>{"O conceito veio da observação clínica. Em 1959, o dermatologista Norman Orentreich publicou o trabalho sobre autoenxertos (enxertos retirados do próprio paciente) em alopecias, em que enxertos com cabelo tirados da nuca e colocados em áreas calvas seguiam produzindo fio. A conclusão que deu nome ao fenômeno foi que quem manda é o folículo doador, e não a pele que o recebe."}</P>
      <P>{"Artigos de revisão sobre a técnica, em espanhol, português e inglês, apontam esse trabalho como o ponto de partida da cirurgia de restauração capilar. As técnicas mudaram muito desde então (dos enxertos grandes, que davam aspecto de \"boneca\", às unidades foliculares individuais da técnica FUE), mas a premissa biológica é a mesma."}</P>

      <H2 id="por-que-o-fio-transplantado-nao-cai">{"Por que o cabelo transplantado não cai com a calvície?"}</H2>
      <P>{"O cabelo transplantado não cai com a calvície porque veio de folículos que já eram resistentes a ela. A DHT continua circulando no corpo depois da cirurgia, mas os folículos da nuca respondem pouco a esse hormônio, estejam onde estiverem. O fio implantado na linha frontal se comporta, em grande parte, como se ainda estivesse na nuca."}</P>
      <P>{"Isso explica uma fase que assusta muitos pacientes: entre o primeiro e o segundo mês, boa parte dos fios transplantados cai. Não é o donor dominance falhando. É o folículo entrando em repouso depois do trauma da cirurgia, e ele volta a produzir fio nos meses seguintes. Detalho essa sequência no artigo sobre "}<Link href="/blog/resultado-transplante-capilar-linha-do-tempo" className="underline">{"a linha do tempo do resultado do transplante capilar"}</Link>{"."}</P>
      <P>{"O mesmo princípio vale fora do couro cabeludo. Uma revisão de 2004 sobre transplante para sobrancelhas, cílios, barba, tórax e região pubiana explica que, nesses casos, os fios seguem crescendo depois de transplantados justamente por causa do donor dominance. É por isso que o fio transplantado para a sobrancelha cresce como cabelo e precisa ser aparado."}</P>

      <H2 id="limites-do-donor-dominance">{"O donor dominance é absoluto?"}</H2>
      <P>{"Não é absoluto. A resistência à calvície vem da área doadora, mas a área receptora pode influenciar outras características do fio, como a velocidade de crescimento, a cor e a sobrevivência a longo prazo. Os estudos sobre isso são pequenos, mas apontam na mesma direção."}</P>

      <H3>{"O que mostraram os estudos sobre influência da área receptora?"}</H3>
      <UL>
        <LI><Strong>{"Fios transplantados para a perna (2002)"}</Strong>{": um grupo coreano transplantou fios da nuca de um dos próprios autores para a perna. Os fios que sobreviveram cresciam mais devagar (8,2 mm por mês, contra 16,0 mm por mês na nuca), mas mantiveram a mesma espessura, e a sobrevivência três anos depois foi de 60,2%. No mesmo trabalho, em 12 pacientes com calvície, os fios levados da nuca para a frente da cabeça não mostraram diferença significativa de velocidade de crescimento nem de espessura em relação aos fios da nuca. A amostra é minúscula, e a parte da perna envolveu uma única pessoa."}</LI>
        <LI><Strong>{"Fios transplantados para a sobrancelha (1999)"}</Strong>{": em 19 pacientes que receberam transplante de fios isolados para reconstruir a sobrancelha, a maioria apresentou fios transplantados crescendo mais devagar e ficando grisalhos em ritmo menor do que os fios da área doadora. O grupo era específico (pacientes com hanseníase que tinham perdido a sobrancelha), o que limita a generalização."}</LI>
      </UL>
      <P>{"A leitura prática desses dados é tranquilizadora para quem pensa em transplante no couro cabeludo. A influência da área receptora apareceu com mais força quando o fio foi para uma região muito diferente (perna, sobrancelha). Do couro cabeludo de trás para o da frente, as características medidas se mantiveram parecidas."}</P>

      <H2 id="o-transplante-e-definitivo">{"Então o cabelo transplantado dura para sempre?"}</H2>
      <P>{"Na maioria dos casos o cabelo transplantado dura muitos anos, mas não existe garantia de que cada fio permaneça para sempre. O donor dominance protege o folículo da calvície androgenética, não do envelhecimento natural, de outras doenças do couro cabeludo ou de uma escolha errada da área doadora."}</P>
      <P>{"Um estudo indiano de 2020 acompanhou 112 pacientes operados pela técnica FUT (retirada de uma faixa de pele da nuca) e comparou fotos padronizadas de um e de quatro anos depois da cirurgia. Um avaliador que não sabia de quem eram as fotos classificou a densidade dos fios transplantados: 8,92% não tiveram mudança, 27,67% tiveram redução leve, 55,35% tiveram redução moderada e 8,03% tiveram grande redução. Os próprios autores concluem que os enxertos podem não durar permanentemente em todos os pacientes e que a área receptora talvez influencie a sobrevivência a longo prazo. É um estudo retrospectivo, de um único centro, com pacientes de calvície avançada e avaliação por foto, e não separa o que é perda do fio transplantado do que é perda do cabelo nativo ao redor."}</P>
      <P>{"Por isso falo em resultado duradouro, e não em resultado eterno. Expliquei essa diferença com mais calma no artigo "}<Link href="/blog/transplante-capilar-e-definitivo" className="underline">{"transplante capilar é definitivo?"}</Link>{"."}</P>

      <H2 id="zona-segura">{"Por que a zona segura da área doadora importa tanto?"}</H2>
      <P>{"A zona segura importa porque o donor dominance só vale para folículos que de fato são resistentes à calvície. Se o enxerto for retirado de uma faixa da nuca que ainda vai rarear com os anos, ele leva essa sensibilidade junto, e o fio transplantado pode afinar e cair no futuro."}</P>
      <P>{"Zona segura (ou zona permanente) é a parte da área doadora onde não se espera progressão da calvície. O problema é que ela não tem o mesmo tamanho em todo mundo, e em pacientes jovens, com calvície inicial, ainda não dá para ver até onde a calvície vai chegar. Um estudo indiano de 2024 tentou criar uma régua para isso: mediu 100 pacientes com calvície a partir do grau IV da escala de Norwood e propôs que a zona permanente corresponde a cerca de 0,43 a 0,53 da distância entre o vértice (topo) e a protuberância occipital (o osso saliente da nuca). Ao aplicar a proporção em outros 100 pacientes com graus II a IVa, os autores relatam que mais de 90% não tiveram redução significativa da densidade dos fios transplantados. É um único centro, sem grupo de comparação, e a proporção ainda precisa ser confirmada em outras populações."}</P>
      <P>{"Na prática, o planejamento da extração considera:"}</P>
      <OL>
        <LI><Strong>{"Mapeamento com tricoscopia"}</Strong>{": exame com lente de aumento que mostra miniaturização (fios afinando) dentro da própria área doadora, um sinal de que aquela faixa pode não ser tão resistente."}</LI>
        <LI><Strong>{"Limites da extração"}</Strong>{": retirar os enxertos do centro da zona segura, evitando as bordas superiores e inferiores, onde a calvície ou o afinamento podem avançar."}</LI>
        <LI><Strong>{"Histórico familiar e idade"}</Strong>{": um paciente de 25 anos com pai e avô muito calvos exige uma margem maior do que um de 50 anos com calvície estável."}</LI>
        <LI><Strong>{"Distribuição das extrações"}</Strong>{": espalhar as retiradas para a nuca não ficar com falhas visíveis e para não esgotar uma região só."}</LI>
        <LI><Strong>{"Reserva para o futuro"}</Strong>{": deixar folículos disponíveis para uma eventual segunda cirurgia, caso a calvície progrida."}</LI>
      </OL>
      <P>{"Quando a nuca já mostra fios afinando, o cenário muda. O artigo sobre "}<Link href="/blog/miniaturizacao-area-doadora-transplante-capilar" className="underline">{"miniaturização na área doadora"}</Link>{" explica como esse achado altera a indicação e o planejamento."}</P>

      <H2 id="tratamento-clinico-depois">{"Se o fio transplantado é resistente, por que manter o tratamento clínico?"}</H2>
      <P>{"Porque o donor dominance protege só os fios transplantados. Os fios nativos que ainda existem na frente e no topo continuam sensíveis à DHT e podem cair nos anos seguintes. Sem tratamento clínico, o paciente corre o risco de ficar com uma linha frontal transplantada bem preservada e uma área mais rala logo atrás dela, um contraste que denuncia a cirurgia."}</P>
      <P>{"A revisão de 2025 da Dermatologic Surgery aponta o tratamento clínico associado como um dos fatores que melhoraram o resultado estético do transplante nos últimos anos. Qual medicamento usar, se for o caso, é decisão do médico que acompanha o paciente, depois de avaliar riscos e benefícios. Explico as opções no artigo sobre "}<Link href="/blog/finasterida-dutasterida-apos-transplante" className="underline">{"finasterida e dutasterida após o transplante"}</Link>{". Nunca comece, pare ou troque medicação por conta própria."}</P>

      <H2 id="como-aplico-no-planejamento">{"Como o donor dominance entra no planejamento da cirurgia?"}</H2>
      <P>{"No Instituto Frauches, o donor dominance é o ponto de partida do Protocolo Frauches Precision FUE®: antes de pensar na linha frontal, avaliamos de onde os enxertos podem sair com segurança. Toda a extração dos folículos é feita pelos médicos, com dispositivos como o Mamba® System e o UGraft Zeus® System, e a triagem sob microscópio separa as unidades foliculares antes da implantação."}</P>
      <P>{"Na minha experiência, o erro que mais compromete resultados a longo prazo não está na frente da cabeça, está atrás: extrair de onde não deveria, ou extrair demais. Um fio bem implantado, vindo de uma faixa que ainda vai rarear, perde justamente a vantagem que o donor dominance oferece. A conta da "}<Link href="/blog/area-doadora-transplante-capilar" className="underline">{"área doadora no transplante capilar"}</Link>{" é sempre a primeira a ser feita."}</P>

      <H2 id="perguntas-frequentes">{"Perguntas frequentes"}</H2>

      <H3>{"Donor dominance funciona em mulheres?"}</H3>
      <P>{"O princípio é o mesmo, mas na calvície feminina o afinamento costuma ser difuso e às vezes atinge também a área doadora. Por isso, nem toda mulher com queda tem uma zona doadora estável o bastante para o transplante. A avaliação com tricoscopia define isso caso a caso."}</P>

      <H3>{"Fio de barba ou do corpo também tem donor dominance?"}</H3>
      <P>{"Tem, e por isso pode ser usado em casos selecionados. O fio mantém as características de origem: o pelo da barba continua mais grosso e o do corpo continua com ciclo mais curto, o que muda o aspecto e o comprimento que ele atinge no couro cabeludo."}</P>

      <H3>{"O cabelo transplantado pode ficar grisalho?"}</H3>
      <P>{"Pode. O donor dominance diz respeito à resistência à calvície, e o fio transplantado envelhece. Em geral ele acompanha o ritmo de embranquecimento da área doadora, embora o pequeno estudo de 1999 com sobrancelhas tenha encontrado fios transplantados embranquecendo mais devagar que os da origem."}</P>

      <H3>{"Fios transplantados de uma área doadora fraca duram menos?"}</H3>
      <P>{"Podem durar menos se vierem de folículos já miniaturizados ou de uma faixa fora da zona segura. Isso não impede o transplante em todos os casos, mas exige outro tipo de planejamento e uma expectativa ajustada."}</P>

      <H2 id="conclusao">{"Conclusão"}</H2>
      <P>{"O donor dominance é a razão pela qual o transplante capilar dá resultado duradouro: o folículo resistente da nuca continua resistente na frente da cabeça. Os estudos mostram que esse princípio tem limites (a área receptora influencia algumas características do fio, e a densidade pode diminuir com os anos em parte dos pacientes), e esses limites tornam a escolha da área doadora e o tratamento dos fios nativos tão importantes quanto o desenho da linha frontal. Se você quer entender quanto da sua nuca está de fato na zona segura, esse é o primeiro passo de qualquer planejamento sério."}</P>

      <Callout>{"Este conteúdo é educativo e não substitui consulta médica. A indicação de transplante capilar, a escolha da área doadora e o uso de medicamentos dependem de avaliação médica individual e presencial. Os estudos citados descrevem grupos de pacientes e não garantem resultado individual: o resultado varia de paciente para paciente."}</Callout>

      <H2 id="referencias">{"Referências"}</H2>
      <UL>
        <LI><a href="https://pubmed.ncbi.nlm.nih.gov/40354670/" className="underline" target="_blank" rel="noopener noreferrer">{"Queen D, Avram MR. Hair Transplantation: State of the Art. Dermatol Surg, 2025."}</a>{" "}<a href="https://doi.org/10.1097/DSS.0000000000004675" className="underline" target="_blank" rel="noopener noreferrer">{"DOI"}</a></LI>
        <LI><a href="https://pubmed.ncbi.nlm.nih.gov/12269871/" className="underline" target="_blank" rel="noopener noreferrer">{"Hwang S et al. Does the recipient site influence the hair growth characteristics in hair transplantation? Dermatol Surg, 2002."}</a>{" "}<a href="https://doi.org/10.1046/j.1524-4725.2002.02041.x" className="underline" target="_blank" rel="noopener noreferrer">{"DOI"}</a></LI>
        <LI><a href="https://pubmed.ncbi.nlm.nih.gov/10491042/" className="underline" target="_blank" rel="noopener noreferrer">{"Lee SH et al. The changes in hair growth pattern after autologous hair transplantation. Dermatol Surg, 1999."}</a>{" "}<a href="https://doi.org/10.1046/j.1524-4725.1999.99003.x" className="underline" target="_blank" rel="noopener noreferrer">{"DOI"}</a></LI>
        <LI><a href="https://pubmed.ncbi.nlm.nih.gov/33911409/" className="underline" target="_blank" rel="noopener noreferrer">{"Kumaresan M, Subburathinam DM. Longevity of Hair Follicles after Follicular Unit Transplant Surgery. J Cutan Aesthet Surg, 2020."}</a>{" "}<a href="https://doi.org/10.4103/JCAS.JCAS_44_20" className="underline" target="_blank" rel="noopener noreferrer">{"DOI"}</a></LI>
        <LI><a href="https://pubmed.ncbi.nlm.nih.gov/39734366/" className="underline" target="_blank" rel="noopener noreferrer">{"Punia S et al. Patient-Based Ratio Method for Permanent Zone Donor Area Calculation in Hair Transplant. Indian J Plast Surg, 2024."}</a>{" "}<a href="https://doi.org/10.1055/s-0044-1787655" className="underline" target="_blank" rel="noopener noreferrer">{"DOI"}</a></LI>
        <LI><a href="https://pubmed.ncbi.nlm.nih.gov/15135136/" className="underline" target="_blank" rel="noopener noreferrer">{"Gandelman M, Epstein JS. Hair transplantation to the eyebrow, eyelashes, and other parts of the body. Facial Plast Surg Clin North Am, 2004."}</a>{" "}<a href="https://doi.org/10.1016/j.fsc.2003.12.002" className="underline" target="_blank" rel="noopener noreferrer">{"DOI"}</a></LI>
      </UL>

      <P>{"Quer saber como está a sua área doadora e o que ela permite planejar? Agende uma avaliação com o Dr. Vitor Frauches "}<a href={WHATSAPP_URL} className="underline" target="_blank" rel="noopener noreferrer"><Strong>{"pelo WhatsApp"}</Strong></a>{". Para acompanhar outros conteúdos sobre técnica e planejamento, siga também o "}<a href={INSTAGRAM_URL} className="underline" target="_blank" rel="noopener noreferrer">{"Instagram"}</a>{"."}</P>
      <P>{"Este artigo faz parte do nosso "}<Link href="/blog/guia-transplante-capilar" className="underline">{"guia completo do transplante capilar"}</Link>{"."}</P>
    </>
  );
}
