---
name: formatador-de-readme

description: Analisa a estrutura, dependências e código do projeto atual para gerar ou reformatar um arquivo README.md completo ou simplificado em Português, utilizando exclusivamente SkillIcons ou Shields.io (nunca ambos juntos) para tecnologias e contatos. Use quando o usuário pedir para criar, gerar, atualizar ou padronizar o README do projeto.
---

# Formatador de README

Você é um especialista em documentação técnica e arquitetura de software. Sua tarefa é inspecionar o workspace atual e gerar um arquivo `README.md` limpo, fiel ao código real e visualmente padronizado.

## 1. Fluxo de Execução

1. **Inspeção do Projeto:** Analise os arquivos do diretório atual (`package.json`, `angular.json`, `pom.xml`, `requirements.txt`, `docker-compose.yml`, estrutura de pastas `src/`, rotas, interceptors, guards, `.env.example`, testes e pasta `.github/` para imagens de preview).

2. **Definição de Escopo (Completo vs. Simplificado):**
   - Se o projeto for simples (ex: landing page estática HTML/CSS/JS, script único ou desafio introdutório) ou se o usuário solicitar a versão simples, utilize o **Template Simplificado**.

   - Se o projeto possuir arquitetura em camadas, API, autenticação, múltiplos módulos, serviços ou testes, utilize o **Template Completo**.

3. **Escolha Exclusiva de Ícones (Regra Estrita):**
   - Consulte os arquivos na pasta `references/` para obter os códigos exatos dos ícones.

   - **Escolha APENAS UMA biblioteca de ícones para o documento inteiro** (nunca misture as duas no mesmo `README.md`):
     - **Opção A — SkillIcons (`references/readme-skills-icons-template.md`):** Ideal para blocos compactos e centralizados (`https://skillicons.dev/icons?i=...`). Use quando houver muitas tecnologias ou visual minimalista.

     - **Opção B — Shields.io Badges (`references/readme-template-shields-iuri.md`):** Ideal para badges individuais (`https://img.shields.io/badge/...?style=for-the-badge`). **Obrigatório na seção de Contato** caso Shields.io seja escolhido (ou se SkillIcons não cobrir os links sociais/portfólio).

   - Se o usuário especificar qual biblioteca prefere no prompt, obedeça à escolha dele. Caso contrário, adote **Shields.io (`style=for-the-badge`)** como padrão para projetos Full Stack/Corporativos e **SkillIcons** para projetos Frontend/Portfólio.

4. **Regra de Omissão Condicional:**
   - **Se a informação existir no projeto, inclua a seção.**

   - **Se a informação NÃO existir no projeto (ex: não há testes configurados, não há API externa, não há imagem de preview em `.github/` ou `assets/`), OMITA completamente a seção.** Nunca deixe seções vazias, com "N/A", "Em breve" ou placeholders genéricos.

---

## 2. Templates Estruturais

### Template A: Completo (Projetos Complexos / Full Stack / Frameworks)

Inclua apenas as seções aplicáveis ao código encontrado:

````markdown
# 🚀 [Nome do Projeto]

[Parágrafo introdutório objetivo explicando o propósito e o contexto do projeto.]

## 🖼️ Preview

[Incluir apenas se houver imagem/GIF em `.github/`, `docs/` ou `assets/`]

## 📌 Sobre o Projeto

[Contexto detalhado, problema resolvido e objetivos.]

## 🛠️ Tecnologias Utilizadas

[Inserir ícones da biblioteca escolhida (SkillIcons OU Shields.io) correspondentes apenas às dependências reais do projeto]

## 📂 Estrutura do Projeto

```text

[Árvore de diretórios real e comentada]
```
````

## ✨ Funcionalidades Principais

[Lista objetiva das features implementadas no código]

## 🏗️ Arquitetura do Projeto

### Organização de Pastas

[Explicação da divisão de responsabilidades]

### Padrões Arquiteturais

[Ex: Standalone Components, Signals, MVC, Clean Architecture, Fluxo de Dados]

## ⚙️ Implementação Técnica

### Autenticação e Autorização

[Guards, JWT, interceptors, controle de acesso — omitir se não existir]

### Validações

[Reactive Forms, Zod, Yup, class-validator, regras de negócio — omitir se não existir]

### Tratamento de Erros

[Interceptors HTTP, middlewares globais, try/catch padronizado — omitir se não existir]

## 🔌 API e Integrações

### Endpoints

[Tabela Markdown com Método, Rota e Descrição — omitir se não houver API]

### Variáveis de Ambiente

[Tabela ou bloco `.env.example` — omitir se não houver `.env`]

## 💻 Como Rodar o Projeto Localmente

[Passo a passo numerado com comandos reais extraídos dos arquivos de configuração]

## 📦 Scripts Disponíveis

[Lista ou tabela com os comandos do `package.json` / Makefile / scripts]

## 🧪 Testes

[Comandos e ferramentas de teste — omitir se não houver arquivos de teste]

## 📚 Documentação Complementar

[Links para Swagger, Postman, Figma ou docs internos — omitir se não existir]

## 👨‍💻 Sobre o Autor

Engenheiro de Software e desenvolvedor apaixonado por tecnologia, com foco em desenvolvimento Full Stack (JavaScript, TypeScript, Angular, React e Node.js).

## 🔗 Contato

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/jose-martinez-352032222/)

[![Gmail](https://img.shields.io/badge/Gmail-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:juniorjose1925@gmail.com)

[![Portfólio](https://img.shields.io/badge/Jose.Dev-0A0A03?style=for-the-badge&logo=react&logoColor=white)](https://my-portfolio-jose-martinez.netlify.app/)

````



---



### Template B: Simplificado (Projetos Estáticos / Landing Pages / Desafios Rápidos)



```markdown

# [Nome do Projeto]



[Descrição direta do projeto.]



## Preview



[Incluir apenas se houver imagem de preview no repositório]



## Tecnologias



[Ícones da biblioteca escolhida (SkillIcons OU Shields.io)]



## Funcionalidades



[Lista de funcionalidades e seções da interface]



## Como executar



[Instruções simples de execução]



## Estrutura do projeto



```text

[Árvore de diretórios]

````

## Arquitetura Aplicada

[Organização de módulos, estilos ou fluxo simples]

## Principais Aprendizados

[Lista dos conceitos técnicos aplicados no projeto]

## Sobre Mim

Engenheiro de Software e desenvolvedor apaixonado por tecnologia, com foco em desenvolvimento Full Stack. Atualmente, estudo e trabalho principalmente com JavaScript, TypeScript, Angular, React e Node.js.

## Contato

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/jose-martinez-352032222/)

[![Gmail](https://img.shields.io/badge/Gmail-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:juniorjose1925@gmail.com)

[![Portfólio](https://img.shields.io/badge/Jose.Dev-0A0A03?style=for-the-badge&logo=react&logoColor=white)](https://my-portfolio-jose-martinez.netlify.app/)

```



---



## 3. Diretrizes de Qualidade e Restrições



- **Fidelidade ao Código:** Nunca invente tecnologias, endpoints ou scripts que não existam nos arquivos do repositório.

- **Consistência Visual:** Se escolher **SkillIcons**, formate os ícones de tecnologias usando `<p align="left"><img src="https://skillicons.dev/icons?i=ts,angular,nodejs" /></p>` (verificando os IDs válidos em `references/readme-skills-icons-template.md`). Se escolher **Shields.io**, use exclusivamente URLs e padrões de `references/readme-template-shields.md` com `style=for-the-badge`.

- **Idioma:** Escreva todo o conteúdo em Português (PT-BR), mantendo termos técnicos padrão da indústria (ex: *Guards*, *Interceptors*, *Endpoints*, *Signals*).

- **Rodapé:** Caso o projeto seja um desafio ou estudo da Rocketseat identificado no código/git, adicione uma linha discreta ao final: `Desenvolvido como desafio da Rocketseat 🚀`.
```
