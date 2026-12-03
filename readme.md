# Portfolio Dev - Rocketseat

Portfólio pessoal desenvolvido em HTML, CSS e JavaScript para apresentar minha trajetória como desenvolvedor Full Stack, destacar projetos da formação da Rocketseat e divulgar os serviços oferecidos.

## Preview

![Preview do projeto](./.github/cover.png)

## Tecnologias

<p align="left">
  <img src="https://skillicons.dev/icons?i=html,css,js" alt="HTML, CSS e JavaScript" />
</p>

O projeto também utiliza Font Awesome e Google Fonts por meio de CDN.

## Funcionalidades

- Apresentação pessoal e resumo profissional
- Visualização das tecnologias utilizadas
- Grade com projetos desenvolvidos durante a formação
- Seção de serviços oferecidos
- Links e formas de contato
- Layout responsivo com identidade visual baseada em backgrounds personalizados

## Como executar

1. Clone o repositório:

```bash
git clone <url-do-repositorio>
```

2. Acesse a pasta do projeto:

```bash
cd portfolio-dev-fullstack-rocketseat
```

3. Abra o arquivo `index.html` diretamente no navegador ou utilize a extensão Live Server no VS Code.

## Estrutura do projeto

```text
portfolio-dev-fullstack-rocketseat/
├── assets/
│   ├── images/          # Imagens dos projetos exibidos no portfólio
│   ├── icons/           # Ícones SVG da interface
│   ├── Background_Contacts.png
│   ├── Background_Intro.png
│   └── ft-perfil.png
├── styles/
│   ├── global.css       # Reset, fontes e variáveis globais
│   ├── header.css       # Estilos da seção inicial
│   ├── index.css        # Importação dos estilos
│   ├── sections.css     # Estilos das seções de projetos e serviços
│   └── utility.css
├── .github/
│   └── cover.png        # Imagem de preview do projeto
├── .gitignore
└── index.html           # Estrutura principal da página
```

## Arquitetura aplicada

A página utiliza uma arquitetura simples e organizada por responsabilidades:

- `index.html` concentra o conteúdo semântico da interface.
- `styles/` separa os estilos entre configuração global, cabeçalho e seções.
- `assets/` mantém centralizados os recursos visuais.
- Cada projeto é representado por um card com imagem, título e descrição.
- A raiz usa `font-size: 62.5%`, então `1rem` equivale a 10px na configuração padrão do navegador; as medidas dos estilos são definidas em `rem`.

## Principais aprendizados

- Construção de páginas semânticas com HTML.
- Organização de estilos em arquivos CSS separados.
- Criação de layout em grade e composição visual responsiva.
- Uso de variáveis CSS para padronizar cores e tipografia.
- Integração de fontes externas, ícones SVG e assets gráficos.
- Estruturação de um portfólio para apresentar projetos e serviços.

## Sobre mim

Engenheiro de Software e desenvolvedor apaixonado por tecnologia, com foco em desenvolvimento Full Stack. Atualmente, estudo e trabalho principalmente com JavaScript, TypeScript, Angular, React e Node.js.

## Contato

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/jose-martinez-352032222/)

[![Gmail](https://img.shields.io/badge/Gmail-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:juniorjose1925@gmail.com)

[![Portfólio](https://img.shields.io/badge/Portfólio-0A0A03?style=for-the-badge&logo=react&logoColor=white)](https://my-portfolio-jose-martinez.netlify.app/)

Desenvolvido como desafio da Rocketseat 🚀