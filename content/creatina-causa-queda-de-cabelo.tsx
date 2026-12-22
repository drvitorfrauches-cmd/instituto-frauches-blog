import type { PostMeta } from "@/lib/blog/types";
import Link from "next/link";
import { P, H2, H3, UL, OL, LI, Strong, Callout, Cta } from "@/components/article-ui";
import { AUTHOR, WHATSAPP_URL } from "@/lib/blog/site";

export const meta: PostMeta = {
  slug: "creatina-causa-queda-de-cabelo",
  title: "Creatina causa queda de cabelo? O que os estudos mostram",
  description:
    "Creatina causa queda de cabelo? Veja de onde veio essa ideia, o que mostrou o primeiro ensaio que mediu os fios e o que fazer se o seu cabelo está caindo.",
  publishedAt: "2026-12-21",
  updatedAt: "2026-12-21",
  readingTime: 10,
  category: "Calvície e tricologia",
  author: AUTHOR,
  coverImage: {
    src: "/blog/creatina-causa-queda-de-cabelo/cover.jpg",
    alt: "Tigela e colher com pó branco de suplemento, copo de água, halteres pretos e espelho redondo sobre bancada clara, ilustrando a dúvida se creatina causa queda de cabelo",
  },
};

export default function Article() {
  return (
    <>
      <P>{"Se a creatina causa queda de cabelo é uma das perguntas que mais aparecem entre homens que treinam. O roteiro costuma ser parecido: a pessoa começa a tomar, meses depois nota mais fios no ralo ou as entradas mais abertas, pesquisa na internet e encontra a palavra DHT. A preocupação tem uma origem real, um estudo de 2009. Só que esse estudo não avaliou o cabelo de ninguém, e o que veio depois aponta em outra direção."}</P>

      <H2 id="resposta-direta">{"Resposta direta: creatina causa queda de cabelo?"}</H2>

      <P>{"Pelo que se sabe hoje, não há evidência de que a creatina cause queda de cabelo ou calvície. O único ensaio clínico encontrado que mediu diretamente os fios, publicado em 2025, não achou diferença entre homens que tomaram 5 g por dia e homens que tomaram placebo durante 12 semanas. A suspeita nasceu de um estudo pequeno de 2009, que observou aumento do hormônio DHT em jogadores de rúgbi, mas não examinou o cabelo deles."}</P>

      <P>{"Isso não equivale a uma garantia para todos os casos. O ensaio foi curto, teve poucos participantes e não analisou separadamente quem tem histórico familiar de calvície. Se o seu cabelo está afinando, o mais provável é que exista outra causa, e vale investigá-la em vez de só trocar o suplemento."}</P>

      <Cta href={WHATSAPP_URL}>{"Treina, toma creatina e notou o cabelo mais ralo? A tricoscopia mostra se há miniaturização dos fios ou se a queda tem outra explicação."}</Cta>

      <H2 id="de-onde-veio-a-ideia">{"De onde veio a ideia de que creatina dá calvície?"}</H2>

      <P>{"A ideia veio de um único trabalho, publicado em 2009 por pesquisadores da África do Sul. Eles recrutaram 20 jogadores de rúgbi universitários para um estudo duplo-cego em que cada atleta passava pelos dois períodos, um com creatina e outro com placebo. A dose foi alta na primeira semana (25 g por dia) e depois caiu para 5 g por dia durante mais 14 dias. Segundo uma revisão posterior, 16 atletas concluíram o estudo."}</P>

      <P>{"A testosterona não mudou. A di-hidrotestosterona (DHT), hormônio formado a partir dela, subiu 56% na primeira semana e seguiu 40% acima do valor inicial depois da fase de manutenção. Como a DHT participa da calvície masculina, a conclusão popular veio rápido: creatina aumenta DHT, DHT derruba cabelo, logo creatina deixa careca."}</P>

      <P>{"O problema está no último passo. Quando se olha o estudo de perto, aparecem limites que a versão das redes sociais costuma omitir:"}</P>

      <UL>
        <LI><Strong>{"Ninguém mediu cabelo."}</Strong>{" O trabalho dosou hormônios no sangue e avaliou composição corporal. Não houve contagem de fios, foto nem tricoscopia."}</LI>
        <LI><Strong>{"Os valores continuaram dentro do normal."}</Strong>{" Uma revisão de 2021 sobre creatina destaca que a DHT dos atletas permaneceu na faixa considerada fisiológica."}</LI>
        <LI><Strong>{"O ponto de partida era diferente."}</Strong>{" Segundo a mesma revisão, a DHT inicial no período com creatina era 23% menor que no período com placebo, o que ajuda a explicar parte da diferença."}</LI>
        <LI><Strong>{"Durou três semanas."}</Strong>{" O ciclo do cabelo é medido em meses e anos. Três semanas não bastam para mostrar calvície."}</LI>
      </UL>

      <P>{"Os próprios autores foram cautelosos e pediram mais pesquisas. Essa resposta demorou mais de quinze anos."}</P>

      <H2 id="o-que-e-dht">{"O que a DHT tem a ver com a calvície?"}</H2>

      <P>{"A DHT é o principal hormônio ligado à calvície masculina (alopecia androgenética), mas ela só provoca afinamento em folículos geneticamente sensíveis. Nesses folículos, o hormônio encurta a fase de crescimento e o fio nasce mais fino e mais curto a cada ciclo. Esse processo se chama miniaturização."}</P>

      <P>{"Por isso uma pequena variação de DHT no exame de sangue não se traduz automaticamente em perda de cabelo. Dois homens com o mesmo valor podem ter destinos opostos, conforme a herança genética de cada um. Expliquei essa relação em detalhe no artigo sobre "}<Link href="/blog/testosterona-causa-calvicie-masculina" className="underline">{"testosterona e calvície masculina"}</Link>{"."}</P>

      <P>{"Mesmo assim, a hipótese da creatina merecia ser testada. Se um suplemento tão usado elevasse a DHT de forma sustentada, seria razoável perguntar se isso antecipa a calvície em quem já tem predisposição. Era preciso medir hormônio e cabelo no mesmo estudo."}</P>

      <H2 id="o-que-mostrou-o-ensaio">{"O que mostrou o primeiro estudo que mediu o cabelo?"}</H2>

      <P>{"O primeiro ensaio desenhado para responder a essa pergunta não encontrou efeito da creatina sobre o cabelo nem sobre a DHT. Publicado em 2025, ele recrutou 45 homens de 18 a 40 anos que já treinavam musculação e os dividiu por sorteio entre creatina (5 g por dia) e placebo, por 12 semanas. Nem os participantes nem os avaliadores sabiam quem tomava o quê. Trinta e oito terminaram o estudo."}</P>

      <P>{"Os pesquisadores colheram sangue e fotografaram a coroa com um sistema digital de análise capilar, antes e depois. Compararam:"}</P>

      <UL>
        <LI>{"número de fios e densidade por centímetro quadrado;"}</LI>
        <LI>{"proporção de fios em crescimento e em repouso;"}</LI>
        <LI>{"proporção de fios grossos e de fios finos;"}</LI>
        <LI>{"espessura somada dos fios;"}</LI>
        <LI>{"testosterona total, testosterona livre e DHT."}</LI>
      </UL>

      <P>{"Nenhuma dessas medidas evoluiu de forma diferente entre os grupos. A testosterona variou ao longo das semanas, mas variou também em quem tomava placebo, e a DHT não mudou."}</P>

      <H3>{"Quais são os limites desse estudo?"}</H3>

      <P>{"É o melhor dado disponível, e ainda assim está longe de encerrar o assunto. Os limites que pesam na interpretação são estes:"}</P>

      <UL>
        <LI><Strong>{"Poucas pessoas."}</Strong>{" Com menos de 20 participantes por grupo, um efeito pequeno poderia passar despercebido."}</LI>
        <LI><Strong>{"Doze semanas."}</Strong>{" A calvície genética evolui ao longo de anos. O estudo descarta uma mudança grande e rápida, mas não informa sobre o uso prolongado."}</LI>
        <LI><Strong>{"Histórico familiar não registrado."}</Strong>{" Os autores reconhecem que não investigaram quem tinha pais calvos, justamente o grupo que mais se preocupa com o tema."}</LI>
        <LI><Strong>{"Só homens, e sem dose de ataque."}</Strong>{" O resultado não cobre mulheres nem a fase inicial com doses altas usada em 2009."}</LI>
        <LI><Strong>{"Autores da área de suplementação."}</Strong>{" Dois deles também assinam a revisão de 2021 favorável à creatina. Isso não invalida o trabalho, mas torna desejável a repetição por outros grupos."}</LI>
      </UL>

      <H2 id="outros-estudos">{"O que dizem os outros estudos sobre creatina e hormônios?"}</H2>

      <P>{"A maioria não encontrou aumento de testosterona com creatina. A revisão de 2021, feita por um grupo de pesquisadores da área, localizou outros 12 estudos com doses de 3 a 25 g por dia, durante seis dias a 12 semanas. Dez não viram mudança na testosterona, e dois relataram aumentos pequenos, considerados sem importância fisiológica. Em cinco deles, a testosterona livre também foi medida e não subiu."}</P>

      <P>{"Trata-se de uma revisão narrativa, ou seja, os autores escolheram e interpretaram os trabalhos sem o método rígido de uma revisão sistemática. A conclusão deles foi que a evidência disponível não sustenta a ligação entre creatina e calvície. O ensaio de 2025, feito depois, vai no mesmo sentido."}</P>

      <H2 id="por-que-parece">{"Por que tanta gente percebe queda depois de começar a creatina?"}</H2>

      <P>{"Porque as duas coisas costumam acontecer na mesma fase da vida. Muitos homens começam a treinar e a suplementar entre os 18 e os 35 anos, faixa em que a calvície genética também dá os primeiros sinais. A coincidência no calendário parece causa e efeito."}</P>

      <P>{"A genética pesa bastante nessa conta. Um estudo de 2004 com homens da comunidade nos Estados Unidos observou que ter pai calvo aumentava em cerca de 2,5 vezes a chance de ter algum grau de perda de cabelo, já descontado o efeito da idade. O histórico da família foi informado pelos próprios participantes, o que traz alguma imprecisão, mas o achado combina com a base genética da doença."}</P>

      <P>{"Há também outras mudanças que chegam junto com a nova rotina e podem, elas sim, mexer com o cabelo:"}</P>

      <UL>
        <LI><Strong>{"Dieta muito restritiva ou emagrecimento rápido:"}</Strong>{" é um gatilho conhecido do eflúvio telógeno, uma queda difusa e geralmente temporária, que aparece dois a três meses depois."}</LI>
        <LI><Strong>{"Anabolizantes e hormônios sem indicação:"}</Strong>{" aumentam a carga de andrógenos e podem acelerar a calvície em quem tem predisposição. Creatina não é anabolizante e não age da mesma forma."}</LI>
        <LI><Strong>{"Produtos de procedência duvidosa:"}</Strong>{" fórmulas sem registro ou com rótulo impreciso podem conter substâncias não declaradas. Nesse caso, o problema pode estar no que veio junto no pote."}</LI>
        <LI><Strong>{"Mais atenção ao espelho:"}</Strong>{" quem passa a fotografar a evolução do corpo repara em entradas que já estavam ali."}</LI>
      </UL>

      <H2 id="tenho-predisposicao">{"Tenho calvície na família. Devo evitar a creatina?"}</H2>

      <P>{"Não existe hoje estudo que justifique proibir a creatina para quem tem calvície na família, e também não existe estudo que tenha testado especificamente esse grupo por anos. A resposta honesta reconhece as duas partes. Na prática, a predisposição genética já é motivo suficiente para acompanhar o cabelo, com ou sem suplemento."}</P>

      <P>{"Se a dúvida incomoda, uma avaliação inicial com tricoscopia (exame que amplia o couro cabeludo) cria um ponto de comparação. Meses depois, dá para conferir com imagens se houve mudança, sem depender da impressão no espelho. Converse com o médico ou nutricionista que acompanha a sua suplementação antes de iniciar, mudar ou suspender, principalmente se você tem doença renal ou usa medicação contínua."}</P>

      <H2 id="o-que-fazer">{"O que fazer se o cabelo está caindo e você toma creatina?"}</H2>

      <P>{"O melhor caminho é descobrir o tipo de queda antes de culpar o suplemento. Um passo a passo razoável:"}</P>

      <OL>
        <LI><Strong>{"Observe o padrão."}</Strong>{" Entradas e coroa mais ralas, com fios cada vez mais finos, sugerem calvície genética. Queda espalhada, com muitos fios de uma vez, sugere eflúvio."}</LI>
        <LI><Strong>{"Monte uma linha do tempo."}</Strong>{" Anote quando a queda começou e o que mudou nos três a quatro meses anteriores: dieta, peso, cirurgia, febre, medicamentos, estresse e suplementos."}</LI>
        <LI><Strong>{"Fotografe com método."}</Strong>{" Cabelo seco, mesma luz, mesmos ângulos (frente, topo e coroa), uma vez por mês."}</LI>
        <LI><Strong>{"Leve a lista completa à consulta."}</Strong>{" Inclua marca, dose e tempo de uso de tudo o que toma, sem omitir hormônios."}</LI>
        <LI><Strong>{"Faça a avaliação capilar."}</Strong>{" A tricoscopia mostra se existe miniaturização, e o médico decide se algum exame de sangue é necessário."}</LI>
      </OL>

      <P>{"Suspender a creatina por conta própria e esperar alguns meses para ver costuma ter um custo escondido. Se a causa for calvície genética, esse é um tempo em que os fios continuam afinando sem tratamento. O artigo sobre "}<Link href="/blog/como-saber-se-estou-ficando-careca" className="underline">{"como saber se você está ficando careca"}</Link>{" ajuda a reconhecer os sinais iniciais."}</P>

      <H2 id="transplante">{"Quem toma creatina pode fazer transplante capilar?"}</H2>

      <P>{"Em geral, o uso de creatina não impede o transplante capilar, mas precisa ser informado na consulta. A equipe deve conhecer todos os suplementos e medicamentos, porque alguns interferem no sangramento, na anestesia ou na leitura dos exames. A creatina, por exemplo, pode elevar a creatinina, usada para avaliar os rins, sem que exista lesão renal. Saber disso evita interpretar o resultado de forma errada."}</P>

      <P>{"A orientação sobre manter ou pausar antes da cirurgia é individual. O treino pesado também exige uma pausa no pós-operatório, e a volta segue a liberação médica. Veja quais exames costumam ser pedidos no artigo sobre "}<Link href="/blog/exames-antes-do-transplante-capilar" className="underline">{"exames antes do transplante capilar"}</Link>{"."}</P>

      <H2 id="perguntas-frequentes">{"Perguntas frequentes"}</H2>

      <H3>{"Se eu parar a creatina, o cabelo volta?"}</H3>
      <P>{"Não há estudo mostrando recuperação do cabelo após parar a creatina. Quando alguém melhora depois da pausa, pode ser um eflúvio que já terminaria sozinho. Se a causa for calvície genética, parar o suplemento não reverte o afinamento."}</P>

      <H3>{"Creatina causa queda de cabelo em mulheres?"}</H3>
      <P>{"Não encontramos ensaio que tenha medido o cabelo de mulheres usando creatina. O estudo de 2025 incluiu só homens. Mulheres com queda devem investigar as causas mais comuns, como alterações hormonais, falta de ferro, pós-parto e alopecia androgenética feminina."}</P>

      <H3>{"Whey protein faz o cabelo cair?"}</H3>
      <P>{"Whey é proteína do soro do leite, um produto diferente da creatina, e os estudos citados aqui não o avaliaram. O que está bem estabelecido é o oposto: ingerir pouca proteína pode favorecer a queda."}</P>

      <H3>{"Posso usar creatina junto com finasterida ou minoxidil?"}</H3>
      <P>{"Os estudos citados neste artigo não testaram essas combinações, e o ensaio de 2025 excluiu quem já tinha usado esses medicamentos. Informe o médico sobre o suplemento para que ele avalie o conjunto no seu caso."}</P>

      <Callout>{"Este conteúdo tem caráter educativo e não substitui uma consulta médica. Os estudos descrevem grupos de pessoas e não preveem o que vai acontecer com cada paciente. O uso de suplementos e o tratamento da queda de cabelo devem ser definidos em avaliação individual."}</Callout>

      <H2 id="referencias">{"Referências"}</H2>

      <UL>
        <LI><a href="https://pubmed.ncbi.nlm.nih.gov/40265319/" className="underline" target="_blank" rel="noopener noreferrer">{"Lak M et al. Does creatine cause hair loss? A 12-week randomized controlled trial. Journal of the International Society of Sports Nutrition, 2025."}</a>{" "}<a href="https://doi.org/10.1080/15502783.2025.2495229" className="underline" target="_blank" rel="noopener noreferrer">{"DOI"}</a></LI>
        <LI><a href="https://pubmed.ncbi.nlm.nih.gov/19741313/" className="underline" target="_blank" rel="noopener noreferrer">{"van der Merwe J et al. Three weeks of creatine monohydrate supplementation affects dihydrotestosterone to testosterone ratio in college-aged rugby players. Clinical Journal of Sport Medicine, 2009."}</a>{" "}<a href="https://doi.org/10.1097/JSM.0b013e3181b8b52f" className="underline" target="_blank" rel="noopener noreferrer">{"DOI"}</a></LI>
        <LI><a href="https://pubmed.ncbi.nlm.nih.gov/33557850/" className="underline" target="_blank" rel="noopener noreferrer">{"Antonio J et al. Common questions and misconceptions about creatine supplementation: what does the scientific evidence really show? Journal of the International Society of Sports Nutrition, 2021."}</a>{" "}<a href="https://doi.org/10.1186/s12970-021-00412-w" className="underline" target="_blank" rel="noopener noreferrer">{"DOI"}</a></LI>
        <LI><a href="https://pubmed.ncbi.nlm.nih.gov/32312501/" className="underline" target="_blank" rel="noopener noreferrer">{"Tai T, Kochhar A. Physiology and Medical Treatments for Alopecia. Facial Plastic Surgery Clinics of North America, 2020."}</a>{" "}<a href="https://doi.org/10.1016/j.fsc.2020.01.004" className="underline" target="_blank" rel="noopener noreferrer">{"DOI"}</a></LI>
        <LI><a href="https://pubmed.ncbi.nlm.nih.gov/15237265/" className="underline" target="_blank" rel="noopener noreferrer">{"Chumlea WC et al. Family history and risk of hair loss. Dermatology, 2004."}</a>{" "}<a href="https://doi.org/10.1159/000078584" className="underline" target="_blank" rel="noopener noreferrer">{"DOI"}</a></LI>
      </UL>

      <P>{"Se você quer saber o que está por trás da sua queda, em vez de adivinhar pelo suplemento, "}<a href={WHATSAPP_URL} className="underline" target="_blank" rel="noopener noreferrer"><Strong>{"agende uma avaliação com o Dr. Vitor Frauches pelo WhatsApp"}</Strong></a>{"."}</P>

      <P>{"Este artigo faz parte do nosso "}<Link href="/blog/guia-calvicie-masculina" className="underline">{"guia completo sobre calvície masculina"}</Link>{"."}</P>
    </>
  );
}
