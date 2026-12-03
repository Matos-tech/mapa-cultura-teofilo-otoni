# Mapa Cultura — Teófilo Otoni por dentro

Protótipo acadêmico navegável para conhecer Teófilo Otoni e montar um primeiro passeio pelo centro. A proposta reúne duas experiências: uma camada editorial de histórias, memória e contexto; e uma camada prática de exploração, seleção de paradas e navegação externa.

## Abrir

Abra `index.html` em um navegador moderno com internet. O protótipo é estático: não requer instalação, servidor, conta ou banco de dados. As imagens, fontes tipográficas, mapas e links externos dependem de conexão.

## O que esta versão demonstra

- Página editorial com fotografia e narrativa histórica local.
- Fichas de lugar com endereço, resumo e links de fontes.
- Catálogo filtrável com memória ferroviária, patrimônio, cartografia e cultura alimentar.
- Roteiro interativo do centro: escolher paradas, usar roteiros temáticos, reordenar paradas e abrir direções a pé no Google Maps.
- Ingresso digital demonstrativo criado a partir das paradas selecionadas, com cartões cronológicos, foto, contexto histórico, tempo sugerido no local e ideias de visita; setas e gesto lateral no celular navegam pelos cartões.
- Capítulos visuais para explorar o clima do passeio: memória, sabores e programação cultural.
- Salvamento do roteiro no armazenamento local do próprio navegador, sem conta ou sincronização.
- Mapa incorporado do OpenStreetMap, página de agenda dentro do projeto com status e fonte oficial, e página “Enriqueça o projeto” para contribuições.
- Fichas em modal com galeria de imagens, fonte, endereço e sugestões práticas de visita.
- Sugestões locais de vivência para gastronomia, leitura, cultura, gemas e cinema; horários e detalhes operacionais ainda precisam de confirmação direta.

## Conteúdo pesquisado nesta expansão

- **Praça Tiradentes:** passeio público, bonde, monumento a Theóphilo Ottoni e locomotiva Pojixá; ver dossiê municipal e exposição do MUVIM.
- **Câmara Municipal:** parada cívica na Praça Tiradentes; consultar inventário municipal e página da Câmara.
- **Catedral Imaculada Conceição:** incluída por constar nos materiais turísticos de Minas Gerais e do Circuito das Pedras Preciosas.
- **Casa de Cultura · Casarão:** arquitetura do início do século XX, antiga fazenda segundo a ficha turística estadual, biblioteca pública e agenda cultural.
- **Praça Germânica:** Monumento ao Imigrante e referências ao conjunto inventariado; a foto mostrada é panorama da cidade, não imagem específica do monumento.
- **Mercado Municipal:** espaço de cultura alimentar, comércio e artesanato. A galeria inclui foto de feirante e imagens de produtos regionais; o protótipo não afirma horários atuais.
- **Comércio e memória urbana:** o texto de contexto usa fontes do MUVIM sobre armazéns, bonde e comerciantes que marcaram as vias centrais; não atribui esses dados históricos a lojas atuais sem comprovação.
- **Philadelphia no mapa de 1866:** carta cartográfica vinculada ao contexto regional do Mucuri.

## Páginas de demonstração

- `agenda.html`: agenda interna com itens da Virada Cultural previstos no edital municipal de 2026. O rótulo “previsto em edital” é intencional; a página informa que programação e execução devem ser reconfirmadas.
- `contribua.html`: formulário visual para sugerir lugar, comércio, evento, memória, imagem, vídeo ou correção. Nesta versão, apenas o texto fica no armazenamento local do navegador; os arquivos são pré-visualizados e não enviados.

## Direção de produto

As duas áreas podem crescer de forma coordenada:

1. **Conheça a cidade:** reportagens, fontes, acervo visual e histórias com autoria/contexto.
2. **Explore e planeje:** mapa, fichas úteis, roteiros, favoritos e recomendações por duração/interesse.

A ficha compartilhada de cada lugar deve futuramente conter: identificador, nome, categoria, coordenadas verificadas, endereço, descrição, fontes, imagens/licenças, horário confirmado, acessibilidade, contato, responsável pela confirmação e data da última revisão. Isso prepara o conteúdo para um CMS ou API sem exigir que o primeiro protótipo tenha servidor.

## Referências de interface consultadas

- [CircuitoBR](https://circuitobr.com.br/sobre): catálogo, filtros e roteiros.
- [Vem Brasil](https://vembrasil.com.br/): fotografia de destino e narrativa local.
- [Mapas Culturais](https://mapas.cultura.gov.br/): catálogo de agentes e espaços culturais.

## Fontes locais e turísticas

- [Dossiê municipal do Pantheon Theóph](https://www.teofilootoni.mg.gov.br/wp-content/uploads/2018/02/806-Quadro-III-Pantheon-Ex2012.pdf)
- [Inventário municipal de proteção ao acervo cultural](https://www.teofilootoni.mg.gov.br/wp-content/uploads/2018/02/Te%C3%B3filo-Otoni-IPAC-2009.pdf)
- [Inventário municipal, quadro de bens e endereços](https://www.teofilootoni.mg.gov.br/wp-content/uploads/2018/02/806-Quadro-II-IPAC-2011-Ex2012.pdf)
- [Museu Virtual do Vale do Mucuri — Praça Tiradentes](https://museuvirtualvaledomucuri.com.br/pracatiradenteseentorno/)
- [Museu Virtual do Vale do Mucuri — Praça Argolo](https://museuvirtualvaledomucuri.com.br/pracaargoloeentorno/)
- [Turismo de Minas Gerais — Teófilo Otoni](https://www.minasgerais.com.br/pt/destinos/teofilo-otoni)
- [Turismo de Minas Gerais — Mercado Municipal](https://minasgerais.com.br/pt/atracoes/teofilo-otoni/mercado-municipal-13)
- [Prefeitura — memória do Mercado Municipal](https://www.teofilootoni.mg.gov.br/noticias/mercado-municipal-de-teofilo-otoni-celebra-101-anos-de-historia-tradicao-e-encontros)
- [Portal Minas Gerais — Casa de Cultura de Teófilo Otoni](https://www.minasgerais.com.br/pt/atracoes/teofilo-otoni/casa-de-cultura-de-teofilo-otoni)
- [MUVIM — as duas vias centrais e memória do comércio](https://museuvirtualvaledomucuri.com.br/asduasviascentrais/)
- [MUVIM — Praça Argolo e entorno](https://museuvirtualvaledomucuri.com.br/pracaargoloeentorno/)
- [Guia Gastronômico de Teófilo Otoni — Sicoob/Sebrae Minas](https://www.sicoob.com.br/documents/3138546/0/Guia%2BGastron%C3%B4mico%2Bde%2BTe%C3%B3filo%2BOtoni.pdf/5ff9c056-e28f-b0ba-1aa2-94837bdeba90?download=true&t=1735301363759)
- [Edital municipal da Virada Cultural 2026](https://digitaliza-institucional.s3.us-east-2.amazonaws.com/municipio-de-teofilo-otoni/publicacoes/Edital%20de%20Credenciamento%20n%C2%BA%2009.2026%20-%20CNUUEB4dN2.pdf)
- [Circuito Turístico das Pedras Preciosas — Teófilo Otoni](https://www.pedraspreciosas.tur.br/teofilo-otoni)
- [Caminhos Franciscanos — percurso regional](https://www.caminhosfranciscanos.com.br/o-percurso)
- [Agenda cultural municipal](https://alvaraevento.teofilootoni.mg.gov.br/public/alvara)

## Fotografias e licenças

- Vista panorâmica da cidade (2008): Vlad Radu Poenaru, CC BY-SA, via Wikimedia Commons; não apresentada como fotografia específica da Praça Germânica.
- Locomotiva Pojixá na Praça Tiradentes (2025): Guilherme Barbosa, CC0, via Wikimedia Commons.
- Mapa de Philadelphia e do Mucuri (1866): Carlos Krauss / Leibniz-Institut für Länderkunde, CC0, via Wikimedia Commons.
- A arte gráfica do Mercado é CSS original e não representa uma fotografia documental.
- As fotos do Mercado, estabelecimentos, Casarão e algumas atrações são exibidas com crédito/link para a publicação de origem. A licença de republicação deve ser confirmada antes de publicar o site abertamente.

## Limites e próxima validação

O roteiro usa nomes e endereços nos links de navegação externa; confira a rota sugerida antes de sair. Ainda faltam visita de campo, confirmação de horários, condições de acessibilidade, revisão de distâncias a pé e fotos autorizadas dos pontos sem imagem específica. O conteúdo é uma curadoria inicial, não um cadastro completo de estabelecimentos nem um serviço de recomendação em tempo real. O salvamento permanece neste navegador e não sincroniza entre aparelhos.

## Arquivos

- `index.html`: conteúdo e estrutura.
- `styles.css`: identidade visual, responsividade e componentes.
- `app.js`: busca, fichas e montagem/salvamento local de roteiro.
- `agenda.html`: agenda municipal organizada dentro do site.
- `contribua.html` e `contribua.js`: formulário de contribuição local com pré-visualização de mídia.


## Estrutura da versão atual

A navegação foi ampliada em três experiências complementares, preservando a página inicial, as fichas de lugares, as histórias locais, a agenda e as contribuições:

- `explorar.html`: mapa e catálogo filtrável para descobrir lugares.
- `historias.html`: atlas editorial com narrativas e fontes locais.
- `roteiros.html`: escolha e organização de paradas em um passeio salvo no navegador.
- `admin.html`: telas de demonstração de login e painel para cadastro de lugares e eventos, inspiradas no rascunho enviado.

A identidade combina a base editorial quente com ameixa, coral e jade, dando mais peso às direções visuais 2 e 3. O painel administrativo é somente demonstrativo: não existe autenticação real nem envio a servidor; formulários ficam no navegador. Para produção, é necessário implementar autenticação, API, banco de dados, moderação e política de privacidade.

## Backup

A versão anterior foi copiada antes da reestruturação para `backup-site-atual-2026-12-03/`, incluindo os arquivos do site e os conceitos de design existentes naquele momento.

## Imagens locais baixadas e licenças

As seguintes fotografias e imagens de arquivo estão empacotadas em `assets/fotos/` para que páginas não dependam desses links externos para carregá-las:

- `locomotiva-pojixa.jpg`: Guilherme Barbosa, 2025, CC0 1.0; locomotiva na Praça Tiradentes. [Página da imagem](https://commons.wikimedia.org/wiki/File:Locomotiva_Pojix%C3%A1_panor%C3%A2mica.jpg) · [licença CC0](https://creativecommons.org/publicdomain/zero/1.0/).
- `vista-teofilo-otoni.jpg`: Vlad Radu Poenaru, 2008, CC BY-SA 3.0; vista panorâmica do centro, não é foto específica da Praça Germânica. [Página da imagem](https://commons.wikimedia.org/wiki/File:Cidade_de_Teofilo_Otoni.jpg) · [licença CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).
- `mapa-historico-philadelphia.jpg`: Carlos Krauss / Leibniz-Institut für Länderkunde, 1866, CC0 1.0; mapa histórico de Philadelphia e do Vale do Mucuri. [Página da imagem](https://commons.wikimedia.org/wiki/File:Gebiet_um_Philadelphia,_Flussgebiet_des_Mucury_(Brasilien).jpg) · [licença CC0](https://creativecommons.org/publicdomain/zero/1.0/).
- `gemas-brasileiras.jpg`: Mauro Cateb, 2022, CC BY-SA 4.0; fotografia de gemas brasileiras usada apenas como referência visual. **Não retrata a Accompedras nem a cidade.** [Página da imagem](https://commons.wikimedia.org/wiki/File:Some_Brazilian_gemstones.jpg) · [licença CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

As demais imagens ainda carregadas diretamente de publicações externas têm suas fontes indicadas no site; seus direitos de republicação precisam ser confirmados antes da publicação aberta. O protótipo não deve sugerir que as fotos de referência retratam um estabelecimento específico.

### Publicação no GitHub Pages

O workflow `.github/workflows/deploy-pages.yml` publica o conteúdo do repositório no GitHub Pages ao enviar alterações para `main`. Depois que o repositório existir, selecione **Settings → Pages → Source → GitHub Actions**. A pasta de backup local é ignorada pelo Git para não ser publicada por engano.
