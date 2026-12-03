# AcessoClaro: protótipo de um sistema de apoio à avaliação de acessibilidade web

Eduardo Victor da Silva Costa¹  
Tcharllyson Coelho França¹  
Luana Magalhães Leal²

## Resumo

A publicação de conteúdos na web não garante que pessoas com deficiência consigam utilizá-los, e a identificação de barreiras exige combinar verificações automáticas com julgamento humano. Este artigo apresenta o AcessoClaro, um produto mínimo viável de apoio à avaliação de acessibilidade de páginas web, destinado a estudantes e desenvolvedores. A pesquisa é aplicada, com procedimentos bibliográficos, documentais e quantitativos descritivos. O sistema foi desenvolvido com React e Vite no front-end, publicado na Vercel, e com uma API em Node.js e Express, publicada no Render, que abre a página informada com Playwright e executa as regras do axe-core. O percurso reúne entrada da URL, achados automáticos com impacto, regra, elemento e orientação, checklist de inspeção manual, histórico local e relatório. Em execuções realizadas em 2 de dezembro de 2026, a análise real retornou achados em três páginas públicas, com tempos entre 6,3 e 58,9 segundos, e recusou endereços privados, protocolos e portas não permitidos; três páginas bloquearam o acesso automatizado. Um questionário de percepção da proposta, com 18 registros e sem uso do sistema pelos respondentes, registrou 94,4% de concordância em cada uma das quatro afirmações. Os resultados indicam viabilidade técnica do fluxo e receptividade à proposta, mas não comprovam usabilidade nem conformidade com as WCAG, o que requer testes com usuários e amostras maiores. A proposta alinha-se aos Objetivos de Desenvolvimento Sustentável 4, 8 e 10, ao apoiar a remoção de barreiras digitais que afetam educação, trabalho e inclusão de pessoas com deficiência.

**Palavras-chave:** Acessibilidade web. WCAG. Avaliação automática. Inspeção manual. Axe-core.

## Abstract

Publishing content on the web does not guarantee that people with disabilities can use it, and identifying barriers requires combining automated checks with human judgment. This article presents AcessoClaro, a minimum viable product that supports the accessibility evaluation of web pages, aimed at students and developers. The research is applied, using bibliographic, documentary and descriptive quantitative procedures. The system was developed with React and Vite on the front end, deployed on Vercel, and with a Node.js and Express API, deployed on Render, which opens the informed page with Playwright and runs the axe-core rules. The workflow combines URL input, automated findings with impact, rule, element and guidance, a manual inspection checklist, local history and a report. In runs performed on December 2, 2026, the real analysis returned findings on three public pages, taking between 6.3 and 58.9 seconds, and rejected private addresses, protocols and ports that are not allowed; three pages blocked automated access. A perception questionnaire about the proposal, with 18 records and no use of the system by respondents, recorded 94.4% agreement on each of the four statements. The results indicate the technical feasibility of the workflow and receptiveness to the proposal, but they do not demonstrate usability or WCAG conformance, which requires user testing and larger samples. The proposal is aligned with Sustainable Development Goals 4, 8 and 10, as it supports the removal of digital barriers that affect education, work and the inclusion of people with disabilities.

**Keywords:** Web accessibility. WCAG. Automated evaluation. Manual inspection. Axe-core.

## 1 Introdução

A disponibilização de informações em páginas web não assegura, por si só, que diferentes pessoas consigam utilizá-las. A forma de apresentar conteúdos e controles influencia a interação com a informação. Torres, Mazzoni e Alves (2002) discutem a acessibilidade no espaço digital considerando diferentes condições de interação, especialmente aquelas relacionadas às pessoas com deficiência. Essa perspectiva orienta a compreensão de que o acesso depende também das características do conteúdo e da interface.

No desenvolvimento de sistemas web, a identificação de barreiras exige procedimentos que considerem tanto propriedades verificáveis por software quanto aspectos que dependem de interpretação. A W3C/WAI ressalta que ferramentas auxiliam a avaliação, mas não determinam isoladamente se um site atende aos padrões de acessibilidade; a avaliação humana qualificada continua necessária (W3C, 2026a). Para este projeto, essa complementaridade fundamenta a integração entre achados automáticos e registros manuais.

O problema de pesquisa do projeto completo é definido pela seguinte questão: como uma plataforma web que integra verificações automatizadas, orientações de correção e inspeção manual orientada pode apoiar desenvolvedores na identificação, priorização e no acompanhamento de barreiras de acessibilidade em sites? O público principal é constituído por estudantes e profissionais com conhecimentos básicos de desenvolvimento web.

O objetivo geral do projeto é desenvolver e avaliar um produto mínimo viável de apoio à identificação e interpretação de problemas de acessibilidade. Os objetivos específicos compreendem organizar requisitos, modelar a solução, implementar a apresentação dos achados, permitir o registro da revisão humana, disponibilizar histórico e relatório e avaliar o funcionamento e a utilidade percebida do sistema. Na versão descrita neste artigo, a execução real das verificações automáticas está integrada ao produto publicado.

O recorte funcional limita cada avaliação a uma página pública. Cadastro, análise de um domínio inteiro, correção automática e painéis avançados não integram o núcleo priorizado. Essa delimitação concentra o desenvolvimento no percurso entre a entrada da URL e a interpretação dos resultados. A contribuição pretendida é organizar esse percurso em português, mantendo visíveis a origem das informações e os limites da avaliação. Não se reivindica a criação de um método inédito de detecção de barreiras.

Neste artigo, o objetivo da etapa é desenvolver, publicar e descrever o MVP que percorre a URL até o relatório, relacionando requisitos, escolhas de interface e evidências técnicas da análise real. São investigadas duas questões complementares: se o fluxo técnico funciona com páginas públicas reais, e qual é a percepção dos respondentes sobre a proposta do AcessoClaro, a partir das informações disponibilizadas no questionário. Trata-se de uma contribuição de projeto e implementação; a investigação de benefícios durante o uso do sistema por participantes integra uma fase posterior.

No Brasil, a PNAD Contínua de 2022 estimou 18,6 milhões de pessoas com deficiência com 2 anos ou mais, 8,9% dessa população (IBGE, 2023), e a Lei Brasileira de Inclusão torna obrigatória a acessibilidade nos sítios mantidos por empresas e órgãos de governo (BRASIL, 2015). A justificativa do desenvolvimento está, portanto, na relevância social do tema e na possibilidade de reunir, em um mesmo registro, informações técnicas e observações humanas que apoiem a decisão sobre o que revisar. A percepção inicial sobre essa proposta foi investigada por questionário, sem utilização do protótipo, sem pressupor que uma interface em português seja suficiente para garantir compreensão ou acessibilidade.

## 2 Referencial teórico

### 2.1 Acessibilidade web e inclusão digital

A acessibilidade web envolve a possibilidade de pessoas com diferentes condições sensoriais, motoras e cognitivas perceberem e utilizarem conteúdos e serviços digitais. Torres, Mazzoni e Alves (2002) discutem o acesso à informação para além da disponibilidade do conteúdo, considerando as condições de interação. A distinção é importante: uma página publicada pode continuar inacessível para quem não consegue operar seus controles ou compreender sua estrutura.

A introdução à acessibilidade da W3C (2026b) relaciona o conceito à percepção, compreensão, navegação e interação das pessoas com deficiência. Recursos como alternativas textuais e acesso pelo teclado permitem diferentes formas de utilização. No AcessoClaro, essa perspectiva orienta a apresentação de problemas de modo compreensível, sem reduzir a acessibilidade a uma pontuação ou ao uso de um único dispositivo.

A W3C (2024a) explica que a acessibilidade depende da articulação entre conteúdo, navegadores, tecnologias assistivas, ferramentas e pessoas. Uma falha em um desses componentes pode comprometer a experiência. Portanto, o sistema proposto funciona como apoio ao desenvolvedor e não como substituto de todos os elementos necessários à inclusão digital.

As WCAG 2.2 oferecem critérios para tornar o conteúdo mais acessível, mas reconhecem que suas recomendações não abrangem todas as necessidades individuais (W3C, 2024d). Em conjunto, essas contribuições fundamentam uma abordagem que combina requisitos técnicos com atenção ao contexto de uso. O projeto adota essa compreensão como orientação, sem declarar que o protótipo já assegura inclusão ou conformidade.

### 2.2 Diretrizes e critérios de acessibilidade

As WCAG 2.2 organizam a acessibilidade segundo quatro princípios: perceptível, operável, compreensível e robusto. Os critérios de sucesso distribuem-se nos níveis A, AA e AAA e permitem estabelecer referências de avaliação (W3C, 2024d). O AcessoClaro utiliza esses princípios para orientar a interface e a revisão de conteúdo; citar a diretriz, porém, não equivale a demonstrar seu atendimento.

A relação entre diretrizes e implementação depende do componente avaliado. A W3C (2024a) distingue o conteúdo web das ferramentas de autoria e dos agentes de usuário. Essa distinção impede atribuir ao verificador de páginas a responsabilidade por toda a experiência. No projeto, o recorte é uma página pública por URL, e o relatório deve informar esse limite.

A visão geral da metodologia WCAG-EM destaca a organização do processo de avaliação de conformidade e a documentação dos achados (W3C, 2026c). Ela é utilizada aqui como referência conceitual para delimitar escopo e registrar evidências, sem afirmar a aplicação integral da metodologia. A seleção e execução dos procedimentos precisam ser documentadas antes de qualquer conclusão técnica.

A seleção de ferramentas deve considerar funcionalidades, tecnologias suportadas e conhecimentos de quem as utiliza (W3C, 2024c). Por essa razão, o projeto prevê apresentar regra, elemento, evidência e orientação do achado. A articulação dessas referências fundamenta critérios verificáveis e relatórios transparentes, em lugar de uma declaração genérica de que o site é acessível.

### 2.3 Avaliação automática e inspeção manual

A avaliação automática consiste na execução de regras implementadas em software. A orientação da W3C (2026a) esclarece que ferramentas não determinam sozinhas o atendimento aos padrões. O resultado deve ser interpretado segundo os testes efetivamente executados, pois ausência de alertas não significa ausência de barreiras.

A W3C (2024c) diferencia ferramentas conforme suas funções e o suporte à avaliação automática ou manual. Para o AcessoClaro, a escolha de um mecanismo precisa considerar o tipo de evidência retornada e sua apresentação ao usuário. No AcessoClaro, a ferramenta adotada é o axe-core, executado no servidor sobre a página carregada; seus achados são apresentados com a regra, o elemento e a orientação correspondente, sem que a quantidade de alertas seja tratada como medida de conformidade.

A participação de usuários pode revelar dificuldades de interação que verificações técnicas isoladas não evidenciam, mas não substitui a avaliação de conformidade (W3C, 2024b). Da mesma forma, a opinião favorável de participantes sobre o AcessoClaro não comprovará a acessibilidade das páginas analisadas. A pesquisa de aceitação e a verificação técnica respondem a perguntas diferentes.

A WCAG-EM oferece uma referência para organizar e registrar uma avaliação de conformidade (W3C, 2026c). Com esse fundamento, o projeto distingue achados automáticos, observações manuais e itens não verificados. O relatório deve permitir reconhecer a origem das informações e registrar limitações, sem confundir demonstração, julgamento humano e evidência técnica.

### 2.4 Usabilidade, experiência do usuário e prototipação

A usabilidade considera a interação necessária para realizar tarefas; a experiência do usuário abrange também a percepção dessa interação. Nielsen (1994) propõe heurísticas como visibilidade do estado do sistema, consistência, prevenção de erros e apoio à recuperação. Esses princípios orientam decisões como informar o andamento de uma análise e apresentar mensagens que expliquem como corrigir uma entrada inválida.

Pernice (2016) explica que a fidelidade de um protótipo deve corresponder ao que se pretende examinar. Uma interface navegável permite experimentar o fluxo de ações, embora possa não conter o processamento do produto definitivo. Assim, as primeiras versões do AcessoClaro utilizaram resultados demonstrativos para validar o percurso entre URL, achados, inspeção manual e relatório antes da integração da análise real.

Moran (2019) descreve testes de usabilidade como observação de participantes realizando tarefas. Esse procedimento não se confunde com perguntar se alguém gostou do produto. No presente trabalho, o instrumento utilizado foi um questionário quantitativo de percepção da proposta, sem experiência de uso do protótipo. A coleta não constitui teste de usabilidade nem aplicação da escala SUS.

A W3C (2024b) evidencia a importância de envolver usuários na avaliação e considerar suas diferentes experiências. Essas contribuições orientam o sistema e delimitam a interpretação da pesquisa: respostas sobre clareza, utilidade e intenção de uso representam percepção dos participantes, não validação integral de acessibilidade ou desempenho técnico.

### 2.5 Sistemas semelhantes

Existem ferramentas consolidadas de apoio à avaliação de acessibilidade, e três delas foram analisadas para posicionar o AcessoClaro. O WAVE, mantido pela WebAIM, apresenta a própria página avaliada com ícones e indicadores incorporados, que distinguem erros, alertas e recursos de acessibilidade, e está disponível como ferramenta on-line, extensões de navegador e API. A própria documentação adverte que a ausência de erros não significa que a página seja acessível (WEBAIM, 2026).

O Lighthouse, ferramenta do Google integrada ao Chrome, calcula uma pontuação de acessibilidade como média ponderada de auditorias que passam ou falham por inteiro, com pesos baseados nas avaliações de impacto do axe; as verificações manuais são listadas à parte e não afetam a pontuação (GOOGLE, 2025). O ASES, Avaliador e Simulador de Acessibilidade de Sítios, foi disponibilizado em 2007 pelo Governo Federal em parceria com a OSCIP Acessibilidade Brasil, como software livre, e avalia páginas segundo o eMAG e as WCAG, além de oferecer simuladores de leitor de tela e de baixa visão (SERPRO, 2007). [CONFERIR: se o ASES ainda está disponível para uso em 2026.]

O Quadro 1 resume a comparação. O diferencial pretendido pelo AcessoClaro não é detectar mais problemas do que essas ferramentas, pois ele também depende de um motor automático, mas reunir em português, em um único registro, os achados automáticos, a inspeção manual guiada e um relatório que explicita os limites da avaliação.

Quadro 1 - Comparação entre o AcessoClaro e sistemas semelhantes

| Característica | WAVE | Lighthouse | ASES | AcessoClaro |
|---|---|---|---|---|
| Responsável | WebAIM | Google | Governo Federal e Acessibilidade Brasil | Autores deste trabalho |
| Forma de uso | Site, extensões e API | Chrome DevTools e linha de comando | Software para Windows e Linux | Aplicação web |
| Referência de avaliação | WCAG | Regras do axe | eMAG e WCAG | WCAG, por meio do axe-core |
| Apresentação dos resultados | Ícones sobre a própria página | Pontuação de 0 a 100 e lista de auditorias | Relatório por recomendação e simuladores | Achados com impacto, orientação e relatório |
| Inspeção manual | Apoia a interpretação humana | Itens manuais fora da pontuação | Não descrita na fonte consultada | Checklist guiado integrado ao relatório |
| Idioma da interface | Inglês | Vários idiomas | Português | Português |

Fonte: elaborado por Eduardo Victor da Silva Costa e Tcharllyson Coelho França (2026), com base em WebAIM (2026), Google (2025) e Serpro (2007).

### 2.6 Acessibilidade digital e Objetivos de Desenvolvimento Sustentável

A Agenda 2030 da Organização das Nações Unidas estabelece 17 Objetivos de Desenvolvimento Sustentável (ODS) e explicita, em diversas metas, a inclusão das pessoas com deficiência (NAÇÕES UNIDAS, 2015). O ODS 10, Redução das Desigualdades, propõe na meta 10.2 empoderar e promover a inclusão social, econômica e política de todos, independentemente de deficiência, entre outras condições (IPEA, 2019). Barreiras em sítios e serviços digitais limitam essa inclusão, pois impedem o acesso autônomo a informações e serviços.

O AcessoClaro também se relaciona ao ODS 4, Educação de Qualidade, cuja meta 4.5 trata da igualdade de acesso à educação para pessoas com deficiência, e ao ODS 8, Trabalho Decente e Crescimento Econômico, cuja meta 8.5 inclui o emprego pleno e produtivo dessas pessoas (NAÇÕES UNIDAS, 2015). Plataformas de ensino, processos seletivos e serviços de trabalho ocorrem cada vez mais na web, e a identificação de barreiras nessas páginas contribui para que esses direitos não sejam limitados pela interface. A contribuição do sistema é indireta: ele apoia desenvolvedores na correção de páginas, mas não garante por si a inclusão.

## 3 Metodologia

### 3.1 Classificação da pesquisa

O trabalho é de natureza aplicada, voltado ao desenvolvimento de uma solução tecnológica. Segundo Lakatos e Marconi (2021), a pesquisa bibliográfica abrange a bibliografia já publicada sobre o tema, enquanto a pesquisa documental recorre a fontes como documentos e registros; o questionário, por sua vez, é um instrumento de coleta formado por perguntas respondidas por escrito, sem a presença do pesquisador. A pesquisa de percepção da proposta adotou abordagem quantitativa e objetivo descritivo, mediante questionário eletrônico. A pesquisa bibliográfica e a análise documental subsidiam a fundamentação e a especificação do sistema. A questão discursiva forneceu sugestões complementares à análise quantitativa. Os testes técnicos do sistema, realizados com páginas públicas e entradas controladas, integram o desenvolvimento e não compõem a amostra de respondentes.

A unidade de análise foi cada registro de resposta ao questionário. A amostra disponível contém 18 registros completos nas questões objetivas. Não houve utilização do protótipo pelos participantes, conforme informação da equipe. Portanto, o levantamento descreve opiniões sobre a proposta e não o desempenho do sistema ou sua usabilidade. O arquivo não permite comprovar a idade, a formação ou a identidade dos respondentes, nem estabelecer representatividade estatística.

### 3.2 Aplicação da pesquisa

O instrumento foi disponibilizado no Google Forms com o título Questionário de Aceitação do Projeto - MVP. A análise utilizou a exportação CSV fornecida pela equipe, contendo 18 registros entre 15 e 21 de setembro de 2026, conforme os carimbos de data e hora do formulário. A equipe informou que os participantes responderam somente ao questionário, sem utilizar o protótipo. Não se presume apresentação orientada, realização de tarefas ou experiência prévia com o sistema.

O instrumento contém quatro afirmações objetivas sobre utilidade da proposta, adequação das funcionalidades, clareza das informações e intenção de uso ou recomendação. As alternativas seguem uma escala de cinco pontos: discordo totalmente (1), discordo parcialmente (2), nem concordo nem discordo (3), concordo parcialmente (4) e concordo totalmente (5). A quinta pergunta solicita sugestões de melhoria em formato discursivo.

Os 18 registros possuem respostas nas quatro afirmações objetivas e foram mantidos na análise. Na questão discursiva, 15 registros estão vazios e três contêm texto. As respostas originais não foram alteradas ou completadas. O CSV não contém nomes ou e-mails e não permite confirmar se cada registro corresponde a uma pessoa distinta. Padrões iguais nas alternativas não foram considerados prova de duplicidade nem motivo para exclusão.

Foram calculadas frequências absolutas e percentuais por alternativa, com denominador de 18 para cada questão objetiva. A concordância corresponde à soma das alternativas 4 e 5. Os percentuais foram arredondados para uma casa decimal. As respostas abertas foram examinadas separadamente, distinguindo sugestões concretas de manifestações sem propostas de melhoria.

A análise desta versão foi delimitada aos 18 registros fornecidos. Esse quantitativo é inferior ao mínimo de 20 solicitado na orientação acadêmica. A diferença é explicitada, sem acréscimo de respostas fictícias ou suposição de dispensa da exigência. A aceitação dessa amostra para a entrega deverá ser confirmada com a orientadora.

As afirmações sobre funcionalidades e clareza dos resultados pressupõem conhecimento do sistema que não foi demonstrado pela coleta. Suas respostas são apresentadas integralmente, mas interpretadas como percepção declarada diante do questionário, e não como comprovação de qualidade funcional ou clareza dos relatórios em uso. O instrumento não equivale à escala SUS nem a uma avaliação de conformidade de acessibilidade.

### 3.3 Metodologia de desenvolvimento

O desenvolvimento partiu do pré-projeto, dos slides de requisitos e do documento orientador de acessibilidade e UX. Esses materiais foram utilizados para delimitar o MVP e organizar o percurso de URL, análise, inspeção manual e relatório. A modelagem UML precedeu a implementação da interface. Não houve levantamento de requisitos por entrevistas nesta etapa.

Adotou-se um processo incremental com práticas ágeis: Pressman e Maxim (2021) descrevem o desenvolvimento incremental como a entrega de versões funcionais sucessivas, e o AcessoClaro evoluiu de um protótipo com dados demonstrativos para um MVP com análise real. O Kanban foi proposto para acompanhar tarefas desde a preparação até revisão, teste e conclusão. Git e GitHub são utilizados para versionamento. O repositório contém orientações de colaboração e uma verificação automatizada de compilação e testes. A existência desses arquivos não é tomada como comprovação de revisão por pares ou de aplicação contínua de todas as práticas propostas.

A validação é organizada em três níveis: inspeção do código e testes automatizados em relação aos requisitos; testes funcionais da análise real e da interface; e avaliação de uso com participantes. Esta última ainda não foi realizada; a pesquisa por questionário avalia somente a percepção da proposta. No primeiro nível, a compilação e quatro testes da interface foram aprovados em 5 de outubro de 2026 na revisão 48c8adb, e os sete testes automatizados da API, que verificam contrato, CORS e bloqueio de destinos, foram aprovados em 2 de dezembro de 2026 com Node.js 22. No segundo nível, a API publicada foi executada com páginas públicas e entradas inválidas, conforme a seção 4.1. Esses testes não substituem avaliação completa de acessibilidade da própria interface.

Sommerville (2021) distingue verificação, que confere se o software atende à especificação, de validação, que confere se ele atende às necessidades dos usuários, e lembra que testes podem mostrar a presença de defeitos, mas não sua ausência. Por isso, os testes técnicos deste trabalho são tratados como verificação, e a avaliação com participantes, como validação. Para cada teste, registram-se o resultado esperado, o obtido, o ambiente, a versão e a evidência; defeitos encontrados devem ser corrigidos e os casos afetados repetidos. [CONFERIR: confirmar se o aviso de falha de armazenamento local, identificado na versão anterior, foi corrigido na versão publicada.]

### 3.4 Arquitetura e requisitos funcionais

A arquitetura atual, representada na Figura 1, separa front-end e back-end. O front-end, em React e publicado na Vercel, controla as telas, o estado da avaliação, o checklist manual, o histórico no localStorage e o relatório impresso pelo navegador. O back-end é uma API em Node.js e Express, publicada no Render, que recebe a URL, valida o destino, abre a página com Playwright em um navegador Chromium sem interface gráfica e executa o axe-core. A resposta retorna em formato JSON com os achados, a quantidade de regras aprovadas e inconclusivas e os tempos de cada etapa.

@DIAGRAMA|arquitetura|Figura 1 - Arquitetura implementada no AcessoClaro

A API aplica controles antes e durante a análise: aceita somente HTTP e HTTPS nas portas 80 e 443, recusa credenciais na URL, resolve o nome do domínio e bloqueia endereços locais, privados e reservados, revalida cada requisição feita pela página e o endereço final após redirecionamentos, limita o tamanho da requisição, restringe as origens autorizadas por CORS e processa uma análise por vez. Quando a interface não está configurada com o endereço da API, ela mantém um modo de demonstração identificado como simulação. Não há banco de dados remoto nem contas de usuário nesta versão.

O Quadro 2 apresenta os requisitos funcionais do AcessoClaro e sua situação na versão documentada. A classificação decorre da inspeção da implementação e não representa aprovação integral por testes.

Quadro 2 - Requisitos funcionais e situação atual

| Requisito | Situação | Evidência e limite |
|---|---|---|
| RF01 Informar URL | Implementado | Campo e envio na tela inicial |
| RF02 Validar URL | Implementado | Formato no cliente; protocolo, porta, credenciais e rede no servidor |
| RF03 Carregar página | Implementado | Playwright abre a página pública; páginas que bloqueiam robôs retornam erro |
| RF04 Executar axe-core | Implementado | axe-core 4.14.0 na API publicada |
| RF05 Exibir achados | Implementado | Impacto, regra, elemento, evidência, orientação e ocorrências |
| RF06 Inspeção manual | Implementado localmente | Checklist com respostas e observações [CONFERIR: número de itens na versão atual] |
| RF07 Salvar e recuperar | Implementado com limitação | Histórico no navegador, sem sincronização |
| RF08 Relatório | Implementado no navegador | Visualização e impressão; salvar em PDF depende do navegador |

Fonte: elaborado por Eduardo Victor da Silva Costa e Tcharllyson Coelho França (2026).

### 3.5 Requisitos não funcionais

Conforme Sommerville (2021), requisitos funcionais descrevem serviços que o sistema deve fornecer, enquanto requisitos não funcionais estabelecem restrições e propriedades de qualidade, como desempenho, segurança e confiabilidade. Os requisitos não funcionais do AcessoClaro estabelecem condições de qualidade e restrições técnicas. O Quadro 3 apresenta os critérios e as verificações previstas. Os resultados já obtidos para desempenho e bloqueio de destinos são discutidos na seção 4.1; os demais critérios permanecem como metas.

Quadro 3 - Requisitos não funcionais e verificações previstas

| ID e requisito | Critério ou condição | Verificação prevista |
|---|---|---|
| RNF01 Desempenho | Até 60 s para página pública com até 1.500 elementos DOM e 5 MB após carregamento inicial, em ambiente documentado | Medir a execução real nas condições do pré-projeto |
| RNF02 Responsividade e acessibilidade | Preservar conteúdo e ações em tela estreita e ampliação | Percorrer tarefas em 320 CSS px e zoom de 200% |
| RNF03 WCAG 2.2 AA | Orientar a interface pelos critérios aplicáveis, sem declarar conformidade antecipada | Avaliação automática e manual documentada |
| RNF04 Página pública HTTP/HTTPS | Restringir protocolos e acesso a páginas sem autenticação | Testes de entrada executados na API publicada |
| RNF05 Bloqueio de redes privadas | Impedir destinos locais, privados e reservados, inclusive em redirecionamentos | Casos controlados de validação de destinos |
| RNF06 Limites de recursos | Definir limites de tempo, tamanho e concorrência | Uma análise por vez e corpo de até 4 KB; testes de interrupção pendentes |
| RNF07 Compatibilidade | Operar em navegadores modernos definidos no plano de testes | Registrar navegador, versão e resultado por fluxo |
| RNF08 Manutenibilidade | Código versionado, testável e com responsabilidades organizadas | Revisar estrutura, testes e histórico de mudanças |

Fonte: elaborado por Eduardo Victor da Silva Costa e Tcharllyson Coelho França (2026).

### 3.6 Regras de negócio

O Quadro 4 define as regras que delimitam cada avaliação, o tratamento dos resultados e a apresentação das limitações. As regras de acesso à rede são aplicadas pela API, enquanto as regras de inspeção parcial e de identificação de simulações são aplicadas pela interface.

Quadro 4 - Regras de negócio do projeto

| ID | Regra | Aplicação nesta etapa |
|---|---|---|
| RN01 | Uma avaliação corresponde a uma página por URL | Não representa varredura do site inteiro |
| RN02 | Aceitar somente HTTP ou HTTPS | Validação no cliente e na API |
| RN03 | Bloquear endereços locais, privados e reservados | Aplicada pela API após resolução do domínio |
| RN04 | Revalidar o destino após cada redirecionamento | Requisições da página e URL final verificadas |
| RN05 | Encerrar ao exceder tempo ou recursos | Tempo máximo de navegação e de análise na API |
| RN06 | Exibir impacto, evidência e orientação do achado | Dados retornados pelo axe-core |
| RN07 | Distinguir achados automáticos e registros manuais | Origem explícita nas telas e no relatório |
| RN08 | Relatório não representa certificação | Aviso obrigatório no fluxo |
| RN09 | Explicar avaliações incompletas | Mensagem de erro da API, como status HTTP recusado |
| RN10 | Permitir inspeção parcial e relatório com pendências | Itens sem revisão aparecem como Não verificado |
| RN11 | Identificar resultados simulados | Modo de demonstração separado da análise real |
| RN12 | Histórico limitado ao navegador e à origem | Sem conta ou sincronização remota |

Fonte: elaborado por Eduardo Victor da Silva Costa e Tcharllyson Coelho França (2026).

### 3.7 Diagramas

A Figura 2 apresenta as ações disponíveis ao usuário do AcessoClaro. A Figura 3 representa o fluxo principal da análise real e o tratamento de entradas recusadas. A Figura 4 identifica os componentes e suas dependências. Cadastro e perfis administrativos estão fora do escopo.

@DIAGRAMA|casos|Figura 2 - Casos de uso do AcessoClaro

O ator Usuário representa estudantes e desenvolvedores que conduzem a avaliação. Esses públicos desempenham o mesmo papel funcional, razão pela qual são representados por um único ator. O sistema não possui funções administrativas ou permissões distintas que justifiquem outro papel neste recorte. A análise automática é realizada pela API, representada como sistema externo à interface. A inspeção manual e a consulta do relatório podem ocorrer sem preenchimento completo do checklist.

@DIAGRAMA|atividade|Figura 3 - Atividade principal da análise real

A Figura 3 distingue a validação de formato feita na interface da validação de rede feita na API. Quando o destino é recusado ou a página responde com erro, a avaliação é registrada com o motivo da falha. O relatório pode reunir uma inspeção parcial.

@DIAGRAMA|componentes|Figura 4 - Componentes e dependências do AcessoClaro

As setas da Figura 4 indicam dependências de uso. A interface utiliza o armazenamento e a impressão do navegador e consulta a API de análise; a API depende do validador de destinos, do Playwright e do axe-core. A decomposição é lógica e não afirma que cada tela está implementada em um arquivo separado.

### 3.8 Cronograma

O Quadro 5 apresenta as etapas do projeto conforme o cronograma da disciplina e a situação de cada uma nesta versão. As datas da entrega final e da banca deverão ser confirmadas com a orientadora.

Quadro 5 - Etapas do projeto e situação

| Período | Atividade | Situação |
|---|---|---|
| Agosto de 2026 | Ideação, pré-projeto, requisitos e sistemas semelhantes | Concluída |
| Setembro de 2026 | Modelagem UML, protótipo de interface e questionário de percepção | Concluída; 18 registros |
| Outubro de 2026 | Escrita do artigo, back-end funcional e pré-banca | Concluída |
| Novembro de 2026 | Publicação da API e integração da análise real | Concluída [CONFERIR: mês exato da publicação no Render] |
| Dezembro de 2026 | Testes técnicos, revisão do artigo e preparação da banca | Em andamento |
| A definir | Avaliação de uso com participantes | Pendente |

Fonte: elaborado por Eduardo Victor da Silva Costa e Tcharllyson Coelho França (2026).

Uma futura avaliação com utilização do sistema deverá adotar um protocolo próprio e registrar a versão avaliada, sem misturar seus resultados com as opiniões coletadas apenas pelo formulário.

### 3.9 Ferramentas utilizadas

O Quadro 6 apresenta os recursos empregados e sua situação. O Google Forms foi utilizado para coletar as respostas analisadas na seção 4.

Quadro 6 - Ferramentas e finalidade no projeto

| Recurso | Finalidade | Situação |
|---|---|---|
| React 19.2.0, HTML, CSS e arquivos TSX | Interface, estados e apresentação | Utilizados |
| Vite 6.4.2, Node.js 22 e npm | Desenvolvimento, compilação e testes | Utilizados |
| Express 5.3.0 | API de análise | Utilizado e publicado |
| Playwright 1.64.1 e axe-core 4.14.0 | Abertura da página e verificações automáticas | Utilizados na API |
| ipaddr.js e DNS do Node.js | Bloqueio de redes privadas e reservadas | Utilizados na API |
| node:test e Supertest | Testes automatizados da API | Sete testes aprovados |
| localStorage e impressão do navegador | Histórico local e saída do relatório | Utilizados com limitações |
| Git e GitHub | Versionamento e verificações automatizadas | Repositório existente |
| Vercel e Render | Publicação do front-end e da API | Utilizados |
| Google Forms | Questionário de aceitação | Coleta exportada com 18 registros |
| PostgreSQL | Possível persistência remota | Não adotado nesta versão |

Fonte: elaborado por Eduardo Victor da Silva Costa e Tcharllyson Coelho França (2026).

React organiza a interface e seu estado, enquanto HTML e CSS estruturam e apresentam o conteúdo. O Vite apoia o ambiente de desenvolvimento e a compilação. Na versão descrita, os componentes de tela consomem os dados retornados pela API de análise.

O armazenamento local mantém o histórico no navegador e na origem em que a aplicação é aberta, sem compartilhamento entre dispositivos. A impressão do navegador permite apresentar o relatório. Git e GitHub apoiam o controle de versões; a Vercel distribui os arquivos da interface e o Render executa a API. O Google Forms foi o meio de coleta da pesquisa quantitativa de percepção da proposta.

No back-end, Node.js e Express recebem as solicitações e coordenam a execução da análise. O Playwright carrega a página em ambiente controlado, com downloads e service workers desativados, e o axe-core executa as verificações automatizadas. A resposta retorna à interface como dados estruturados, convertidos para português na apresentação dos níveis de impacto.

O servidor valida destinos de rede, bloqueia endereços internos e limita tempo e concorrência antes de executar solicitações externas. PostgreSQL permanece uma possibilidade de persistência futura, não uma dependência instalada. Sua adoção dependerá da necessidade de histórico remoto e da definição de acesso aos dados, incluindo os cuidados exigidos pela Lei Geral de Proteção de Dados quando houver contas de usuários.

### 3.10 Segurança da informação e proteção de dados pessoais

Um sistema que abre páginas indicadas pelo usuário está exposto à falsificação de requisição do lado do servidor (Server-Side Request Forgery, SSRF), em que um atacante usa o servidor para acessar endereços internos ou serviços de nuvem. A OWASP recomenda, quando a aplicação precisa acessar URLs externas arbitrárias, aceitar somente HTTP e HTTPS, resolver o nome do domínio e verificar se todos os endereços obtidos são públicos, revalidar redirecionamentos e isolar a rede do servidor (OWASP, 2026). O Quadro 7 relaciona as ameaças consideradas aos controles implementados na API.

Quadro 7 - Ameaças, controles implementados e limitações

| Ameaça | Controle implementado | Limitação conhecida |
|---|---|---|
| Acesso a endereços internos (SSRF) | Resolução de DNS e bloqueio de faixas locais, privadas e reservadas, inclusive IPv6 mapeado | A verificação de DNS ocorre antes da navegação; não há isolamento de rede contra DNS rebinding |
| Redirecionamento para rede interna | Revalidação de cada requisição feita pela página e da URL final | Depende da mesma verificação de DNS |
| Protocolos e portas inesperados | Somente HTTP e HTTPS, portas 80 e 443, sem credenciais na URL | Não se aplica |
| Uso abusivo da API | Uma análise por vez, tempo máximo e corpo de requisição de até 4 KB | Não há autenticação nem limite por endereço de origem |
| Chamadas de outros sites | CORS restrito à origem da interface publicada | CORS não impede chamadas feitas fora do navegador |
| Conteúdo hostil da página analisada | Navegador sem interface, downloads e service workers desativados, contexto descartado após cada análise | O navegador executa os scripts da página analisada |

Fonte: elaborado por Eduardo Victor da Silva Costa e Tcharllyson Coelho França (2026), com base no código da API e em OWASP (2026).

Quanto à proteção de dados, a Lei Geral de Proteção de Dados Pessoais (LGPD) define dado pessoal como "informação relacionada a pessoa natural identificada ou identificável" (BRASIL, 2018, art. 5º, I) e estabelece, entre seus princípios, a necessidade, que limita o tratamento ao mínimo necessário, e a segurança, que exige medidas técnicas e administrativas de proteção (BRASIL, 2018, art. 6º, III e VII). O AcessoClaro foi projetado segundo o princípio da necessidade: não há cadastro, login ou formulário de dados pessoais, a API recebe somente a URL a ser analisada e não grava a URL nem o resultado em banco de dados.

O histórico das avaliações e as respostas do checklist ficam no armazenamento local do navegador do próprio usuário e não são enviados ao servidor. Ainda assim, há pontos de atenção: uma URL pode conter dados pessoais em seus parâmetros, por isso a interface orienta a não inserir informações sensíveis, e as plataformas de hospedagem podem registrar dados técnicos de acesso, como o endereço IP, em seus registros de operação. [CONFERIR: período de retenção dos registros de acesso no Vercel e no Render.] Caso o sistema passe a oferecer contas e histórico remoto, será necessário definir a base legal do tratamento, publicar uma política de privacidade e aplicar controles de autenticação e acesso aos dados.

### 3.11 Análise de viabilidade

A viabilidade do AcessoClaro foi analisada em quatro dimensões, resumidas no Quadro 8: técnica, econômica, operacional e legal.

Quadro 8 - Análise de viabilidade do AcessoClaro

| Dimensão | Evidência | Restrição |
|---|---|---|
| Técnica | Fluxo real testado com axe-core 4.14.0 em páginas públicas; sete testes automatizados da API aprovados | Sites que bloqueiam acessos automatizados não podem ser analisados |
| Econômica | Ferramentas de código aberto e planos gratuitos de hospedagem: Vercel Hobby e instância gratuita do Render, com 750 horas mensais | A instância gratuita do Render hiberna após 15 minutos sem acesso e leva cerca de um minuto para voltar; uso em produção exige plano pago |
| Operacional | Aplicação web em português, sem instalação nem cadastro | Uma análise por vez; análises longas, como a do gov.br, aproximam-se do limite de 60 segundos |
| Legal | Atende a uma demanda criada pela Lei Brasileira de Inclusão; tratamento mínimo de dados pessoais; dependências com licenças permissivas (React e Express sob MIT, Playwright sob Apache 2.0 e axe-core sob MPL 2.0) | Uso comercial exige revisar os termos dos planos de hospedagem |

Fonte: elaborado por Eduardo Victor da Silva Costa e Tcharllyson Coelho França (2026), com base em Render (2026) e Vercel (2026).

A análise indica que o MVP é viável como ferramenta acadêmica e de demonstração com custo de hospedagem nulo. A documentação do Render informa que instâncias gratuitas não devem ser usadas para aplicações de produção (RENDER, 2026); portanto, a oferta do serviço a um público maior dependeria de uma instância paga, de limites de uso por usuário e de monitoramento. A principal restrição técnica não é financeira: parte dos sites recusa acessos automatizados, o que limita o alcance de qualquer ferramenta desse tipo.

## 4 Resultados e discussão

### 4.1 Funcionamento da análise automática real

A análise real foi executada em 2 de dezembro de 2026 pela API publicada, a partir da origem da interface publicada, com uma execução por página. Foram escolhidas páginas públicas de natureza diferente: uma página de exemplo mínima, o portal do Governo Federal, um verbete da Wikipédia em português, duas páginas de demonstração da W3C e o site institucional da FAMETRO. O Quadro 9 apresenta os resultados.

Quadro 9 - Execuções da análise automática real (2 de dezembro de 2026)

| Página | Resultado | Achados do axe-core | Aprovadas e inconclusivas | Tempo total |
|---|---|---|---|---|
| example.com | Concluída | 3 regras, 9 ocorrências; todas de impacto moderado (região, título de nível 1 e região principal) | 10 aprovadas; 1 inconclusiva | 6,3 s |
| gov.br/pt-br | Concluída | 7 regras, 13 ocorrências; 1 crítica (botão sem nome), 1 séria (nome acessível diferente do rótulo), 4 moderadas e 1 leve (texto alternativo redundante em 6 imagens) | 49 aprovadas; 2 inconclusivas | 58,9 s |
| pt.wikipedia.org, verbete Acessibilidade web | Concluída | 3 regras, 7 ocorrências; 2 sérias (contraste de cor e nome acessível diferente do rótulo) e 1 leve (papel ARIA não permitido) | 53 aprovadas; 4 inconclusivas | 25,3 s |
| w3.org, demonstração BAD (antes e depois) | Recusada pela página | Não analisada: a página respondeu com status HTTP 403 | Não se aplica | 1,4 a 2,5 s |
| fametro.edu.br | Recusada pela página | Não analisada: a página respondeu com status HTTP 403 | Não se aplica | 1,3 s |

Fonte: elaborado por Eduardo Victor da Silva Costa e Tcharllyson Coelho França (2026), a partir das respostas da API do AcessoClaro.

O fluxo técnico funcionou nas três páginas que permitiram o acesso: a API abriu a página, executou o axe-core 4.14.0 e devolveu achados com impacto, regra, elemento e orientação. A maior parte do tempo foi consumida pela execução das regras; no portal gov.br, o axe-core levou 48,2 dos 58,9 segundos, valor próximo ao limite de 60 segundos definido no RNF01. Como houve uma execução por página, os tempos ilustram a ordem de grandeza e não constituem medida estatística de desempenho.

Três páginas responderam com o status HTTP 403, o que indica bloqueio de acessos automatizados pelo próprio site. Nesses casos, o sistema não inventou resultados e exibiu o motivo da falha, conforme a RN09. Essa situação é uma limitação relevante da abordagem, pois parte dos sites institucionais pode recusar a análise automática.

O Quadro 10 apresenta os testes de entradas que deveriam ser recusadas pela API.

Quadro 10 - Testes de entradas recusadas pela API

| Entrada | Regra verificada | Resultado obtido |
|---|---|---|
| http://127.0.0.1 | RN03, endereço local | Recusada: endereço de rede privada ou reservada |
| http://192.168.0.1 | RN03, rede privada | Recusada: endereço de rede privada ou reservada |
| ftp://example.com | RN02, protocolo | Recusada: apenas HTTP e HTTPS |
| https://example.com:8080 | RNF04, porta não padrão | Recusada: apenas portas 80 e 443 |

Fonte: elaborado por Eduardo Victor da Silva Costa e Tcharllyson Coelho França (2026).

Todas as entradas foram recusadas em menos de um segundo, antes da abertura de qualquer página. Os sete testes automatizados da API também foram aprovados, cobrindo o contrato de resposta, as origens permitidas e o bloqueio de destinos, inclusive quando apenas uma das resoluções de nome aponta para rede privada. Esses resultados indicam que os controles de segurança previstos foram implementados, sem constituir auditoria de segurança completa.

Os achados do Quadro 9 não significam que as páginas analisadas sejam acessíveis ou inacessíveis. Conforme a W3C (2026a), ferramentas automáticas cobrem apenas parte dos critérios, e a ausência de alertas não comprova conformidade. Por isso, o relatório do AcessoClaro mantém a inspeção manual e os itens inconclusivos como parte da avaliação.

### 4.2 Respostas às questões objetivas

Os 18 registros apresentaram respostas válidas nas quatro questões objetivas. O Quadro 11 apresenta a distribuição completa por alternativa. Em cada questão, 17 respostas correspondem à concordância parcial ou total, equivalentes a 94,4% dos registros. Uma resposta por questão foi neutra, equivalente a 5,6%. Não houve marcações de discordância.

Quadro 11 - Distribuição das respostas objetivas (n = 18 por questão)

| Questão | Distribuição por alternativa | Concordância (4 e 5) |
|---|---|---|
| Q1 - Utilidade da proposta | 1: 0; 2: 0; 3: 1 (5,6%); 4: 2 (11,1%); 5: 15 (83,3%) | 17 de 18 (94,4%) |
| Q2 - Adequação das funcionalidades | 1: 0; 2: 0; 3: 1 (5,6%); 4: 3 (16,7%); 5: 14 (77,8%) | 17 de 18 (94,4%) |
| Q3 - Clareza das informações e resultados | 1: 0; 2: 0; 3: 1 (5,6%); 4: 3 (16,7%); 5: 14 (77,8%) | 17 de 18 (94,4%) |
| Q4 - Intenção de uso ou recomendação | 1: 0; 2: 0; 3: 1 (5,6%); 4: 2 (11,1%); 5: 15 (83,3%) | 17 de 18 (94,4%) |

Fonte: elaborado por Eduardo Victor da Silva Costa e Tcharllyson Coelho França (2026), a partir do CSV do Questionário de Aceitação do Projeto - MVP.

Legenda: 1 = discordo totalmente; 2 = discordo parcialmente; 3 = nem concordo nem discordo; 4 = concordo parcialmente; 5 = concordo totalmente. Pequenas diferenças na soma dos percentuais decorrem do arredondamento. Os 94,4% representam concordância por questão, não um índice validado de aprovação técnica do sistema.

A distribuição indica opiniões favoráveis à proposta entre os registros recebidos. A utilidade e a intenção de uso ou recomendação tiveram 15 marcações de concordância total. Nas questões sobre funcionalidades e clareza, foram 14. Como não houve uso do protótipo, esses números não permitem concluir que as tarefas são fáceis, que os relatórios são compreendidos durante o uso ou que a ferramenta detecta corretamente problemas de acessibilidade.

### 4.3 Sugestões discursivas

A questão aberta recebeu três preenchimentos, equivalentes a 16,7% dos registros. Dois deles não apresentaram sugestões concretas. Um registro sugeriu relatórios em PDF com recomendações e exemplos de código, além de verificações automáticas baseadas nas WCAG nos níveis A, AA e AAA. Os demais 15 registros, equivalentes a 83,3%, estavam vazios. Ausência de comentário não foi interpretada como satisfação ou ausência de problemas.

As sugestões apontam possibilidades de evolução do projeto, mas representam apenas um registro e não uma prioridade consensual da amostra. A versão atual já apresenta orientações de correção por regra e permite salvar o relatório em PDF pela impressão do navegador; sua adequação ainda deve ser examinada em testes com usuários. A menção aos níveis A, AA e AAA não autoriza afirmar que verificações automáticas garantiriam conformidade integral, nem amplia automaticamente o escopo do MVP.

### 4.4 Avaliação de usabilidade com a escala SUS

[PREENCHER: esta seção será completada com os dados da avaliação de usabilidade em andamento. Os itens entre colchetes indicam o que deve ser informado.]

A usabilidade do AcessoClaro foi avaliada com a System Usability Scale (SUS), questionário de dez afirmações respondidas em escala de cinco pontos, proposto por Brooke (1996). Diferentemente do questionário de percepção da seção 4.2, os participantes utilizaram o sistema antes de responder. [PREENCHER: data da aplicação, versão do sistema avaliada, número de participantes, perfil (estudantes, desenvolvedores ou outros), forma de recrutamento e tarefas realizadas, por exemplo: avaliar uma URL, consultar os achados, preencher o checklist e gerar o relatório.]

Para cada participante, a pontuação foi calculada conforme Brooke (1996): nas afirmações ímpares, subtrai-se 1 da resposta; nas pares, subtrai-se a resposta de 5; a soma é multiplicada por 2,5, resultando em um valor de 0 a 100. A pontuação SUS não é um percentual.

Quadro 12 - Resultados da escala SUS

| Indicador | Valor |
|---|---|
| Número de participantes | [PREENCHER] |
| Média da pontuação SUS | [PREENCHER] |
| Desvio padrão | [PREENCHER] |
| Menor e maior pontuação | [PREENCHER] |
| Tarefas concluídas sem ajuda | [PREENCHER] |

Fonte: elaborado por Eduardo Victor da Silva Costa e Tcharllyson Coelho França (2026), a partir da aplicação da SUS.

[PREENCHER: interpretação da média, comparando-a com a referência usual de 68 pontos indicada na literatura sobre a SUS (citar a fonte utilizada), e principais dificuldades observadas durante as tarefas. Ao concluir esta seção, atualizar as frases que afirmam que a SUS não foi aplicada nas seções 2.4, 3.2, 3.3, 4.5 e 5.]

### 4.5 Limitações e alcance dos resultados

Os testes técnicos usaram poucas páginas e uma execução por página, sem comparação com avaliação manual especializada; portanto, não medem a precisão de detecção. Na pesquisa de percepção, a amostra foi limitada a 18 registros, sem informações suficientes para caracterizar os respondentes ou verificar sua unicidade. O mínimo acadêmico de 20 respostas não foi alcançado. Além disso, os participantes não utilizaram o protótipo, e o grau de compreensão da proposta antes do preenchimento não foi medido. A redação das questões sobre funcionalidades e resultados limita sua validade como evidência de avaliação do produto.

Consequentemente, os resultados demonstram o funcionamento técnico do fluxo e descrevem a percepção inicial diante do questionário. Não demonstram usabilidade, precisão de detecção ou conformidade com as WCAG. A distinção entre opinião e observação de tarefas está alinhada à discussão de testes de usabilidade apresentada por Moran (2019), enquanto os limites da automação são discutidos pela W3C (2026a). A continuidade do projeto requer testes técnicos e avaliação de uso planejada separadamente.

## 5 Considerações finais

O AcessoClaro alcançou o objetivo da etapa ao reunir, em um sistema publicado, o percurso entre entrada da URL, análise automática real, inspeção manual, histórico e relatório. A API executa o axe-core sobre páginas públicas e aplica controles de segurança que recusam destinos locais, privados e reservados. Nos testes realizados, a análise foi concluída em três páginas públicas, com tempos de 6,3 a 58,9 segundos, e três páginas recusaram o acesso automatizado, situação que o sistema informou sem produzir resultados fictícios.

A pesquisa por questionário identificou concordância parcial ou total em 17 dos 18 registros em cada uma das quatro afirmações. Esses dados sinalizam receptividade à proposta no grupo analisado, sem comprovar benefícios durante o uso do sistema, pois os respondentes não utilizaram o AcessoClaro.

Como trabalhos futuros, recomenda-se realizar avaliação de uso com participantes, preferencialmente com tarefas observadas e a escala SUS; ampliar o número de páginas analisadas e comparar os achados com inspeção manual especializada; medir o desempenho com repetições; e avaliar persistência remota com autenticação e cuidados de proteção de dados. A aceitação da amostra de 18 registros para esta entrega deverá ser confirmada com a orientadora. Ao facilitar a identificação de barreiras digitais, o AcessoClaro contribui de forma indireta para os ODS 4, 8 e 10, na medida em que páginas corrigidas ampliam o acesso de pessoas com deficiência a educação, trabalho e serviços.

## Referências

BRASIL. **Lei nº 13.146, de 6 de julho de 2015**. Institui a Lei Brasileira de Inclusão da Pessoa com Deficiência (Estatuto da Pessoa com Deficiência). Brasília, DF: Presidência da República, 2015. Disponível em: https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13146.htm. Acesso em: 2 dez. 2026.

BRASIL. **Lei nº 13.709, de 14 de agosto de 2018**. Lei Geral de Proteção de Dados Pessoais (LGPD). Brasília, DF: Presidência da República, 2018. Disponível em: https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm. Acesso em: 2 dez. 2026.

BROOKE, John. SUS: a quick and dirty usability scale. In: JORDAN, Patrick W. et al. (ed.). **Usability evaluation in industry**. London: Taylor & Francis, 1996. p. 189-194.

GOOGLE. **Lighthouse accessibility score**. Chrome for Developers, 2025. Disponível em: https://developer.chrome.com/docs/lighthouse/accessibility/scoring. Acesso em: 2 dez. 2026.

IBGE. **Pessoas com deficiência têm menor acesso à educação, ao trabalho e à renda**. Agência IBGE Notícias, 7 jul. 2023. Disponível em: https://agenciadenoticias.ibge.gov.br/pt/agencia-noticias/37317-pessoas-com-deficiencia-tem-menor-acesso-a-educacao-ao-trabalho-e-a-renda.html. Acesso em: 2 dez. 2026.

IPEA. **ODS 10: Redução das Desigualdades**. Brasília, DF: Instituto de Pesquisa Econômica Aplicada, 2019. Disponível em: https://www.ipea.gov.br/ods/ods10.html. Acesso em: 2 dez. 2026.

LAKATOS, Eva Maria; MARCONI, Marina de Andrade. **Fundamentos de metodologia científica**. 9. ed. São Paulo: Atlas, 2021.

MORAN, Kate. **Usability (User) Testing 101**. Nielsen Norman Group, 2019. Disponível em: https://www.nngroup.com/articles/usability-testing-101/. Acesso em: 19 out. 2026.

NAÇÕES UNIDAS. **Transformando nosso mundo**: a Agenda 2030 para o Desenvolvimento Sustentável. Nova York: ONU, 2015. Disponível em: https://brasil.un.org/pt-br/sdgs. Acesso em: 2 dez. 2026.

NIELSEN, Jakob. **10 Usability Heuristics for User Interface Design**. Nielsen Norman Group, 1994. Disponível em: https://www.nngroup.com/articles/ten-usability-heuristics/. Acesso em: 19 out. 2026.

OWASP. **Server-Side Request Forgery Prevention Cheat Sheet**. OWASP Cheat Sheet Series, 2026. Disponível em: https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html. Acesso em: 2 dez. 2026.

PERNICE, Kara. **UX Prototypes: Low Fidelity vs. High Fidelity**. Nielsen Norman Group, 2016. Disponível em: https://www.nngroup.com/articles/ux-prototype-hi-lo-fidelity/. Acesso em: 19 out. 2026.

PRESSMAN, Roger S.; MAXIM, Bruce R. **Engenharia de software**: uma abordagem profissional. 9. ed. Porto Alegre: AMGH, 2021.

RENDER. **Deploy for free**. Render Docs, 2026. Disponível em: https://render.com/docs/free. Acesso em: 2 dez. 2026.

SERPRO. **Governo disponibiliza software para o desenvolvimento de sítios acessíveis**. Brasília, DF: Serpro, 21 dez. 2007. Disponível em: https://www.serpro.gov.br/menu/noticias/noticias-antigas/governo-disponibiliza-software-para-o-desenvolvimento-de-sitios-acessiveis. Acesso em: 2 dez. 2026.

SOMMERVILLE, Ian. **Engenharia de software**. 10. ed. São Paulo: Pearson, 2021.

TORRES, Elisabeth Fátima; MAZZONI, Alberto Angel; ALVES, João Bosco da Mota. A acessibilidade à informação no espaço digital. **Ciência da Informação**, v. 31, n. 3, p. 83-91, 2002. DOI: https://doi.org/10.1590/S0100-19652002000300009.

VERCEL. **Hobby plan**. Vercel Docs, 2026. Disponível em: https://vercel.com/docs/plans/hobby. Acesso em: 2 dez. 2026.

WEBAIM. **WAVE Web Accessibility Evaluation Tools**. Logan: Utah State University, 2026. Disponível em: https://wave.webaim.org/. Acesso em: 2 dez. 2026.

WORLD WIDE WEB CONSORTIUM (W3C). **Essential Components of Web Accessibility**. W3C, 2024a. Disponível em: https://www.w3.org/WAI/fundamentals/components/. Acesso em: 19 out. 2026.

WORLD WIDE WEB CONSORTIUM (W3C). **Involving Users in Evaluating Web Accessibility**. W3C, 2024b. Disponível em: https://www.w3.org/WAI/test-evaluate/involving-users/. Acesso em: 19 out. 2026.

WORLD WIDE WEB CONSORTIUM (W3C). **Selecting Web Accessibility Evaluation Tools**. W3C, 2024c. Disponível em: https://www.w3.org/WAI/test-evaluate/tools/selecting/. Acesso em: 19 out. 2026.

WORLD WIDE WEB CONSORTIUM (W3C). **Web Content Accessibility Guidelines (WCAG) 2.2**. W3C, 2024d. Disponível em: https://www.w3.org/TR/2024/REC-WCAG22-20241212/. Acesso em: 19 out. 2026.

WORLD WIDE WEB CONSORTIUM (W3C). **Evaluating Web Accessibility Overview**. W3C, 2026a. Disponível em: https://www.w3.org/WAI/test-evaluate/. Acesso em: 19 out. 2026.

WORLD WIDE WEB CONSORTIUM (W3C). **Introduction to Web Accessibility**. W3C, 2026b. Disponível em: https://www.w3.org/WAI/fundamentals/accessibility-intro/. Acesso em: 19 out. 2026.

WORLD WIDE WEB CONSORTIUM (W3C). **WCAG-EM Overview: WCAG Evaluation Methodology**. W3C, 2026c. Disponível em: https://www.w3.org/WAI/test-evaluate/conformance/wcag-em/. Acesso em: 19 out. 2026.

## Declaração de uso de inteligência artificial generativa

Nós, Eduardo Victor da Silva Costa e Tcharllyson Coelho França, declaramos o uso de ChatGPT e Codex, da OpenAI, e Claude, da Anthropic, como apoio na organização, redação, revisão e formatação do artigo, na proposição de requisitos, metodologia e referências, na elaboração de diagramas e documentação e na geração e revisão de código do protótipo AcessoClaro.

O uso abrangeu introdução, referencial teórico, metodologia, materiais de apoio, implementação da interface e da API, execução dos testes técnicos relatados e redação do resumo, não se limitando à revisão linguística. Cabe aos autores verificar as fontes, avaliar as sugestões, revisar o código e validar o conteúdo antes da submissão. Esta declaração não atesta a conclusão de verificações ainda pendentes.

Assumimos a responsabilidade acadêmica pelo trabalho submetido. A IA não substitui pesquisa bibliográfica, análise crítica, testes nem coleta com participantes. Os resultados técnicos relatados foram produzidos pela execução real do sistema, e exemplos simulados não são apresentados como avaliações reais de sites, e respostas ou resultados produzidos por IA não serão utilizados como evidências empíricas. O uso deve observar as orientações acadêmicas e institucionais aplicáveis.
