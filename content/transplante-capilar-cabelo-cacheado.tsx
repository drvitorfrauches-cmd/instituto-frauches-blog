import type { PostMeta } from "@/lib/blog/types";
import Link from "next/link";
import { P, H2, H3, UL, OL, LI, Strong, Callout, Cta } from "@/components/article-ui";
import { AUTHOR, WHATSAPP_URL, INSTAGRAM_URL } from "@/lib/blog/site";

export const meta: PostMeta = {
  slug: "transplante-capilar-cabelo-cacheado",
  title: "Transplante capilar em cabelo cacheado: como funciona a FUE?",
  description: "Transplante capilar em cabelo cacheado: por que o folículo curvo muda a extração FUE, o que os estudos mostram sobre perda de enxertos e por que o cacho ajuda na cobertura.",
  publishedAt: "2026-12-14",
  updatedAt: "2026-12-15",
  readingTime: 11,
  category: "Transplante capilar",
  author: AUTHOR,
  coverImage: {
    src: "/blog/transplante-capilar-cabelo-cacheado/cover.jpg",
    alt: "Mecha de cabelo cacheado ao lado de lupa, instrumento cirúrgico e placas de vidro sobre bandeja clínica, representando o planejamento do transplante capilar em cabelo cacheado",
  },
};

export default function Article() {
  return (
    <>
      <P>{"Quem tem cabelo cacheado e começa a perder fios na frente ou no topo costuma ouvir duas coisas opostas. Uns dizem que o transplante capilar em cabelo cacheado é mais difícil e que \"não pega\". Outros dizem que o cacho é uma vantagem, porque cobre mais. As duas frases têm um fundo de verdade, e entender por que ajuda muito a decidir com calma."}</P>
      <P>{"O ponto central está embaixo da pele. No cabelo liso, a raiz do fio desce quase reta. No cabelo cacheado, o próprio folículo (a estrutura que produz o fio) costuma ser curvo. Isso muda a forma de extrair os enxertos na técnica FUE, mas não muda o que se espera do fio depois que ele se fixa na área receptora."}</P>

      <H2 id="resposta-direta">{"Resposta direta: quem tem cabelo cacheado pode fazer transplante capilar?"}</H2>
      <P>{"Pode, desde que seja um bom candidato pelos critérios de sempre: diagnóstico confirmado, calvície estável ou controlada e área doadora com reserva suficiente. O cacho em si não contraindica a cirurgia. O que ele exige é uma extração mais cuidadosa, porque o folículo curvo pode ser cortado pelo punch (o pequeno instrumento circular usado na FUE) se a técnica e o equipamento não forem adequados. Em compensação, o fio cacheado se levanta da pele e cria mais sensação de volume com o mesmo número de enxertos. O resultado varia de paciente para paciente, conforme avaliação médica."}</P>

      <Cta href={WHATSAPP_URL}>{"Tem cabelo cacheado e quer saber como seus folículos se comportam na extração? A avaliação com tricoscopia mostra o tipo de fio, a pele e a reserva da sua área doadora."}</Cta>

      <H2 id="o-que-muda-no-folículo-cacheado">{"O que muda no folículo do cabelo cacheado?"}</H2>
      <P>{"O folículo do cabelo cacheado tem a mesma estrutura básica do liso, mas um formato tridimensional diferente. Uma revisão de 2017 sobre a biologia do cabelo cacheado lembra que todos os fios humanos têm a mesma composição de base, e que o que varia muito entre pessoas e populações é a forma do fio inteiro: do totalmente reto até as molas bem fechadas do cabelo crespo. Os autores descrevem um estudo genético feito na África do Sul que associou o grau de cacho a variantes em genes ligados à bainha interna da raiz, como a tricohialina e a queratina 74. A revisão também admite que ainda não se sabe explicar por completo como o folículo produz um fio espiralado."}</P>
      <P>{"Na prática cirúrgica, o que interessa é o seguinte: a curva do fio começa dentro da pele. Quanto mais fechado o cacho, mais o trajeto da raiz se desvia da direção que o cirurgião vê na superfície. É esse desvio que torna a extração mais delicada."}</P>

      <H2 id="por-que-a-extracao-fue-e-mais-delicada">{"Por que a extração FUE é mais delicada no cabelo cacheado?"}</H2>
      <P>{"Na FUE (Follicular Unit Extraction, a extração folicular individual), cada unidade folicular é separada da pele com um punch de menos de 1 mm. O cirurgião alinha o punch com a saída do fio na pele e avança até soltar a unidade. Se a raiz faz uma curva no meio do caminho, o punch pode atravessar o folículo em vez de contorná-lo. Esse corte é chamado de transecção, e um folículo transeccionado tem menos chance de produzir um fio saudável depois de implantado."}</P>
      <P>{"Uma revisão de 2014 sobre restauração capilar em cabelo cacheado de origem africana resume bem o desafio: a estrutura do fio é diferente, os hábitos de penteado influenciam o diagnóstico e o planejamento, e tanto o instrumental quanto as possíveis complicações merecem atenção específica. É uma revisão narrativa, baseada na experiência das autoras, mas foi uma das primeiras a tratar o tema de forma organizada."}</P>
      <P>{"Para entender o que acontece com o instrumento, vale a leitura do artigo sobre o "}<Link href="/blog/punch-transplante-capilar" className="underline">{"punch no transplante capilar"}</Link>{", que explica tamanho, formato e por que punch maior nem sempre é melhor."}</P>

      <H2 id="o-que-os-estudos-mostram">{"O que os estudos mostram sobre FUE em cabelo cacheado?"}</H2>
      <P>{"A evidência sobre FUE em cabelo cacheado ainda é pequena e vem, em boa parte, de um mesmo grupo de pesquisadores, que também desenvolveu os instrumentos estudados. Mesmo com essa limitação, três trabalhos ajudam a entender o cenário:"}</P>
      <OL>
        <LI><Strong>{"Série de casos de 2016, com 18 pacientes de cabelo afro bem crespo."}</Strong>{" Os punches rotatórios convencionais, afiados ou rombos, falharam por completo ou tiveram transecção excessiva em 8 pacientes. Um punch curvo e não rotatório, desenhado para acompanhar a curva do fio, teve taxa de transecção abaixo de 5%. O próprio autor aponta as limitações: série pequena, retrospectiva, e uma técnica que exige treinamento."}</LI>
        <LI><Strong>{"Escala de dificuldade publicada em 2022."}</Strong>{" Treze cirurgiões experientes em FUE, de vários países, pontuaram o que mais dificulta a extração. Doze deles (92%) deram a nota mais alta de dificuldade à pele grossa e firme, e a mesma proporção apontou o cabelo crespo e espiralado como o tipo de fio mais difícil. Todos concordaram que o cabelo liso ou ondulado é o menos desafiador. A conclusão importante é que a dificuldade depende da combinação entre fio e pele, e não só do cacho. É uma escala de opinião de especialistas, que ainda precisa ser validada."}</LI>
        <LI><Strong>{"Estudo retrospectivo de 2023, com 152 pacientes em cinco clínicas."}</Strong>{" Usando um aparelho que responde à resistência da pele, a taxa de transecção ficou entre 2,2% e 4,3%. A classe de dificuldade da área doadora, a espessura e a firmeza da pele influenciaram mais a perda de enxertos do que o grau de cacho. A limitação aqui é grande para o nosso tema: só 6 dos 152 pacientes tinham cabelo cacheado ou crespo, e os autores têm ligação com o desenvolvimento do aparelho."}</LI>
      </OL>
      <P>{"Lidos em conjunto, esses estudos sugerem que o cabelo cacheado deixou de ser motivo automático para recusar a FUE, desde que a equipe avalie a área doadora antes e use técnica e equipamento adequados. Eles não permitem dizer qual instrumento é \"o melhor\", nem prometer uma taxa de aproveitamento para um paciente específico."}</P>

      <H2 id="o-cacho-ajuda-na-cobertura">{"O cabelo cacheado cobre mais depois do transplante?"}</H2>
      <P>{"Em geral, sim. O fio cacheado não cai rente ao couro cabeludo como o liso. Ele se levanta, faz volume e preenche o espaço entre um enxerto e outro. Por isso, com o mesmo número de unidades foliculares, a sensação visual de densidade tende a ser maior. Não há estudo em humanos que meça esse ganho com números confiáveis, então trato isso como observação clínica, e não como dado."}</P>
      <P>{"Essa vantagem ajuda no planejamento, principalmente quando a área doadora é limitada. Ela não elimina a necessidade de calcular quantos enxertos a área doadora aguenta fornecer com segurança, e esse cálculo continua sendo feito unidade por unidade."}</P>

      <H2 id="como-e-o-planejamento">{"Como é o planejamento do transplante capilar em cabelo cacheado?"}</H2>
      <P>{"O planejamento do transplante capilar em cabelo cacheado segue as mesmas etapas de qualquer FUE, com alguns pontos que pesam mais. No Instituto Frauches, cada cirurgia segue o Protocolo Frauches Precision FUE®, e nesses casos eu dou atenção especial a estes itens:"}</P>
      <OL>
        <LI><Strong>{"Tricoscopia da área doadora."}</Strong>{" O exame com aumento mostra o calibre dos fios, quantos fios há por unidade e sinais de miniaturização que contraindicam usar certas regiões."}</LI>
        <LI><Strong>{"Teste de extração."}</Strong>{" No início da cirurgia, algumas unidades são retiradas e examinadas ao microscópio. Isso mostra como o folículo se curva naquela pele e permite ajustar profundidade, tamanho e movimento do punch antes de seguir."}</LI>
        <LI><Strong>{"Escolha do equipamento."}</Strong>{" Usamos o UGraft Zeus®, que permite extração sem raspar inclusive em cabelos longos e afro, e o Mamba® System, com rotação oscilatória. A escolha depende do comportamento da pele e do fio no teste."}</LI>
        <LI><Strong>{"Desenho da linha frontal."}</Strong>{" O cacho muda a forma como a hairline aparece. Fios de uma só unidade na primeira fileira e um contorno irregular continuam sendo a base de uma "}<Link href="/blog/hairline-natural-transplante-capilar" className="underline">{"hairline natural"}</Link>{"."}</LI>
        <LI><Strong>{"Implantação respeitando a curva."}</Strong>{" A pré-incisão e a implantação precisam acompanhar a direção de saída e a curvatura do fio, para que ele cresça no mesmo sentido dos vizinhos."}</LI>
      </OL>

      <H3>{"Quem faz cada etapa?"}</H3>
      <P>{"Toda a extração dos folículos e todas as pré-incisões (os pequenos canais na área receptora) são feitas exclusivamente pelos médicos. A implantação, que é colocar cada folículo no canal já preparado com o implanter, fica com a equipe cirúrgica treinada. No cabelo cacheado, essa divisão importa ainda mais, porque a extração é justamente a etapa em que a curva do folículo cobra precisão."}</P>

      <H2 id="precisa-raspar">{"Precisa raspar a cabeça para transplantar cabelo cacheado?"}</H2>
      <P>{"Nem sempre. A FUE sem raspar (non-shave) é possível em muitos casos de cabelo cacheado, mas a decisão é individual. Ela depende do número de enxertos planejado, da extensão da área doadora que será usada e de como os fios se comportaram no teste de extração. Em cirurgias maiores, raspar a área doadora pode dar mais controle e mais velocidade. Na consulta, essa escolha é discutida com o paciente, pesando a rotina dele e o objetivo da cirurgia."}</P>

      <H2 id="cuidados-especificos">{"Existem cuidados específicos antes e depois da cirurgia?"}</H2>
      <P>{"Existem alguns, e eles valem sobretudo para quem tem cachos bem fechados ou cabelo crespo:"}</P>
      <UL>
        <LI><Strong>{"Investigar outras causas de queda."}</Strong>{" Tração por penteados presos, tranças apertadas ou alisamentos repetidos podem causar queda que não é calvície genética. A revisão de 2014 citada acima lembra que a alopecia por tração e a alopecia cicatricial central centrífuga precisam ser reconhecidas antes de indicar cirurgia, porque mudam o plano."}</LI>
        <LI><Strong>{"Avaliar tendência a queloide."}</Strong>{" Pessoas com histórico de cicatrizes elevadas precisam relatar isso na consulta. Na FUE os pontos de extração são muito pequenos, mas o risco individual precisa entrar na conversa."}</LI>
        <LI><Strong>{"Penteado no pós-operatório."}</Strong>{" Nas primeiras semanas, nada de prender, trançar ou puxar os fios da área operada. O retorno a penteados, química e tranças é liberado na revisão, conforme a cicatrização."}</LI>
        <LI><Strong>{"Paciência com o tempo do cacho."}</Strong>{" O fio transplantado cai entre 1 e 2 meses, o que é esperado. Quando volta a crescer, pode levar alguns meses até assumir de novo o padrão de cacho do restante do cabelo."}</LI>
      </UL>
      <P>{"O cronograma completo de cuidados está no artigo sobre "}<Link href="/blog/recuperacao-transplante-capilar" className="underline">{"recuperação do transplante capilar"}</Link>{"."}</P>

      <H2 id="o-fio-transplantado-continua-cacheado">{"O fio transplantado continua cacheado?"}</H2>
      <P>{"Continua. O fio transplantado mantém as características da área doadora de onde saiu, incluindo o calibre e o formato. Se você tem cachos na nuca, os fios implantados na frente vão crescer cacheados. É por isso que pacientes com cabelo cacheado na área doadora costumam ter um resultado que se mistura bem com o cabelo nativo, desde que a direção de implantação tenha sido respeitada."}</P>

      <H2 id="cacheado-e-crespo-sao-iguais">{"Cabelo cacheado e cabelo crespo têm o mesmo planejamento?"}</H2>
      <P>{"Não exatamente. O cabelo ondulado e o cacheado mais aberto costumam se comportar de forma próxima ao liso na extração. Já o cabelo crespo, com molas bem fechadas, é o que os estudos apontam como mais exigente. Ele tem particularidades próprias de diagnóstico, de densidade e de desenho da linha frontal, e merece uma conversa à parte. Em todos os casos, o que define a dificuldade real é a combinação entre o tipo de fio e o tipo de pele, avaliada caso a caso."}</P>

      <H2 id="perguntas-para-a-consulta">{"Que perguntas levar para a consulta?"}</H2>
      <UL>
        <LI>{"Como os meus folículos se curvam embaixo da pele?"}</LI>
        <LI>{"Vai ser feito teste de extração antes de seguir com a cirurgia?"}</LI>
        <LI>{"Quantas unidades a minha área doadora fornece com segurança?"}</LI>
        <LI>{"Dá para fazer sem raspar no meu caso?"}</LI>
        <LI>{"Minha queda é genética ou pode ter relação com tração ou química?"}</LI>
        <LI>{"Quando posso voltar a prender ou trançar o cabelo?"}</LI>
      </UL>

      <H2 id="conclusao">{"Conclusão"}</H2>
      <P>{"Ter cabelo cacheado não impede o transplante capilar. Muda a forma de extrair, pede mais atenção na avaliação da área doadora e no teste inicial e, em troca, costuma oferecer uma cobertura visual generosa. Os estudos disponíveis são poucos e pequenos, mas apontam na mesma direção: com técnica e equipamento adequados, a perda de enxertos pode ficar baixa também nesse tipo de fio. Se você tem cachos e está pensando em transplante, o primeiro passo é uma avaliação que olhe o seu fio, a sua pele e a sua reserva doadora."}</P>

      <Callout>{"Este conteúdo é educativo e não substitui consulta médica. A indicação de transplante capilar, a escolha da técnica, a decisão de raspar ou não e o número de enxertos dependem de avaliação médica individual e presencial. Os estudos citados descrevem grupos de pacientes, alguns com amostra pequena, e não garantem resultado individual."}</Callout>

      <H2 id="referencias">{"Referências"}</H2>
      <UL>
        <LI><a href="https://pubmed.ncbi.nlm.nih.gov/28370528/" className="underline" target="_blank" rel="noopener noreferrer">{"Westgate GE et al. The biology and genetics of curly hair. Exp Dermatol, 2017."}</a>{" "}<a href="https://doi.org/10.1111/exd.13347" className="underline" target="_blank" rel="noopener noreferrer">{"DOI"}</a></LI>
        <LI><a href="https://pubmed.ncbi.nlm.nih.gov/24680003/" className="underline" target="_blank" rel="noopener noreferrer">{"Rogers NE, Callender VD. Advances and challenges in hair restoration of curly Afrocentric hair. Dermatol Clin, 2014."}</a>{" "}<a href="https://doi.org/10.1016/j.det.2013.12.004" className="underline" target="_blank" rel="noopener noreferrer">{"DOI"}</a></LI>
        <LI><a href="https://pubmed.ncbi.nlm.nih.gov/27757365/" className="underline" target="_blank" rel="noopener noreferrer">{"Umar S. Comparative Study of a Novel Tool for Follicular Unit Extraction for Individuals with Afro-textured Hair. Plast Reconstr Surg Glob Open, 2016."}</a>{" "}<a href="https://doi.org/10.1097/GOX.0000000000001069" className="underline" target="_blank" rel="noopener noreferrer">{"DOI"}</a></LI>
        <LI><a href="https://pubmed.ncbi.nlm.nih.gov/35784270/" className="underline" target="_blank" rel="noopener noreferrer">{"Umar S et al. A New Universal Follicular Unit Excision Classification System for Hair Transplantation Difficulty and Patient Outcome. Clin Cosmet Investig Dermatol, 2022."}</a>{" "}<a href="https://doi.org/10.2147/CCID.S369346" className="underline" target="_blank" rel="noopener noreferrer">{"DOI"}</a></LI>
        <LI><a href="https://pubmed.ncbi.nlm.nih.gov/38144157/" className="underline" target="_blank" rel="noopener noreferrer">{"Umar S et al. No-Shave Long Hair Follicular Unit Excision Using an All-Purpose Skin-Responsive Device. Clin Cosmet Investig Dermatol, 2023."}</a>{" "}<a href="https://doi.org/10.2147/CCID.S442822" className="underline" target="_blank" rel="noopener noreferrer">{"DOI"}</a></LI>
      </UL>

      <P>{"Quer entender como o seu cabelo cacheado se comportaria em um transplante? Agende uma avaliação com o Dr. Vitor Frauches "}<a href={WHATSAPP_URL} className="underline" target="_blank" rel="noopener noreferrer"><Strong>{"pelo WhatsApp"}</Strong></a>{". Para ver mais conteúdos sobre planejamento cirúrgico, acompanhe também o "}<a href={INSTAGRAM_URL} className="underline" target="_blank" rel="noopener noreferrer">{"Instagram"}</a>{"."}</P>
      <P>{"Este artigo faz parte do nosso "}<Link href="/blog/guia-transplante-capilar" className="underline">{"guia completo do transplante capilar"}</Link>{"."}</P>
    </>
  );
}
