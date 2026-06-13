#  Advocacia Pro-Gestão
## Link do projeto para testes no navegador: advoga-gestao.vercel.app
Este repositório contém o código-fonte da principal atividade prática da disciplina, focado no desenvolvimento assistido por Inteligência Artificial Generativa. O aplicativo é um painel de controle interno para escritórios de advocacia gerenciarem processos segmentados por comarcas e organizarem audiências virtuais integradas ao Microsoft Teams.

---

##  Relatório de Desenvolvimento (IA Generativa)

Como parte dos requisitos da atividade, abaixo estão documentadas as métricas de tempo, divisão de código e diário de sentimentos durante a concepção do software.

### 1. Divisão do Tempo por Fase
O projeto levou um tempo total estimado de **2 horas e 30 minutos**, distribuídos da seguinte forma:
* **Planejamento e Escopo (20 min):** Alinhamento com a IA para estruturar as tabelas relacionais de processos e comarcas e desenhar a lógica de funcionamento da agenda.
* **Codificação de Estrutura e Estados (40 min):** Implementação dos estados do React (`useState`), gerenciamento de navegação entre abas e funções de persistência no `localStorage`.
* **Design e UI com Tailwind CSS (40 min):** Construção da interface responsiva e paleta de cores sóbria corporativa (azul-escuro e detalhes em âmbar).
* **Resolução de Problemas / Debug (30 min):** Diagnóstico e resolução de um conflito crítico de ambiente entre o Tailwind v4, PostCSS e Vite, além de tratativas de políticas de execução do PowerShell no ambiente Windows.

### 2. Métrica: Linhas de Código (Humano vs. IA)
* **Código gerado por IA (90%):** A IA estruturou com maestria todo o componente React, tratou as regras de mapeamento do Tailwind, montou a estrutura de persistência local e criou a lógica de geração de convites de audiência formatados para a área de transferência.
* **Código escrito manualmente (10%):** Atuação focada em revisão lógica, testes de mesa simulando as comarcas reais (Três Corações e Varginha), configuração manual dos arquivos de infraestrutura (`tailwind.config.js` e `postcss.config.js`) e comandos de terminal.

### 3. Diário de Sentimentos no uso da IA
* **Animação:** Extrema agilidade em ver telas corporativas completas, limpas e visualmente profissionais surgindo a partir de um prompt bem desenhado. O ganho de produtividade é evidente.
* **Frustração:** Pequenos momentos de atrito quando ocorrem erros nativos do ecossistema do Windows ou de versionamento de pacotes recém-lançados (como o Tailwind v4), onde a IA tende a repetir soluções automatizadas que falham em cenários locais de ambiente, exigindo intervenção e correção humana manual.
* **Segurança:** Percepção consolidada de que a IA generativa atua como um copiloto e assistente de diagnóstico fantástico, permitindo que o desenvolvedor foque na regra de negócio enquanto ela acelera a sintaxe.

---

##  Tecnologias Utilizadas
* **React** + **Vite**
* **Tailwind CSS v4** (Estilização corporativa)
* **Lucide React** (Pacote de Ícones de engenharia legal)
* **Web Storage API** (`localStorage` para persistência local NoSQL)
