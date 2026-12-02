# 🐾 Adota Franca

Plataforma web que reúne num só lugar os cães e gatos resgatados por ONGs e protetores independentes de **Franca/SP**, facilitando a adoção responsável.

> Projeto Interdisciplinar I — Engenharia de Software I
> Curso Superior de Tecnologia em Desenvolvimento de Software Multiplataforma
> Fatec Franca “Dr. Thomaz Novelino”

## O problema

Em Franca, a divulgação de animais para adoção acontece de forma espalhada, em grupos de WhatsApp e redes sociais. Os anúncios se perdem no feed, quem quer adotar não consegue buscar por perfil e os lares temporários ficam lotados, o que impede novos resgates. Além disso, muitas devoluções acontecem por falta de informação antes da adoção.

## A solução

| Página | O que faz |
|---|---|
| **Início** (`index.html`) | Apresenta o problema, como funciona a adoção e alguns animais em destaque |
| **Quero adotar** (`adotar.html`) | Lista os animais com busca, filtros (espécie, porte, idade, sexo, convívio, castração), ordenação e favoritos |
| **Animal** (`animal.html?id=…`) | Ficha do animal: saúde, convívio, protetor responsável e formulário de interesse com validação |
| **Divulgar** (`divulgar.html`) | Protetores cadastram um animal, com pré-visualização do anúncio em tempo real |
| **Guia do tutor** (`guia.html`) | Conteúdo educativo, checklist interativo de “estou pronto para adotar?” e perguntas frequentes |
| **Sobre** (`sobre.html`) | Objetivos do projeto, tecnologias e equipe |

## Tecnologias

- HTML5 semântico, CSS3 (Grid, Flexbox, variáveis CSS) e JavaScript puro (ES6+)
- Ilustrações dos animais geradas em **SVG** pelo próprio JavaScript
- **LocalStorage** para favoritos, checklist, anúncios e interesses (sem back-end)
- Layout responsivo (mobile first) e cuidados de acessibilidade: rótulos, foco visível, `aria-*` e `prefers-reduced-motion`

## Como rodar

Basta abrir o `index.html` no navegador. Para simular um servidor:

```bash
python -m http.server 5500
# acesse http://localhost:5500
```

## Publicação (GitHub Pages)

1. Suba esta pasta para um repositório no GitHub.
2. Em **Settings → Pages**, escolha a branch `main` e a pasta `/ (root)`.
3. O site fica disponível em `https://<usuario>.github.io/<repositorio>/`.

## Observação

Os animais, protetores e contatos exibidos são **dados de demonstração**, criados para validar o funcionamento da plataforma.
