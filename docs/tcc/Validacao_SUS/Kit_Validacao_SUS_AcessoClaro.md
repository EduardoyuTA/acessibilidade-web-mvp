---
title: "Kit de validação do AcessoClaro com usuários (SUS)"
subtitle: "Teste de usabilidade do MVP — aplicação até 04/12/2026"
---

# Kit de validação do AcessoClaro com usuários (SUS)

Este kit permite aplicar, em poucas horas, o teste de usabilidade prometido no pré-projeto: pelo menos **8 participantes maiores de 18 anos**, estudantes ou profissionais com experiência básica em desenvolvimento web, executando tarefas no MVP e respondendo à **System Usability Scale (SUS)**. Cada sessão leva de **15 a 20 minutos**.

Arquivos do kit (mesma pasta):

- `Kit_Validacao_SUS_AcessoClaro.md` / `.docx` / `.pdf`: este documento (o `.docx` é editável e o `.pdf` serve para imprimir o termo, os cartões de tarefa e a ficha de observação).
- `Planilha_Calculo_SUS_AcessoClaro.xlsx`: calcula a pontuação SUS, a taxa de conclusão das tarefas e os tempos. Também funciona se for aberta no Google Planilhas.

## 0. Checklist rápido

1. Confirmar com a Profa. Luana se o termo de consentimento simples é suficiente (ver nota ética na seção 5).
2. Montar o Google Forms seguindo a seção 7 (cerca de 30 minutos).
3. Convidar de 8 a 12 pessoas (convide algumas a mais, porque sempre há desistências).
4. Antes de cada bloco de sessões, "acordar" a API (seção 1.3).
5. Aplicar as sessões com o roteiro da seção 2 e anotar a ficha da seção 4.
6. Passar as respostas para a planilha e copiar os números do resumo para o artigo (seções 8 e 9).

## 1. Preparação

### 1.1 Quem pode participar

- Maior de 18 anos.
- Estudante de Sistemas de Informação, Computação ou áreas afins, ou profissional de TI, com noção básica de desenvolvimento web.
- Que **não tenha participado do desenvolvimento** do AcessoClaro e não tenha visto o fluxo em detalhe (colegas que só viram o pitch podem participar; anote isso no perfil).
- Os autores do TCC não contam como participantes.

### 1.2 Formato

Pode ser **presencial** (no computador do participante ou em um notebook da dupla) ou **remoto** pelo Google Meet, com o participante compartilhando a tela. Em ambos os casos, um de vocês conduz (facilitador) e, se possível, o outro anota (observador). Se estiver sozinho, o facilitador anota.

Não é preciso gravar. Se quiserem gravar a tela, peçam autorização explícita no termo (já há um campo opcional para isso).

### 1.3 Antes de cada bloco de sessões

- Abrir o MVP: <https://acessibilidade-web-mvp.vercel.app/#/boas-vindas>
- **Acordar a API**: a API fica no Render e pode "dormir" quando não é usada. Faça uma avaliação de teste com `https://example.com` uns 2 minutos antes da primeira sessão. Se a primeira análise demorar ou falhar, tente de novo.
- Conferir no topo da tela que a avaliação aparece como **análise automática real**, não como "dados simulados".
- **Histórico limpo por participante**: o histórico fica salvo no navegador. Se várias pessoas usarem o mesmo computador, abra uma **janela anônima nova para cada participante**.
- Ter o cronômetro do celular à mão e a ficha de observação (seção 4) impressa ou aberta.
- Ter o link do Google Forms pronto para enviar.

### 1.4 Página usada nas tarefas

- Principal: **`https://pt.wikipedia.org/wiki/Acessibilidade_web`** (em 02/12 retornou achados em cerca de 25 s).
- Reserva, se a principal falhar: **`https://example.com`** (cerca de 6 s, com achados de impacto moderado).

Se a análise falhar por motivo técnico (tempo limite, página bloqueada, API fora do ar), **isso não conta como falha do participante**: anote "falha técnica" na ficha e repita com a página reserva.

## 2. Roteiro do facilitador

Leia em voz alta, com suas palavras, sem pressa.

**Abertura (1 a 2 minutos)**

> Obrigado por participar. Estamos testando o AcessoClaro, um sistema do nosso TCC que ajuda a avaliar a acessibilidade de páginas web. Quem está sendo testado é o sistema, não você. Não existe resposta certa ou errada, e qualquer dificuldade que você tiver é uma informação útil para a gente melhorar.
>
> Vou pedir que você faça algumas tarefas curtas. Enquanto faz, tente pensar em voz alta: diga o que está procurando, o que espera que aconteça e o que achou estranho. Eu vou evitar ajudar durante as tarefas, para ver como o sistema funciona sozinho. Se você travar, pode me dizer que desiste da tarefa, sem problema.
>
> No final você responde a um questionário rápido. Não vamos guardar seu nome junto com as respostas. Tudo bem?

**Consentimento**

Peça que o participante abra o formulário, leia o termo (seção 1 do formulário), marque o aceite, responda ao perfil (seção 2) e **pare quando o formulário pedir**. Anote o código do participante (P01, P02...) e diga a ele para digitar esse código no formulário.

**Tarefas (8 a 12 minutos)**

- Leia uma tarefa por vez (ou entregue o cartão da seção 3).
- Comece o cronômetro quando terminar de ler e pare quando o participante disser que terminou ou que desiste.
- Não dê dicas. Se o participante pedir ajuda, responda primeiro: "O que você tentaria?". Se continuar travado por **mais de 2 minutos** ou pedir ajuda pela segunda vez, dê uma dica curta e marque **A (com ajuda)**.
- Se o participante desistir ou passar de **5 minutos**, encerre a tarefa e marque **N (não concluiu)**. Se a tarefa seguinte depender dela, leve-o até a tela necessária.
- Não explique o sistema entre as tarefas.

**Questionário (3 a 5 minutos)**

> Agora, por favor, continue o formulário. Responda pensando no uso que você acabou de fazer, marcando a primeira impressão, sem pular nenhum item.

**Encerramento (1 a 2 minutos)**

Pergunte: "Tem mais alguma coisa que você queira comentar?". Anote. Agradeça.

## 3. Tarefas (cartões para o participante)

Leia ou entregue cada cartão separadamente. Os critérios de sucesso são só para o facilitador.

---

**Tarefa 1 — Avaliar uma página**

> Você quer saber se a página da Wikipédia sobre acessibilidade web tem problemas de acessibilidade. Use o AcessoClaro para avaliar o endereço `https://pt.wikipedia.org/wiki/Acessibilidade_web`.

*Sucesso:* chega à tela de resultados com os achados da análise. O tempo de processamento (até 1 minuto) entra no tempo da tarefa, mas anote à parte se ele passar de 30 s.

---

**Tarefa 2 — Entender um problema**

> Encontre o problema mais grave que o sistema apontou. Explique com suas palavras o que ele significa e como poderia ser corrigido.

*Sucesso:* identifica um achado do maior impacto apresentado (por exemplo, "Sério") e dá uma explicação compatível com a orientação de correção mostrada pelo sistema.

---

**Tarefa 3 — Completar com a inspeção manual**

> O sistema também pede uma verificação feita por uma pessoa. Registre sua avaliação em pelo menos dois itens dessa verificação e escreva uma observação em um deles.

*Sucesso:* dois itens do checklist com situação marcada (Atende, Não atende, Não se aplica) e uma observação escrita.

---

**Tarefa 4 — Gerar o relatório**

> Gere o relatório desta avaliação e salve-o em PDF. Se não quiser salvar o arquivo, basta mostrar onde faria isso.

*Sucesso:* abre o relatório da avaliação e aciona "Imprimir / salvar PDF" (ou aponta para o botão).

---

**Tarefa 5 — Encontrar uma avaliação anterior**

> Comece uma nova avaliação, mas não a execute. Em seguida, encontre e abra novamente a avaliação da Wikipédia que você acabou de fazer.

*Sucesso:* chega ao histórico de avaliações e reabre a avaliação anterior.

---

## 4. Ficha de observação (uma por participante)

**Código:** P\_\_\_  **Data:** \_\_\_/12/2026  **Formato:** ( ) presencial ( ) remoto  **Dispositivo/navegador:** \_\_\_\_\_\_\_\_\_\_\_\_

| Tarefa | Resultado (S / A / N) | Tempo (s) | Erros de percurso, dúvidas e falas |
|----------|------|-----|--------------------|
| T1 Avaliar uma página | | | |
| T2 Entender um problema | | | |
| T3 Inspeção manual | | | |
| T4 Gerar o relatório | | | |
| T5 Avaliação anterior | | | |

S = concluiu sozinho · A = concluiu com ajuda · N = não concluiu · Falha técnica: anote e repita com a página reserva.

**Tempo de processamento da análise na T1:** \_\_\_\_\_\_ s  **Página usada:** ( ) Wikipédia ( ) example.com

**Comentários finais do participante:**

\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

## 5. Termo de consentimento livre e esclarecido (versão simples)

> **Nota ética (para a dupla, não para o participante).** O pré-projeto prevê participação "após consentimento, com anonimização dos dados e conforme a orientação institucional sobre apreciação ética". A Resolução CNS nº 510/2016 dispensa de registro no sistema CEP/Conep, entre outras, a pesquisa de opinião pública com participantes não identificados (art. 1º, parágrafo único, I). Este teste não coleta nome nem dados sensíveis, mas **confirmem com a orientadora** que o termo abaixo é suficiente antes de aplicar.

---

**TERMO DE CONSENTIMENTO LIVRE E ESCLARECIDO**

**Pesquisa:** Avaliação de usabilidade do AcessoClaro, sistema de apoio à avaliação de acessibilidade web.

**Responsáveis:** Eduardo Victor da Silva Costa e Tcharllyson Coelho França, estudantes do curso de Sistemas de Informação do CEUNI FAMETRO, sob orientação da Profa. Luana Leal.

**Objetivo:** verificar se o sistema é fácil de usar e se suas informações são compreensíveis, como parte de um Trabalho de Conclusão de Curso.

**O que você fará:** realizará cinco tarefas curtas no sistema, enquanto um pesquisador observa e anota o tempo e as dificuldades, e responderá a um questionário. A participação dura cerca de 20 minutos.

**Riscos e benefícios:** os riscos são mínimos, como cansaço ou desconforto ao encontrar dificuldades. Quem está sendo avaliado é o sistema, não você. Não há benefício direto, mas sua participação ajuda a melhorar uma ferramenta voltada à inclusão digital.

**Participação voluntária:** você pode recusar ou desistir a qualquer momento, sem precisar justificar e sem nenhum prejuízo.

**Privacidade:** seu nome não será registrado junto com as respostas. Você será identificado apenas por um código (por exemplo, P03). Os dados serão usados somente para fins acadêmicos, apresentados de forma agregada, e tratados de acordo com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018). Não haverá gravação de áudio, vídeo ou tela, salvo se você autorizar abaixo.

**Dúvidas:** fale com os pesquisadores no momento da sessão ou com a orientadora, Profa. Luana Leal, pelos canais institucionais do CEUNI FAMETRO.

Declaro que tenho 18 anos ou mais, que li e entendi as informações acima e que concordo em participar voluntariamente.

( ) Concordo em participar  ( ) Não concordo

Autorizo a gravação da tela durante a sessão (opcional): ( ) Sim ( ) Não

Código do participante: P\_\_\_\_  Data: \_\_\_/12/2026

---

## 6. Questionário

### Seção A — Perfil (respondida antes das tarefas)

1. **Código do participante** (informado pelo pesquisador): \_\_\_\_\_\_\_\_
2. **Faixa etária:** ( ) 18 a 24 ( ) 25 a 34 ( ) 35 a 44 ( ) 45 ou mais
3. **Situação:** ( ) Estudante de SI, Computação ou área afim ( ) Profissional de TI ( ) Estudante e profissional de TI ( ) Outra: \_\_\_\_\_\_
4. **Experiência com desenvolvimento web:** ( ) Nenhuma ( ) Básica ( ) Intermediária ( ) Avançada
5. **Conhecimento sobre acessibilidade web (WCAG, leitores de tela, etc.):** ( ) Nenhum ( ) Já ouvi falar ( ) Básico ( ) Intermediário ou avançado
6. **Já usou alguma ferramenta de avaliação de acessibilidade (axe, WAVE, Lighthouse, etc.)?** ( ) Sim ( ) Não
7. **Já tinha visto o AcessoClaro antes (por exemplo, numa apresentação)?** ( ) Não ( ) Vi uma apresentação ( ) Já usei

### Seção B — System Usability Scale (respondida depois das tarefas)

*Responda pensando no uso que você acabou de fazer do AcessoClaro. Marque a primeira impressão e não pule nenhum item.*

Escala: **1 = Discordo totalmente · 2 · 3 · 4 · 5 = Concordo totalmente**

| Nº | Afirmação | 1 | 2 | 3 | 4 | 5 |
|--|------------------------------|--|--|--|--|--|
| 1 | Eu acho que gostaria de usar este sistema com frequência. | | | | | |
| 2 | Eu achei o sistema desnecessariamente complexo. | | | | | |
| 3 | Eu achei o sistema fácil de usar. | | | | | |
| 4 | Eu acho que precisaria de ajuda de uma pessoa com conhecimentos técnicos para usar o sistema. | | | | | |
| 5 | Eu acho que as várias funções do sistema estão muito bem integradas. | | | | | |
| 6 | Eu acho que o sistema apresenta muita inconsistência. | | | | | |
| 7 | Eu imagino que as pessoas aprenderão a usar este sistema rapidamente. | | | | | |
| 8 | Eu achei o sistema atrapalhado de usar. | | | | | |
| 9 | Eu me senti confiante ao usar o sistema. | | | | | |
| 10 | Eu precisei aprender várias coisas novas antes de conseguir usar o sistema. | | | | | |

Os 10 itens seguem a escala original de Brooke (1996), na tradução para o português usada por Boucinha e Tarouco (2013), já citados no pré-projeto. **Não mudem a ordem nem a redação**, e não transformem os itens pares em frases positivas: a alternância é parte do instrumento e é considerada no cálculo.

### Seção C — Perguntas abertas

1. O que foi mais útil para você no AcessoClaro?
2. Em que momento você sentiu dificuldade ou ficou em dúvida sobre o que fazer?
3. Alguma informação dos resultados ou do relatório ficou confusa? Qual?
4. O que você mudaria ou acrescentaria no sistema?
5. Você usaria o AcessoClaro em um trabalho ou projeto real? Por quê?

## 7. Como montar no Google Forms

1. Em <https://forms.google.com>, crie um **formulário em branco** com o título *Avaliação de usabilidade do AcessoClaro* e, na descrição, uma frase: *Pesquisa acadêmica do TCC de Sistemas de Informação (CEUNI FAMETRO). Duração: cerca de 20 minutos.*
2. Em **Configurações > Respostas**: deixe **Coletar endereços de e-mail** como *Não coletar*; deixe **Limitar a 1 resposta** desligado (exigiria login com conta Google). Em **Configurações > Apresentação**, ative a barra de progresso.
3. **Seção 1 — Termo.** Cole o texto do termo (seção 5, sem a nota ética) na descrição da seção. Crie uma pergunta de **Múltipla escolha**, obrigatória: *Você concorda em participar?* com as opções *Concordo em participar* e *Não concordo*. Nos três pontinhos da pergunta, escolha **Ir para a seção com base na resposta**: *Concordo* vai para a Seção 2; *Não concordo* vai para **Enviar formulário**. Adicione a pergunta opcional sobre gravação de tela, se forem gravar.
4. **Seção 2 — Perfil.** Adicione as perguntas da seção 6A. Para o código, use **Resposta curta** obrigatória e, nos três pontinhos, **Validação de resposta > Expressão regular > Corresponde a** `P[0-9]{2}`, com a mensagem de erro *Digite o código informado pelo pesquisador, por exemplo P03*.
5. **Seção 3 — Pausa.** Crie uma seção apenas com o texto: **"Pare aqui. Avise o pesquisador e faça as tarefas no AcessoClaro. Só clique em Próxima depois de terminar as tarefas."**
6. **Seção 4 — SUS.** Na descrição, cole a instrução em itálico da seção 6B. Crie **10 perguntas separadas do tipo Escala linear**, de **1 a 5**, com os rótulos *Discordo totalmente* (1) e *Concordo totalmente* (5), todas **obrigatórias**. Use como título de cada pergunta o número e a afirmação (por exemplo, *1. Eu acho que gostaria de usar este sistema com frequência.*). Não ative a ordem aleatória das perguntas. Perguntas separadas, em vez de uma grade, deixam a planilha exportada mais simples.
7. **Seção 5 — Perguntas abertas.** Cinco perguntas do tipo **Parágrafo**, opcionais.
8. Clique em **Visualizar** (ícone de olho) e responda uma vez como teste. Depois apague essa resposta em **Respostas > três pontinhos > Excluir todas as respostas**.
9. Em **Enviar**, copie o link curto para mandar aos participantes no momento da sessão.
10. Ao final, em **Respostas**, clique em **Vincular ao Planilhas** para ter todas as respostas numa planilha.

## 8. Cálculo da pontuação SUS

### Regra (Brooke, 1996)

- Itens ímpares (1, 3, 5, 7, 9): **nota − 1**.
- Itens pares (2, 4, 6, 8, 10): **5 − nota**.
- **Some** as dez contribuições e **multiplique por 2,5**. O resultado vai de 0 a 100.
- Calcule a pontuação **de cada participante** e depois a **média** do grupo. Não calcule a média de cada item antes.

Exemplo: notas 4, 2, 4, 1, 4, 2, 5, 1, 4, 2 → contribuições 3, 3, 3, 4, 3, 3, 4, 4, 3, 3 → soma 33 → **33 × 2,5 = 82,5**.

### Usando a planilha `Planilha_Calculo_SUS_AcessoClaro.xlsx`

1. Aba **Respostas SUS**: cole as notas Q1 a Q10 de cada participante nas células amarelas (P01 a P12). Do Google Planilhas, copie as 10 colunas da SUS na ordem e use **Colar especial > somente valores**. A pontuação e a classificação aparecem sozinhas quando os 10 itens estão preenchidos.
2. Aba **Tarefas**: para cada participante, digite S, A ou N em cada tarefa e o tempo em segundos, a partir das fichas.
3. Aba **Resumo**: mostra N, média, mediana, desvio-padrão, mínimo e máximo da SUS; a média de cada item; a taxa de conclusão por tarefa (sozinho e com ajuda) e o tempo médio.

Se preferir fazer direto no Google Planilhas das respostas, com os itens nas colunas J a S, esta fórmula na linha 2 dá a pontuação do participante (ajuste as letras às colunas reais):

```
=((J2-1)+(5-K2)+(L2-1)+(5-M2)+(N2-1)+(5-O2)+(P2-1)+(5-Q2)+(R2-1)+(5-S2))*2,5
```

### Interpretação

A pontuação SUS **não é uma porcentagem**. A média de referência de centenas de estudos é **68** (Sauro, 2011). Faixas usadas na planilha:

| Pontuação | Leitura |
|------|------------|
| abaixo de 51 | Ruim |
| 51 a 67,9 | Aceitável, abaixo da média |
| 68 a 80,2 | Bom, acima da média |
| 80,3 ou mais | Excelente (aproximadamente os 10% melhores) |

Com 8 a 12 participantes escolhidos por conveniência, o resultado é uma **avaliação formativa**: ele indica a percepção de usabilidade desse grupo, sem generalização estatística, como o próprio pré-projeto já prevê.

## 9. Como levar os resultados para o artigo

Preencha as lacunas com os números da aba **Resumo**.

**Metodologia (acrescentar à seção de procedimentos):**

> A avaliação de uso foi realizada entre \_\_ e \_\_ de dezembro de 2026 com \_\_ participantes maiores de 18 anos, selecionados por conveniência entre estudantes e profissionais com experiência básica em desenvolvimento web, que não participaram do desenvolvimento do sistema. Após consentimento, cada participante executou cinco tarefas na versão publicada do AcessoClaro (avaliar uma URL, interpretar um achado, registrar a inspeção manual, gerar o relatório e consultar o histórico), observado por um dos autores, que registrou conclusão, tempo e dificuldades. Em seguida, respondeu à System Usability Scale (BROOKE, 1996), na versão em português adotada por Boucinha e Tarouco (2013), e a perguntas abertas. Os dados foram analisados por estatística descritiva e os comentários foram agrupados por temas.

**Resultados (nova subseção):**

> Os \_\_ participantes concluíram \_\_% das tentativas de tarefa sem ajuda e \_\_% considerando as conclusões com ajuda. A tarefa com menor taxa de conclusão foi \_\_ (\_\_%), em que os participantes \_\_. A pontuação SUS média foi \_\_ (mediana \_\_; desvio-padrão \_\_; mínimo \_\_ e máximo \_\_), acima/abaixo da média de referência de 68 (SAURO, 2011). Nas respostas abertas, os temas mais recorrentes foram \_\_, \_\_ e \_\_. Por se tratar de amostra pequena e de conveniência, os resultados caracterizam uma avaliação formativa da usabilidade do MVP e não permitem generalização.

Lembrem de **atualizar os trechos do artigo v9** que hoje dizem que a avaliação de uso "ainda não foi realizada" (seção de validação e limitações) e de trocar, nos trabalhos futuros, a recomendação de "realizar avaliação de uso com SUS" por uma ampliação da amostra.

## Referências

BANGOR, A.; KORTUM, P.; MILLER, J. Determining what individual SUS scores mean: adding an adjective rating scale. **Journal of Usability Studies**, v. 4, n. 3, p. 114-123, 2009.

BOUCINHA, R. M.; TAROUCO, L. M. R. Avaliação de ambiente virtual de aprendizagem com o uso do SUS - System Usability Scale. **RENOTE - Revista Novas Tecnologias na Educação**, Porto Alegre, v. 11, n. 3, 2013.

BRASIL. Conselho Nacional de Saúde. **Resolução nº 510, de 7 de abril de 2016**. Dispõe sobre as normas aplicáveis a pesquisas em Ciências Humanas e Sociais. Brasília, DF: CNS, 2016.

BRASIL. **Lei nº 13.709, de 14 de agosto de 2018**. Lei Geral de Proteção de Dados Pessoais (LGPD). Brasília, DF: Presidência da República, 2018.

BROOKE, J. SUS: a "quick and dirty" usability scale. In: JORDAN, P. W. *et al.* (ed.). **Usability evaluation in industry**. London: Taylor & Francis, 1996. p. 189-194.

SAURO, J. **Measuring usability with the System Usability Scale (SUS)**. MeasuringU, 2011. Disponível em: https://measuringu.com/sus/. Acesso em: 3 dez. 2026.

SAURO, J.; LEWIS, J. R. **Quantifying the user experience**: practical statistics for user research. 2. ed. Cambridge: Morgan Kaufmann, 2016.
