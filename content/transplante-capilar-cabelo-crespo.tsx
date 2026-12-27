import type { PostMeta } from "@/lib/blog/types";
import Link from "next/link";
import { P, H2, H3, UL, OL, LI, Strong, Callout, Cta } from "@/components/article-ui";
import { AUTHOR, WHATSAPP_URL, INSTAGRAM_URL } from "@/lib/blog/site";

export const meta: PostMeta = {
  slug: "transplante-capilar-cabelo-crespo",
  title: "Transplante capilar em cabelo crespo: o que muda na cirurgia?",
  description: "Transplante capilar em cabelo crespo: diagnóstico antes da cirurgia, densidade da área doadora, risco de queloide e cuidados com tranças e química.",
  publishedAt: "2026-12-27",
  updatedAt: "2026-12-27",
  readingTime: 11,
  category: "Transplante capilar",
  author: AUTHOR,
  coverImage: {
    src: "/blog/transplante-capilar-cabelo-crespo/cover.jpg",
    alt: "Amostra de cabelo crespo em bandeja branca ao lado de pinça de metal, representando o planejamento do transplante capilar em cabelo crespo",
  },
};

export default function Article() {
  return (
    <>
      <P>{"O transplante capilar em cabelo crespo é possível, e a parte mais importante dele acontece antes da cirurgia. A falha na frente é calvície genética ou resultado de anos de trança apertada? A pele forma queloide? Quantos fios a nuca tem de fato para ceder? As respostas decidem se vale operar, quando e como."}</P>
      <P>{"Muita gente com cabelo crespo já ouviu que \"esse tipo de fio não dá para transplantar\". Essa fama vem de uma dificuldade técnica real, a curva do folículo dentro da pele, que hoje tem formas de ser contornada. O que não mudou é a necessidade de planejar com referências próprias, em vez de copiar o plano de um cabelo liso."}</P>

      <H2 id="resposta-direta">{"Resposta direta: quem tem cabelo crespo pode fazer transplante capilar?"}</H2>
      <P>{"Sim, quem tem cabelo crespo pode fazer transplante capilar quando a causa da queda está esclarecida, a doença está estável e a área doadora tem reserva suficiente. O planejamento muda em quatro pontos: a extração precisa acompanhar um folículo bem curvo, a densidade da área doadora deve ser medida em vez de presumida, alopecias por tração e cicatriciais têm de ser descartadas ou tratadas antes, e a tendência a queloide entra na conta. O resultado varia de paciente para paciente, conforme avaliação médica."}</P>

      <Cta href={WHATSAPP_URL}>{"Tem cabelo crespo e notou falhas na frente, nas têmporas ou no topo? Antes de falar em número de enxertos, a avaliação precisa descobrir por que os fios caíram."}</Cta>

      <H2 id="o-que-o-cabelo-crespo-tem-de-diferente">{"O que o cabelo crespo tem de diferente embaixo da pele?"}</H2>
      <P>{"No cabelo crespo, o folículo (a estrutura que produz o fio) é curvo desde a base, e não apenas o fio que aparece do lado de fora. Um estudo retrospectivo de 2012, que revisou 60 biópsias de couro cabeludo de pacientes afro-americanos, descreveu esse formato ao microscópio: o bulbo lembra a ponta de um taco de golfe, a haste do fio tem corte elíptico e os folículos costumam aparecer agrupados em pares. Eram biópsias de pessoas com alguma doença capilar, então o trabalho serve para descrever a anatomia, sem dizer como cada paciente se comporta numa cirurgia."}</P>
      <P>{"Para o cirurgião, essa anatomia tem uma consequência prática. A direção do fio na superfície não revela o caminho da raiz. Quem extrai como se o folículo fosse reto corre o risco de cortá-lo no meio do trajeto."}</P>

      <H2 id="densidade-da-area-doadora">{"A área doadora do cabelo crespo tem menos fios?"}</H2>
      <P>{"Em média, os estudos encontram menos fios por centímetro quadrado no cabelo crespo do que em outros grupos, mas a diferença entre uma pessoa e outra é grande. Um estudo transversal de 2025 avaliou com tricoscopia (exame do couro cabeludo com lente de aumento) 122 sul-africanos com cabelo afro natural. A densidade média foi de 139,1 fios por cm², e a nuca foi a região com maior proporção de unidades de três fios. Os autores defendem valores de referência próprios para planejar transplantes nessa população. A amostra era jovem, com média de 20,9 anos, e de um só país. Por isso, esses números não podem ser aplicados diretamente a um brasileiro de 45 anos com calvície."}</P>
      <P>{"O erro a evitar é usar tabela de cabelo liso. Se a equipe presume uma densidade que não existe, pode planejar enxertos demais e deixar a nuca rala. O cálculo passo a passo está no artigo sobre "}<Link href="/blog/densidade-area-doadora-transplante-capilar" className="underline">{"densidade da área doadora"}</Link>{"."}</P>
      <P>{"Existe uma compensação visual. A mola do cabelo crespo se afasta da pele, ocupa espaço e esconde melhor o couro cabeludo, o que costuma permitir boa cobertura com menos enxertos. Trato isso como observação clínica, porque não encontrei estudo em humanos que meça esse ganho de forma confiável."}</P>

      <H2 id="calvicie-tracao-ou-cicatricial">{"Como saber se a falha é calvície genética, tração ou alopecia cicatricial?"}</H2>
      <P>{"A diferença aparece no exame do couro cabeludo, na história de penteados e química e, em alguns casos, na biópsia. Essa etapa pesa mais no cabelo crespo porque há causas de falha, ligadas ou não a penteados, que imitam a calvície e pedem outra conduta."}</P>
      <UL>
        <LI><Strong>{"Alopecia androgenética"}</Strong>{": é a calvície genética. Os fios afinam aos poucos, em geral nas entradas, no topo e na coroa, enquanto a nuca costuma ser poupada."}</LI>
        <LI><Strong>{"Alopecia por tração"}</Strong>{": nasce de puxões repetidos por tranças apertadas, apliques, dreads pesados ou rabos muito firmes. Aparece principalmente na borda da testa e nas têmporas. No começo pode ser reversível; depois de anos, o folículo pode ser perdido."}</LI>
        <LI><Strong>{"Alopecia cicatricial central centrífuga (CCCA)"}</Strong>{": inflamação que destrói folículos a partir do topo da cabeça e avança para fora. Atinge sobretudo mulheres de ascendência africana na meia-idade."}</LI>
        <LI><Strong>{"Foliculite queloidiana da nuca"}</Strong>{": bolinhas endurecidas e cicatrizes na parte de trás da cabeça, justamente onde fica a área doadora."}</LI>
      </UL>
      <P>{"Essas condições não são raridade. Um estudo com 874 adultos africanos examinados na Cidade do Cabo, publicado em 2007, encontrou alopecia por tração em 31,7% das mulheres e em 2,2% dos homens. A foliculite queloidiana da nuca apareceu em 10,5% dos homens, e a CCCA em 2,7% das mulheres. O estudo retrata uma cidade e os penteados daquela época, e estudos desse tipo mostram associação, sem provar causa. Ainda assim, ele justifica examinar o couro cabeludo inteiro antes de falar em cirurgia."}</P>

      <H3>{"Dá para transplantar quem teve alopecia por tração ou CCCA?"}</H3>
      <P>{"Em alguns casos, sim, desde que a causa tenha parado. Na tração, isso significa abandonar o penteado que puxa os fios. Se ele continuar, os enxertos ficam expostos ao mesmo dano."}</P>
      <P>{"Na CCCA, a evidência é bem pequena. Um relato de 2014 descreveu duas mulheres afro-americanas com a doença em fase final, sem inflamação na biópsia, que passaram por uma sessão de teste antes do transplante. Os fios começaram a crescer entre 4 e 5 meses depois do teste, sem cicatriz visível no pós-operatório. São duas pacientes, operadas com enxertos redondos de punch, uma técnica diferente da FUE atual. O caso apoia a ideia de testar uma área pequena primeiro, mas não prevê o que acontecerá com outra pessoa."}</P>

      <H2 id="como-e-a-extracao-fue">{"Como funciona a FUE em cabelo crespo?"}</H2>
      <P>{"Na FUE (Follicular Unit Extraction, extração de unidade folicular), o médico solta cada unidade com um punch, um instrumento circular de cerca de 1 mm ou menos. No cabelo crespo, a profundidade, o ângulo e o movimento desse instrumento precisam ser ajustados à curva do folículo para reduzir a transecção, nome dado ao corte acidental da raiz."}</P>
      <P>{"O trabalho mais citado sobre isso é uma série de casos de 2016 com 18 pacientes de cabelo afro bem crespo. Os punches rotatórios convencionais falharam ou cortaram folículos em excesso em 8 deles. Com um punch curvo e não rotatório, a transecção ficou abaixo de 5% em todos. É uma série pequena, retrospectiva, e o próprio autor avisa que a técnica exige treinamento. Ela mostra que o cabelo crespo pode ser extraído por FUE, sem eleger um equipamento para todos os casos."}</P>
      <P>{"Se quiser aprofundar essa parte, o artigo sobre "}<Link href="/blog/transplante-capilar-cabelo-cacheado" className="underline">{"transplante capilar em cabelo cacheado"}</Link>{" explica a curva do folículo e compara outros estudos de extração."}</P>

      <H2 id="etapas-do-planejamento">{"Quais são as etapas do planejamento?"}</H2>
      <P>{"No Instituto Frauches, o planejamento segue o Protocolo Frauches Precision. Quando o cabelo é crespo, a sequência que faz mais sentido é esta:"}</P>
      <OL>
        <LI><Strong>{"Fechar o diagnóstico."}</Strong>{" História de tranças, apliques, alisamento e coceira ou dor no topo, seguida de tricoscopia. Suspeita de alopecia cicatricial pode pedir biópsia."}</LI>
        <LI><Strong>{"Estabilizar a queda."}</Strong>{" Doença inflamatória ativa e tração em curso são tratadas primeiro."}</LI>
        <LI><Strong>{"Medir a área doadora."}</Strong>{" Densidade, calibre, fios por unidade, cicatrizes e sinais de foliculite na nuca."}</LI>
        <LI><Strong>{"Investigar queloide."}</Strong>{" Vale mostrar cicatrizes de brinco, piercing, vacina, acne ou cirurgia, e contar se há casos na família."}</LI>
        <LI><Strong>{"Desenhar a linha frontal."}</Strong>{" O contorno natural no cabelo crespo pode ser mais reto e mais definido do que no liso. O desenho respeita o rosto, a idade e o padrão da família."}</LI>
        <LI><Strong>{"Testar a extração."}</Strong>{" As primeiras unidades mostram como o folículo se curva naquela pele e orientam os ajustes antes de avançar."}</LI>
      </OL>
      <P>{"Os médicos fazem toda a extração e todas as pré-incisões, que são os pequenos canais que recebem os enxertos. A equipe cirúrgica faz a implantação com o implanter, orientando a curva do fio para o mesmo lado dos vizinhos."}</P>

      <H2 id="precisa-raspar">{"É preciso raspar o cabelo crespo para operar?"}</H2>
      <P>{"Nem sempre. Trabalhamos com o UGraft Zeus® System e o Mamba Trivelini, que permitem a extração sem raspar inclusive em cabelos longos e afro. A escolha depende do tamanho da cirurgia, da área doadora e do comportamento dos fios no teste. Para quem usa o cabelo comprido, tranças ou dreads, vale discutir isso cedo, porque penteados presos precisam ser desfeitos para o exame e para a cirurgia."}</P>

      <H2 id="queloide">{"Quem tem tendência a queloide pode fazer transplante capilar?"}</H2>
      <P>{"Depende do histórico. Queloide é uma cicatriz que cresce além do limite da ferida, e a tendência é mais comum em pessoas de pele negra. Ter um queloide na orelha não proíbe automaticamente o transplante, mas exige avaliação cuidadosa. Queloides múltiplos, ou já instalados no couro cabeludo, podem levar à decisão de não operar."}</P>
      <P>{"Uma revisão de escopo publicada em 2025, com 43 publicações sobre complicações do transplante, apontou a cicatriz hipertrófica ou queloide como a complicação mais comum da área doadora depois da FUT, a técnica que retira uma faixa de pele, com taxas de até 15,1%. A FUE evita o corte linear, porém faz muitos pontos pequenos, e nenhum deles tem risco zero. Os estudos reunidos usam definições diferentes, e a taxa não é específica de quem tem cabelo crespo. Quando há dúvida, uma pequena área de teste, observada por alguns meses, ajuda a decidir."}</P>

      <H2 id="pos-operatorio">{"Quais cuidados o cabelo crespo pede depois da cirurgia?"}</H2>
      <P>{"Os primeiros dias seguem o mesmo roteiro de qualquer "}<Link href="/blog/recuperacao-transplante-capilar" className="underline">{"recuperação do transplante capilar"}</Link>{". O que muda está nos hábitos de cuidado com o fio:"}</P>
      <UL>
        <LI><Strong>{"Tranças, apliques e dreads"}</Strong>{": ficam suspensos até a liberação na revisão. Mesmo depois, penteados que doem ou repuxam a borda devem sair da rotina."}</LI>
        <LI><Strong>{"Alisamento, relaxamento e tintura"}</Strong>{": só voltam com autorização médica, com a pele cicatrizada."}</LI>
        <LI><Strong>{"Óleos e cremes no couro cabeludo"}</Strong>{": evite sobre a área operada até ser orientado, pois podem amolecer crostas e irritar a pele."}</LI>
        <LI><Strong>{"Pente garfo e definição com os dedos"}</Strong>{": o atrito direto nos enxertos precisa esperar."}</LI>
        <LI><Strong>{"Pelos encravados e bolinhas"}</Strong>{": o fio curvo pode reentrar na pele quando começa a nascer. Não esprema. Mande uma foto para a equipe."}</LI>
        <LI><Strong>{"Cicatriz que cresce, coça ou endurece"}</Strong>{": avise logo, porque o tratamento do queloide tende a ser mais simples no início."}</LI>
      </UL>
      <P>{"Os fios transplantados costumam cair entre o primeiro e o segundo mês, o que faz parte do processo. Os novos ficam visíveis entre 3 e 6 meses, e o resultado amadurece até por volta de 12 meses, com variação individual. Eles nascem crespos, porque mantêm o formato que tinham na área doadora."}</P>

      <H2 id="quando-esperar">{"Quando é melhor esperar ou não operar?"}</H2>
      <P>{"É melhor adiar o transplante capilar em cabelo crespo quando a causa da queda ainda está ativa ou sem diagnóstico. As situações mais comuns são:"}</P>
      <UL>
        <LI>{"Coceira, dor, ardor ou descamação no topo da cabeça, que podem indicar inflamação."}</LI>
        <LI>{"Alopecia por tração recente, que ainda pode melhorar só com a mudança do penteado."}</LI>
        <LI>{"Foliculite queloidiana ativa na nuca."}</LI>
        <LI>{"Histórico de queloides extensos ou no couro cabeludo."}</LI>
        <LI>{"Área doadora com poucos fios ou com fios já afinando."}</LI>
      </UL>
      <P>{"Nesses casos, o tratamento clínico vem primeiro. Às vezes ele resolve parte da falha e reduz o que seria operado."}</P>

      <H2 id="perguntas-para-a-consulta">{"O que perguntar na consulta?"}</H2>
      <UL>
        <LI>{"Minha falha é genética, por tração ou cicatricial? Preciso de biópsia?"}</LI>
        <LI>{"Qual é a densidade medida da minha nuca?"}</LI>
        <LI>{"Com que frequência a equipe opera cabelo crespo, e como ajusta a extração?"}</LI>
        <LI>{"Meu histórico de cicatriz recomenda um teste antes?"}</LI>
        <LI>{"Quando posso voltar às tranças e à química?"}</LI>
      </UL>

      <H2 id="conclusao">{"O que levar deste artigo"}</H2>
      <P>{"Cabelo crespo não é contraindicação. O que costuma comprometer um caso é pular o diagnóstico, presumir uma densidade que não foi medida ou tratar o folículo curvo como se fosse reto. Leve fotos antigas, conte quais penteados e produtos usou nos últimos anos e mostre suas cicatrizes. Essas informações mudam o plano mais do que qualquer foto de resultado de outra pessoa."}</P>

      <Callout>{"Este conteúdo é educativo e não substitui consulta médica. O diagnóstico da queda, a indicação de transplante capilar, a escolha da técnica e a avaliação do risco de queloide dependem de exame médico individual e presencial. Os estudos citados descrevem grupos de pacientes, alguns com amostra muito pequena, e não garantem resultado individual."}</Callout>

      <H2 id="referencias">{"Referências"}</H2>
      <UL>
        <LI><a href="https://pubmed.ncbi.nlm.nih.gov/39775520/" className="underline" target="_blank" rel="noopener noreferrer">{"Dlova NC et al. Baseline trichoscopic values for afro-textured hair in indigenous South Africans show lower density and unique features. Int J Dermatol, 2025."}</a>{" "}<a href="https://doi.org/10.1111/ijd.17633" className="underline" target="_blank" rel="noopener noreferrer">{"DOI"}</a></LI>
        <LI><a href="https://pubmed.ncbi.nlm.nih.gov/22348354/" className="underline" target="_blank" rel="noopener noreferrer">{"Miteva M, Tosti A. 'A detective look' at hair biopsies from African-American patients. Br J Dermatol, 2012."}</a>{" "}<a href="https://doi.org/10.1111/j.1365-2133.2012.10892.x" className="underline" target="_blank" rel="noopener noreferrer">{"DOI"}</a></LI>
        <LI><a href="https://pubmed.ncbi.nlm.nih.gov/17725667/" className="underline" target="_blank" rel="noopener noreferrer">{"Khumalo NP et al. Hairdressing and the prevalence of scalp disease in African adults. Br J Dermatol, 2007."}</a>{" "}<a href="https://doi.org/10.1111/j.1365-2133.2007.08146.x" className="underline" target="_blank" rel="noopener noreferrer">{"DOI"}</a></LI>
        <LI><a href="https://pubmed.ncbi.nlm.nih.gov/25207763/" className="underline" target="_blank" rel="noopener noreferrer">{"Callender VD et al. Hair transplantation in the surgical treatment of central centrifugal cicatricial alopecia. Dermatol Surg, 2014."}</a>{" "}<a href="https://doi.org/10.1097/DSS.0000000000000127" className="underline" target="_blank" rel="noopener noreferrer">{"DOI"}</a></LI>
        <LI><a href="https://pubmed.ncbi.nlm.nih.gov/27757365/" className="underline" target="_blank" rel="noopener noreferrer">{"Umar S. Comparative Study of a Novel Tool for Follicular Unit Extraction for Individuals with Afro-textured Hair. Plast Reconstr Surg Glob Open, 2016."}</a>{" "}<a href="https://doi.org/10.1097/GOX.0000000000001069" className="underline" target="_blank" rel="noopener noreferrer">{"DOI"}</a></LI>
        <LI><a href="https://pubmed.ncbi.nlm.nih.gov/39179656/" className="underline" target="_blank" rel="noopener noreferrer">{"Liu RH et al. A Scoping Review on Complications in Modern Hair Transplantation: More than Just Splitting Hairs. Aesthetic Plast Surg, 2025."}</a>{" "}<a href="https://doi.org/10.1007/s00266-024-04316-3" className="underline" target="_blank" rel="noopener noreferrer">{"DOI"}</a></LI>
      </UL>

      <P>{"Quer saber o que é possível no seu caso? Agende uma avaliação com o Dr. Vitor Frauches "}<a href={WHATSAPP_URL} className="underline" target="_blank" rel="noopener noreferrer"><Strong>{"pelo WhatsApp"}</Strong></a>{" e conte, já na mensagem, há quanto tempo a falha apareceu e quais penteados costuma usar. No "}<a href={INSTAGRAM_URL} className="underline" target="_blank" rel="noopener noreferrer">{"Instagram"}</a>{" há mais conteúdo sobre planejamento cirúrgico."}</P>
      <P>{"Este artigo faz parte do nosso "}<Link href="/blog/guia-transplante-capilar" className="underline">{"guia completo do transplante capilar"}</Link>{"."}</P>
    </>
  );
}
