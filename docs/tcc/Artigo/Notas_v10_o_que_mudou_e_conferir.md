# Notas da v10 do artigo AcessoClaro (2 de dezembro de 2026)

A base é a v9 (`output/v9/`), que não foi alterada. O PDF tem 31 páginas.

## O que mudou em relação à v9

1. **Nova seção 3.10, Segurança da informação e proteção de dados pessoais (Eixo 3).**
   - O Quadro 7 relaciona ameaças, controles e limitações, com base no código da API e na OWASP.
   - O texto aplica a LGPD: definição de dado pessoal (art. 5º, I) e princípios da necessidade e da segurança (art. 6º, III e VII).
   - Também explica o que é armazenado e onde.
2. **Nova seção 3.11, Análise de viabilidade (Eixo 4).** O Quadro 8 cobre as dimensões técnica, econômica, operacional e legal, com os limites dos planos gratuitos do Render e da Vercel.
3. **Referências base da disciplina, citadas onde cabem:**
   - Lakatos e Marconi (2021), na 3.1, sobre os tipos de pesquisa e o questionário;
   - Pressman e Maxim (2021), na 3.3, sobre o desenvolvimento incremental;
   - Sommerville (2021), na 3.3 e na 3.5, sobre verificação × validação, sobre testes que mostram defeitos mas não a ausência deles e sobre requisitos funcionais × não funcionais.
4. **Nova seção 4.4, Avaliação de usabilidade com a escala SUS.**
   - É um espaço reservado, marcado em azul **[PREENCHER]**.
   - Já traz o método de cálculo de Brooke (1996) e o Quadro 12 vazio.
   - A antiga 4.4 virou 4.5.
5. **Quadros renumerados.** Os antigos 7 a 9 viraram 9 a 11.
6. **8 referências novas:** BRASIL (2018), BROOKE (1996), LAKATOS e MARCONI (2021), OWASP (2026), PRESSMAN e MAXIM (2021), RENDER (2026), SOMMERVILLE (2021) e VERCEL (2026).

## Fontes conferidas em 2/12/2026
- **Render, plano gratuito:** a instância hiberna após 15 minutos sem tráfego, leva cerca de 1 minuto para voltar e tem 750 horas por mês. A própria documentação diz para não usar em produção.
- **Vercel Hobby:** é gratuito. A página do plano não fala de uso comercial, por isso o artigo só diz "revisar os termos".
- **OWASP, recomendações contra SSRF:**
  - verificar todos os IPs resolvidos;
  - revalidar redirecionamentos;
  - isolar a rede.
  - Um ponto importante: segundo a OWASP, a verificação de DNS feita separadamente não impede DNS rebinding. O artigo registra isso como limitação, porque a API verifica o DNS antes de o Playwright navegar.
- **LGPD:** o art. 5º, I e o art. 6º, III e VII foram conferidos no texto compilado do Planalto.

## Conferir antes de entregar
1. **Edição e ano do Sommerville.** Usei "10. ed. São Paulo: Pearson, 2021", como está no Notion da professora. A 10ª edição brasileira costuma constar como 2018 ou 2019, então confiram no exemplar que vocês usarem.
2. **Paráfrases das referências base.** São conteúdos clássicos desses livros, mas não consultei os exemplares. Se a professora exigir página, é preciso localizá-la.
3. **Licenças das dependências** (React/Express MIT, Playwright Apache 2.0, axe-core MPL 2.0): estão escritas de memória. Confiram nos arquivos LICENSE ou nas páginas npm.
4. **Retenção dos registros de acesso** no Vercel e no Render (marcado em amarelo no PDF).
5. **Seção 4.4 (SUS):** quando os dados chegarem, preencham os campos em azul. Também é preciso atualizar as frases que dizem que a SUS não foi aplicada, nas seções 2.4, 3.2, 3.3, 4.5 e 5, além do Resumo e do Abstract.
6. **Pontos de conferência anteriores:** continuam valendo os da v8 e os da v9.
