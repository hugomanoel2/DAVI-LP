# Davi Leão — Raio-X 2027

Landing page de Davi Leão e do planejamento estratégico de marketing Raio-X 2027. Site estático, sem dependências de execução e com fontes e imagens locais.

## Abrir

```powershell
node server.cjs
```

Servidor estático em `http://127.0.0.1:4207`, acessível na rede local pelo IP impresso no terminal. O computador precisa permanecer ligado e o processo do servidor aberto.

## Estrutura

- `dist/index.html`: narrativa e conteúdo.
- `dist/style.css`: composição e adaptações responsivas.
- `dist/app.js`: menu, navegação por teclado, conteúdo das entregas, acordeões, conexão das semanas pela rolagem, animações e contadores.
- `dist/refinements.css`: revisão com o laranja `#F1661F`, títulos que acompanham a rolagem e novas composições de conteúdo.
- `dist/diagnostic.css` e `dist/diagnostic.js`: seção visual independente sobre o Raio-X, com passagem automática de luz e destaque sequencial das cinco dimensões em loop de 14 segundos. O movimento pausa fora da tela, com a aba oculta ou pela preferência do aparelho. A capa original do plano está preservada na oferta.
- `dist/assets`: imagens reais e logotipos do artefato fornecido; fontes locais.

O preço não foi publicado porque está em estudo no briefing. Os botões de contato usam o WhatsApp informado no artefato, `+55 71 99734-0651`. O visual de camadas é uma metáfora das cinco dimensões do diagnóstico, sem números ou resultados fictícios de empresas.

## Publicação

O arquivo `vercel.json` configura a saída estática `dist/`. O comando `npm run build` verifica as referências aos arquivos locais e os links internos antes da publicação. Não são necessárias variáveis de ambiente.

Os fatos, números e nomes de clientes são provenientes do material fornecido. A redação e a direção de arte foram reorganizadas para esta proposta. Não foram acrescentados depoimentos ou resultados de clientes.
