const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const imageAlternatives = new Map([
  ['https://www.teofilootonigastronomico.com.br/imagens/banners/5001c13b73d5acf6fc7bd007fd2736a5.jpg', 'https://cdn.prod.website-files.com/65a7e350fe24ae4dd892cf2b/6613d29f3ab64248f69cdad2_Imagem%20do%20WhatsApp%20de%202024-04-08%20%C3%A0%28s%29%2006.10.06_670ae724.jpg']
]);
document.addEventListener('error', event => {
  const image = event.target;
  if (image?.tagName !== 'IMG') return;
  const original = image.getAttribute('src');
  const alternative = imageAlternatives.get(original);
  if (!image.dataset.alternativeTried && alternative) {
    image.dataset.alternativeTried = 'true';
    image.src = alternative;
    return;
  }
  if (image.dataset.failureHandled) return;
  image.dataset.failureHandled = 'true';
  image.alt = '';
  image.removeAttribute('src');
  const frame = image.closest('.card-image, .ticket-photo, .story-photo-wrap, .archive-map, .detail-gallery figure');
  if (frame) {
    frame.classList.add('photo-load-failed');
    if (!frame.querySelector('.photo-fallback-label')) {
      const label = document.createElement('span');
      label.className = 'photo-fallback-label';
      label.textContent = 'Imagem temporariamente indisponível';
      frame.append(label);
    }
  }
}, true);

const places = {
  tiradentes: {
    category: 'Memória ferroviária · praça pública', name: 'Praça Tiradentes',
    image: 'assets/fotos/locomotiva-pojixa.jpg',
    alt: 'Locomotiva Pojixá exposta na Praça Tiradentes', address: 'Praça Tiradentes · Centro · Teófilo Otoni, MG',
    photos: [['assets/fotos/locomotiva-pojixa.jpg', 'Locomotiva Pojixá na Praça Tiradentes · Guilherme Barbosa / CC0'], ['https://museuvirtualvaledomucuri.com.br/wp-content/uploads/2021/08/2-Pca-Argolo-Pca-Tiradentes-1919-Acervo-Fany-2--1920x1080.jpg', 'Praça Tiradentes e entorno, por volta de 1920 · Acervo Fany / MUVIM']],
    text: 'O coração cívico da cidade reúne marcos de tempos diferentes. O monumento de bronze a Theóphilo Ottoni foi inaugurado em 1953, nas comemorações do centenário; o conjunto passou a abrigar o panteão associado ao fundador. Em 1969, a locomotiva conhecida como Pojixá foi instalada na praça, evocando a Estrada de Ferro Bahia-Minas. O MUVIM registra a construção do Passeio Público, atual Praça Tiradentes, em 1924 e documenta a passagem do bonde pelo local.',
    sources: [['Praça Tiradentes e entorno · MUVIM', 'https://museuvirtualvaledomucuri.com.br/pracatiradenteseentorno/'], ['Praça Tiradentes · Turismo de Minas Gerais', 'https://www.minasgerais.com.br/pt/destinos/teofilo-otoni'], ['Foto da Pojixá · Guilherme Barbosa / CC0', 'https://commons.wikimedia.org/wiki/File:Locomotiva_Pojix%C3%A1_panor%C3%A2mica.jpg']],
    route: 'Praça Tiradentes, Teófilo Otoni, MG'
  },
  camara: {
    category: 'Arquitetura cívica · patrimônio', name: 'Câmara Municipal',
    image: 'https://lirp.cdn-website.com/72f37a27/dms3rep/multi/opt/Ca-mara%2BMunicipal%2B-%2BTeo-filo%2BOtoni-1-1920w.jpg', alt: 'Fachada da Câmara Municipal de Teófilo Otoni', address: 'Praça Tiradentes, 170 · Centro · Teófilo Otoni, MG',
    text: 'O edifício da Câmara integra o conjunto de construções que cercam a Praça Tiradentes. O inventário municipal registra a proteção do prédio; a própria Câmara identifica a Praça Tiradentes como seu endereço. A parada ajuda a ler a relação entre praça, vida pública e arquitetura cívica.',
    sources: [['Câmara Municipal · história e endereço', 'https://teofilootoni.mg.leg.br/page/historia'], ['Câmara Municipal · Portal Minas Gerais', 'https://www.minasgerais.com.br/pt/atracoes/teofilo-otoni/arquitetura/camara-municipal-de-teofilo-otoni'], ['Câmara Municipal · Circuito Turístico das Pedras Preciosas (foto)', 'https://www.pedraspreciosas.tur.br/teofilo-otoni']],
    route: 'Câmara Municipal, Praça Tiradentes 170, Teófilo Otoni, MG'
  },
  catedral: {
    category: 'Arquitetura religiosa · centro', name: 'Catedral Imaculada Conceição',
    image: 'https://lirp.cdn-website.com/72f37a27/dms3rep/multi/opt/Matriz%2B-%2BTeo-filo%2BOtoni-9-1920w.jpg', alt: 'Fachada da Igreja Matriz de Nossa Senhora Imaculada Conceição', address: 'Rua Frei Gonzaga · Centro · Teófilo Otoni, MG',
    text: 'A Catedral da Imaculada Conceição é um dos marcos arquitetônicos e religiosos destacados nos materiais turísticos oficiais do destino. No roteiro, ela amplia a leitura do centro para além das praças cívicas e dos espaços comerciais. Confirme horários de visita e celebrações diretamente com a paróquia.',
    sources: [['Igreja Matriz · Circuito Turístico das Pedras Preciosas', 'https://www.pedraspreciosas.tur.br/en-gb/atracao-turistica/igreja-matriz-de-nossa-senhora-imaculada-conceicao'], ['Turismo de Minas Gerais · Teófilo Otoni', 'https://www.minasgerais.com.br/pt/destinos/teofilo-otoni']],
    route: 'Catedral Imaculada Conceição, Teófilo Otoni, MG'
  },
  casarao: {
    category: 'Patrimônio arquitetônico · cultura viva', name: 'Casa de Cultura · Casarão',
    image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0c/3c/75/e0/espaco-cultural-casarao.jpg?h=400&s=1&w=700', alt: 'Fachada do Casarão, espaço cultural de Teófilo Otoni',
    address: 'Avenida Alberto Laender, 217 · Centro · Teófilo Otoni, MG',
    text: 'Conhecido como Casarão, o edifício de arquitetura do início do século XX é descrito pelo Portal Minas Gerais como uma antiga fazenda da cidade. Hoje abriga a Casa de Cultura e a Biblioteca Pública Municipal. A ficha turística informa entrada franca e possibilidade de visita, exposições e atividades; confirme agenda e acesso antes de ir.',
    experience: ['Confira se há exposição ou atividade cultural acontecendo no dia.', 'Visite a biblioteca e observe os detalhes arquitetônicos do prédio.', 'Peça confirmação sobre visita guiada e acessibilidade antes de se deslocar.'],
    sources: [['Casa de Cultura · Portal Minas Gerais (história, endereço e visita)', 'https://www.minasgerais.com.br/pt/atracoes/teofilo-otoni/casa-de-cultura-de-teofilo-otoni'], ['Prefeitura · Secretaria Municipal de Cultura e Patrimônio Histórico', 'https://www.teofilootoni.mg.gov.br/index.php/secretarias'], ['Foto publicada por visitante · Tripadvisor', 'https://www.tripadvisor.com/Attraction_Review-g2342952-d2372839-Reviews-Casarao_do_SESC-Teofilo_Otoni_State_of_Minas_Gerais.html']],
    route: 'Casa de Cultura, Avenida Alberto Laender 217, Teófilo Otoni, MG'
  },
  germanica: {
    category: 'Imigração · conjunto paisagístico', name: 'Praça Germânica',
    image: 'assets/fotos/vista-teofilo-otoni.jpg',
    alt: 'Vista panorâmica do centro de Teófilo Otoni, não uma fotografia específica da Praça Germânica', address: 'Praça Germânica · Centro · Teófilo Otoni, MG',
    photos: [['https://lirp.cdn-website.com/4d731631/dms3rep/multi/opt/Prac-a-Germa-nica---6623-1920w.jpeg', 'Monumento ao Imigrante e prédio da CEMIG · Caminhos Franciscanos'], ['assets/fotos/vista-teofilo-otoni.jpg', 'Vista panorâmica do centro · Vlad Radu Poenaru / CC BY-SA']],
    text: 'A praça integra o conjunto inventariado pelo município e abriga o Monumento ao Imigrante. O inventário descreve inscrições com nomes de famílias alemãs na base do monumento. A imagem associada a esta ficha é uma vista panorâmica da cidade, não uma foto específica da praça.',
    sources: [['Praça Germânica · Circuito Turístico das Pedras Preciosas', 'https://www.pedraspreciosas.tur.br/atracao-turistica/praca-germanica'], ['Praça Germânica · iPatrimônio', 'https://www.ipatrimonio.org/teofilo-otoni-conjunto-paisagistico-da-praca-germanica/'], ['Teófilo Otoni · Turismo de Minas Gerais', 'https://www.minasgerais.com.br/pt/destinos/teofilo-otoni']],
    route: 'Praça Germânica, Teófilo Otoni, MG'
  },
  mercado: {
    category: 'Cultura alimentar · comércio tradicional', name: 'Mercado Municipal',
    image: 'https://otempo.scene7.com/is/image/sempreeditora/turismo-teofilo_otoni-prepara_gastronomia-sebrae_minas-1755366664?fit=crop&hei=600&wid=800', alt: 'Zezinho do Queijo em sua banca no Mercado Municipal', address: 'Rua Epaminondas Otoni, 318 · Centro · Teófilo Otoni, MG',
    photos: [
      ['https://otempo.scene7.com/is/image/sempreeditora/turismo-teofilo_otoni-prepara_gastronomia-sebrae_minas-1755366664?fit=crop&hei=600&wid=800', 'Zezinho do Queijo, feirante do mercado · O Tempo / Prepara Gastronomia'],
      ['https://www.minasgerais.com.br/imagens/atracoes/1628093491jZr7UQkLDx.jpg', 'Banca de temperos e conservas · Portal Minas Gerais'],
      ['https://www.minasgerais.com.br/imagens/atracoes/1628093494uY4iFaSJOp.jpg', 'Prateleira de licores e cachaças regionais · Portal Minas Gerais']
    ],
    text: 'O Mercado Municipal reúne comércio cotidiano, produtos regionais e relações de longa data entre feirantes e fregueses. A Lei Municipal nº 7.795/2024 declarou patrimônio cultural imaterial a produção e comercialização de produtos gastronômicos e artesanais dos Vales do Mucuri e Jequitinhonha ali representados. A reportagem de O Tempo apresenta Zezinho do Queijo, que trabalha no mercado há mais de seis décadas. Entre os produtos citados pelas fontes estão queijos, requeijão, farinhas, mel, rapaduras, cachaças, carne de sol e artesanato. Horários e serviços precisam de confirmação local.',
    experience: ['Percorra as bancas de queijos, farinhas, temperos e doces regionais.', 'Converse com os feirantes sobre a origem dos produtos e as receitas do Mucuri.', 'Reserve tempo para observar o artesanato e provar algo típico; confirme funcionamento antes da visita.'],
    sources: [['Lei Municipal nº 7.795/2024 · patrimônio imaterial', 'https://sapl.teofilootoni.mg.leg.br/media/sapl/public/normajuridica/2024/9490/lei_7795.pdf'], ['Reportagem O Tempo · Zezinho do Queijo e gastronomia local', 'https://www.otempo.com.br/turismo/2025/8/19/teofilo-otoni-um-destino-para-comer-bem'], ['Mercado Municipal · Turismo de Minas Gerais (endereço, entrada e produtos)', 'https://minasgerais.com.br/pt/atracoes/teofilo-otoni/mercado-municipal-13'], ['Prefeitura · história e memória do Mercado', 'https://www.teofilootoni.mg.gov.br/noticias/mercado-municipal-de-teofilo-otoni-celebra-101-anos-de-historia-tradicao-e-encontros']],
    route: 'Mercado Municipal, Rua Epaminondas Otoni 318, Teófilo Otoni, MG'
  },
  accompedras: {
    category: 'Gemas · feira permanente de artesanato mineral', name: 'Accompedras',
    image: 'assets/fotos/gemas-brasileiras.jpg', alt: 'Gemas brasileiras, imagem de referência; não retrata a feira Accompedras',
    address: 'Rua Engenheiro Antunes, 256 · Centro · ao lado da Praça Tiradentes',
    text: 'A feira permanente oferece uma forma acessível de conhecer o universo mineral de Teófilo Otoni: gemas, lapidação, joalheria e artesanato mineral. O endereço e a visita autoguiada constam no portal oficial de turismo de Minas Gerais. A entidade representa um comércio local especializado; para entender procedência e lapidação, vale conversar com os comerciantes no local.',
    experience: ['Veja peças lapidadas e artesanato mineral de diferentes estilos.', 'Pergunte aos expositores sobre lapidação, procedência e formas de avaliar uma gema.', 'Confirme funcionamento e condições de visita diretamente antes de ir.'],
    sources: [['Foto de referência · Gemas brasileiras · Mauro Cateb / CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Some_Brazilian_gemstones.jpg'], ['Feira Permanente da Accompedras · Portal Minas Gerais', 'https://www.minasgerais.com.br/pt/atracoes/feira-permanente-de-artesanato-mineral-da-accompedras'], ['Compras locais · Caminhos Franciscanos', 'https://www.caminhosfranciscanos.com.br/compras'], ['ACCOMPEDRAS e comércio de gemas · estudo territorial UFMG', 'https://www.escoladoriodoce.fae.ufmg.br/wp-content/uploads/tainacan-items/213/6841/Cartografia_As_Praticas_Locais.pdf#page=12']],
    route: 'Feira Permanente de Artesanato Mineral Accompedras, Rua Engenheiro Antunes 256, Teófilo Otoni, MG'
  },
  papocafe: {
    category: 'Livraria · cafeteria · encontros culturais', name: 'Livraria Papo Café',
    image: 'https://www.teofilootonigastronomico.com.br/imagens/banners/5001c13b73d5acf6fc7bd007fd2736a5.jpg', alt: 'Café e doces servidos na Livraria Papo Café',
    address: 'Rua Dr. Manoel Esteves, 150 · loja 5 · Centro',
    text: 'Livraria e cafeteria que também recebe atividades de leitura e cultura. O Instituto In-Cena documenta os Sábados Literários realizados no espaço, com exposições, conversas e apresentações. É um exemplo de comércio que funciona também como lugar de encontro cultural. Confirme a programação diretamente com o estabelecimento.',
    sources: [['Papo Café · ficha no guia Gastronomia em Foco', 'https://www.teofilootonigastronomico.com.br/restaurantes'], ['Sábados Literários no Papo Café · Instituto In-Cena', 'https://www.incena.org/noticias/sabados-literarios-imagem-memoria'], ['Cadastro de espaços culturais · IFNMG', 'https://mapadasculturas.ifnmg.edu.br/campus/teofilootoni/equipamentos/listar']],
    route: 'Livraria Papo Café, Rua Doutor Manoel Esteves 150, Teófilo Otoni, MG'
  },
  ruadasflores: {
    category: 'Restaurante · confeitaria · memória gastronômica', name: 'Restaurante Rua das Flores',
    image: 'https://www.goot.com.br/img.php?corta=1&img=uploads%2Fd61853cd9a17f73054e1f1dc637586a1.jpg&x=800&y=500', alt: 'Foto do Restaurante Rua das Flores no cadastro do estabelecimento',
    address: 'Rua Dr. Manoel Esteves, 128 · Centro',
    text: 'O guia do Sebrae Minas registra a casa como restaurante, confeitaria e lanchonete, com trajetória iniciada em 1985. A cozinha mistura referências da tradição familiar árabe e ingredientes regionais; entre os pratos divulgados pelo projeto Gastronomia em Foco está a Kafta Mineira. Horários publicados em diretórios podem mudar; confirme antes da visita.',
    sources: [['Cadastro do Restaurante Rua das Flores · foto e endereço', 'https://www.goot.com.br/mg/teofilo-otoni/restaurantes/320/restaurante-rua-das-flores.html'], ['Guia Gastronômico de Teófilo Otoni · Sicoob/Sebrae Minas (p. 68)', 'https://www.sicoob.com.br/documents/3138546/0/Guia%2BGastron%C3%B4mico%2Bde%2BTe%C3%B3filo%2BOtoni.pdf/5ff9c056-e28f-b0ba-1aa2-94837bdeba90?download=true&t=1735301363759#page=68'], ['Restaurante Rua das Flores · Gastronomia em Foco', 'https://www.teofilootonigastronomico.com.br/restaurantes'], ['Pratos do festival · Restaurante Rua das Flores', 'https://www.teofilootonigastronomico.com.br/pratos']],
    route: 'Restaurante Rua das Flores, Rua Doutor Manoel Esteves 128, Teófilo Otoni, MG'
  },
  raynices: {
    category: 'Bar · restaurante · tradição gastronômica', name: 'Raynices Bar e Restaurante',
    image: 'https://img02.restaurantguru.com/c755-food-Raynices-Bar-and-Restaurante.jpg', alt: 'Pratos servidos no Raynices Bar e Restaurante, em Teófilo Otoni',
    address: 'Alameda Rafael Freire de Melo · Castro Pires · Teófilo Otoni, MG',
    text: 'O guia gastronômico local conta que o Raynices está na cidade desde 1987 e destaca a cozinha baiana de Dona Eunice, com referências a Vitória da Conquista. Entre os pratos autorais aparecem o bolinho de moqueca e preparações com tilápia. A fonte turística e o guia apresentam números diferentes para o endereço; por isso a ficha omite o número até confirmação direta. Trate horário e comodidades como sujeitos a atualização.',
    experience: ['Procure no cardápio pratos de inspiração baiana, como o bolinho de moqueca citado no guia.', 'Use o endereço sem numeração para localizar o bairro e confirme o ponto exato e o horário com o restaurante.', 'Considere a parada para refeição, não como um ponto histórico aberto para visitação.'],
    sources: [['Guia Gastronômico de Teófilo Otoni · Sicoob/Sebrae Minas (pp. 66–67)', 'https://www.sicoob.com.br/documents/3138546/0/Guia%2BGastron%C3%B4mico%2Bde%2BTe%C3%B3filo%2BOtoni.pdf/5ff9c056-e28f-b0ba-1aa2-94837bdeba90?download=true&t=1735301363759#page=67'], ['Raynice’s Bar e Restaurante · Turismo de Minas Gerais', 'https://www.minasgerais.com.br/pt/apoio/teofilo-otoni/gastronomia/raynice-bar'], ['Raynices · Gastronomia em Foco (contato e endereço publicados)', 'https://www.teofilootonigastronomico.com.br/restaurantes'], ['Raynices · foto de pratos e ficha no Restaurant Guru', 'https://restaurantguru.com.br/Raynices-Bar-Teofilo-Otoni']],
    route: 'Raynices Bar e Restaurante, Castro Pires, Teófilo Otoni, MG'
  },
  cineteca: {
    category: 'Cinema · lazer cultural', name: 'Cine Teca',
    image: 'https://cdn.prod.website-files.com/65a7e350fe24ae4dd892cf2b/6626518b95704b9ff392907f_53664829278_a795be82e1_c.jpg', alt: 'Público reunido no saguão do Cine Teca para sessão comunitária',
    address: 'Avenida Alfredo Sá · Jardim das Acácias · Teófilo Otoni, MG',
    text: 'Uma opção de lazer que pode completar um passeio com filme, pipoca e atividades culturais. O Instituto In-Cena documentou sessões comunitárias do projeto Cine Pojichá no Cine Teca em 2024. A base ANCINE/OCA lista o cinema na Avenida Alfredo Sá, mas diretórios consultados divergem no número; consulte a programação e confirme o endereço antes de ir.',
    experience: ['Confira a programação atual do cinema antes de montar o passeio.', 'Combine a sessão com um lanche nas opções próximas, verificando horários por conta própria.', 'Confirme a entrada e o endereço exato: as listagens públicas consultadas divergem no número.'],
    sources: [['Sessões do Cine Pojichá · Instituto In-Cena', 'https://www.incena.org/noticias/sessoes---cine-pojicha'], ['Cadastro de cinemas ANCINE/OCA (referência 2026)', 'https://marconacional.com.br/cinemas/mg/teofilo-otoni/']],
    route: 'Cine Teca, Avenida Alfredo Sá, Jardim das Acácias, Teófilo Otoni, MG'
  },
  mapa1866: {
    category: 'Cartografia · acervo histórico', name: 'Philadelphia no mapa de 1866',
    image: 'assets/fotos/mapa-historico-philadelphia.jpg',
    alt: 'Mapa histórico da região de Philadelphia e do Rio Mucuri, 1866', address: 'Vale do Mucuri · Minas Gerais',
    text: 'Esta carta de 1866, de autoria de Carlos Krauss e hoje preservada pelo Leibniz-Institut für Länderkunde, identifica Philadelphia — atual Teófilo Otoni — e representa o território do Mucuri. O mapa permite observar a região dentro de uma geografia histórica mais ampla, anterior à malha urbana contemporânea.',
    sources: [['Mapa de Philadelphia, 1866 · Wikimedia Commons (CC0)', 'https://commons.wikimedia.org/wiki/File:Gebiet_um_Philadelphia,_Flussgebiet_des_Mucury_(Brasilien).jpg'], ['Cartografia histórica do Mucuri · MUVIM', 'https://museuvirtualvaledomucuri.com.br/cartografia-do-mucuri/']],
    route: null
  }
};

const modal = $('#place-dialog');
function showPlace(id) {
  const place = places[id];
  if (!place) return;
  const photos = place.photos || (place.image ? [[place.image, place.alt]] : []);
  const gallery = photos.length ? `<div class="detail-gallery ${photos.length === 1 ? 'detail-gallery--single' : ''}">${photos.map(([src, caption]) => `<figure><img src="${src}" alt="${caption}" loading="lazy"><figcaption>${caption}</figcaption></figure>`).join('')}</div>` : '<div class="detail-placeholder" aria-hidden="true">MAPA CULTURA <span>TEÓFILO OTONI · VALE DO MUCURI</span></div>';
  const experience = place.experience ? `<section class="detail-experience"><b>IDEIAS PARA VIVER A PARADA</b><ul>${place.experience.map(item => `<li>${item}</li>`).join('')}</ul></section>` : '';
  $('#place-detail').innerHTML = `<div class="detail-layout">${gallery}<div class="detail-text"><p class="eyebrow">${place.category.toUpperCase()}</p><h2>${place.name}</h2><p class="detail-address">⌖ ${place.address}</p><p>${place.text}</p>${experience}<div class="detail-sources"><b>FONTES, FOTOS E CONTINUIDADE</b>${place.sources.map(([title, url]) => `<a href="${url}" target="_blank" rel="noreferrer">${title}<span>↗</span></a>`).join('')}<a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.route || place.address)}" target="_blank" rel="noreferrer">Abrir endereço para conferir no mapa<span>↗</span></a></div></div></div>`;
  modal.showModal();
}

function filterPlaces(query) {
  const normalize = value => value.toLocaleLowerCase('pt-BR').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const value = normalize(query.trim());
  let count = 0;
  $$('.place-card').forEach(card => {
    const found = !value || normalize(card.dataset.search).includes(value);
    card.hidden = !found;
    if (found) count++;
  });
  $('#no-results').hidden = count !== 0;
}
$('#place-search').addEventListener('input', event => filterPlaces(event.target.value));

const searchDialog = $('#search-dialog');
$('#search-open').addEventListener('click', () => searchDialog.showModal());
searchDialog.addEventListener('close', () => {
  const query = $('#global-search').value;
  if (query) {
    $('#place-search').value = query;
    filterPlaces(query);
    $('#lugares').scrollIntoView({ behavior: 'smooth' });
  }
});
document.addEventListener('keydown', event => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    if (!searchDialog.open) searchDialog.showModal();
    $('#global-search').focus();
  }
});
document.addEventListener('click', event => {
  const trigger = event.target.closest('[data-place]');
  if (trigger) { showPlace(trigger.dataset.place); return; }
  if (event.target.closest('.dialog-close')) {
    const dialog = event.target.closest('dialog');
    if (dialog?.open) dialog.close();
  }
});
modal.addEventListener('click', event => { if (event.target === modal) modal.close(); });
searchDialog.addEventListener('click', event => { if (event.target === searchDialog) searchDialog.close(); });

const routeChecks = $$('.route-choice input');
const routeNames = Object.fromEntries(Object.entries(places).map(([id, place]) => [id, place.name]));
const routeOrder = ['tiradentes', 'camara', 'catedral', 'casarao', 'germanica', 'mercado', 'accompedras', 'papocafe', 'ruadasflores', 'raynices', 'cineteca'];
let routeSequence = [...routeOrder];
const presets = {
  memoria: ['tiradentes', 'camara', 'catedral', 'casarao', 'germanica'],
  sabores: ['mercado', 'papocafe', 'ruadasflores', 'raynices'],
  cultura: ['tiradentes', 'papocafe', 'cineteca', 'accompedras'],
  completo: routeOrder
};
const ticketStops = {
  tiradentes: { minutes: 35, activity: 'Observe a locomotiva Pojixá e percorra o conjunto de monumentos da praça.' },
  camara: { minutes: 20, activity: 'Repare na arquitetura cívica e na relação do edifício com a praça.' },
  catedral: { minutes: 25, activity: 'Veja a fachada e os detalhes arquitetônicos; respeite os horários de celebrações.' },
  casarao: { minutes: 45, activity: 'Confira exposições e atividades do dia; aproveite a biblioteca e o casarão.' },
  germanica: { minutes: 25, activity: 'Encontre o Monumento ao Imigrante e observe as inscrições descritas no inventário.' },
  mercado: { minutes: 50, activity: 'Explore bancas, converse com feirantes e descubra produtos do Mucuri.', food: 'Queijos, requeijão, farinhas, mel, rapaduras, cachaças e carne de sol são citados nas fontes.' },
  accompedras: { minutes: 35, activity: 'Veja gemas, lapidação e artesanato; converse com os comerciantes sobre as peças.' },
  papocafe: { minutes: 45, activity: 'Uma pausa para café e livros; confirme cardápio e programação cultural.' },
  ruadasflores: { minutes: 60, activity: 'Combine refeição, confeitaria ou lanche; o guia registra a casa desde 1985.', food: 'A Kafta Mineira aparece entre os pratos divulgados pelo projeto Gastronomia em Foco.' },
  raynices: { minutes: 75, activity: 'Faça uma pausa para refeição e conheça a trajetória gastronômica da casa.', food: 'O guia destaca bolinho de moqueca e pratos com tilápia; confirme o cardápio atual.' },
  cineteca: { minutes: 120, activity: 'Consulte a programação de sessões e confirme o endereço antes de se deslocar.', food: 'Filmes e horários não estão conectados a uma fonte ao vivo neste protótipo.' }
};
let ticketIndex = 0;
function selectedRoute() { const checked = new Set(routeChecks.filter(input => input.checked).map(input => input.value)); return routeSequence.filter(id => checked.has(id)); }
function drawTicket(ids = selectedRoute()) {
  const ticket = $('#ticket-card');
  const totalMinutes = ids.reduce((sum, id) => sum + (ticketStops[id]?.minutes || 30), 0);
  $('#ticket-total').textContent = String(ids.length).padStart(2, '0');
  $('#ticket-duration').textContent = totalMinutes ? `${Math.floor(totalMinutes / 60)}H${String(totalMinutes % 60).padStart(2, '0')}` : '—';
  $('#ticket-sequence').textContent = ids.length ? `01 — ${String(ids.length).padStart(2, '0')}` : '00 — 00';
  const hasStops = ids.length > 0;
  if (!hasStops) {
    $('#ticket-prev').disabled = true;
    $('#ticket-next').disabled = true;
    $('#ticket-counter').textContent = 'Escolha uma parada';
    $('#ticket-progress-fill').style.width = '0%';
    ticket.innerHTML = '<div class="ticket-empty">Escolha as paradas que combinam com você e seu ingresso aparece aqui.</div>';
    return;
  }
  ticketIndex = Math.max(0, Math.min(ticketIndex, ids.length - 1));
  $('#ticket-prev').disabled = ticketIndex === 0;
  $('#ticket-next').disabled = ticketIndex === ids.length - 1;
  const id = ids[ticketIndex];
  const place = places[id];
  const details = ticketStops[id] || { minutes: 30, activity: place.experience?.[0] || 'Explore o lugar e suas histórias.' };
  const history = place.text.split(/(?<=[.!?])\s/)[0];
  const schedule = id === 'cineteca' ? 'Sessões e filmes em cartaz: consulte o canal oficial do cinema.' : 'Horário de visita: não confirmado nesta ficha; confirme antes de sair.';
  const food = details.food ? `<div class="ticket-food"><b>${id === 'mercado' || id === 'raynices' || id === 'ruadasflores' ? 'SABORES E CARDÁPIO' : 'PAUSA NO CAMINHO'}</b><p>${details.food}</p></div>` : '';
  ticket.innerHTML = `<div class="ticket-photo"><img src="${(place.photos?.[0]?.[0]) || place.image}" alt="${place.photos?.[0]?.[1] || place.alt}" /><span>PARADA ${String(ticketIndex + 1).padStart(2, '0')} / ${String(ids.length).padStart(2, '0')}</span></div><div class="ticket-information"><div class="ticket-kicker">${place.category.toUpperCase()}</div><h4>${place.name}</h4><p class="ticket-address">⌖ ${place.address}</p><div class="ticket-facts"><span>⌛ <b>${details.minutes} min</b><small>permanência sugerida</small></span><span>◷ <b>Confirmar</b><small>${schedule}</small></span></div><div class="ticket-story"><b>UMA CAMADA DE HISTÓRIA</b><p>${history}</p></div>${food}<div class="ticket-activity"><b>VIVA A PARADA</b><p>${details.activity}</p></div><div class="ticket-actions"><button type="button" data-place="${id}">Abrir história completa ↗</button><a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.route || place.address)}" target="_blank" rel="noreferrer">Ver localização ↗</a></div></div>`;
  $('#ticket-counter').textContent = `PARADA ${ticketIndex + 1} DE ${ids.length}`;
  $('#ticket-progress-fill').style.width = `${((ticketIndex + 1) / ids.length) * 100}%`;
}
$('#ticket-prev').addEventListener('click', () => { ticketIndex--; drawTicket(); });
$('#ticket-next').addEventListener('click', () => { ticketIndex++; drawTicket(); });
let ticketTouchStart = 0;
$('#ticket-card').addEventListener('touchstart', event => { ticketTouchStart = event.changedTouches[0].clientX; }, { passive: true });
$('#ticket-card').addEventListener('touchend', event => {
  const delta = event.changedTouches[0].clientX - ticketTouchStart;
  if (Math.abs(delta) < 45) return;
  const ids = selectedRoute();
  ticketIndex = Math.max(0, Math.min(ids.length - 1, ticketIndex + (delta < 0 ? 1 : -1)));
  drawTicket(ids);
}, { passive: true });
function drawRoute() {
  const ids = selectedRoute();
  $('#route-count').textContent = `${ids.length} ${ids.length === 1 ? 'parada' : 'paradas'}`;
  $('#itinerary-list').innerHTML = ids.map((id, index) => `<li><span>${String(index + 1).padStart(2, '0')}</span><b>${routeNames[id]}</b><span class="itinerary-reorder"><button type="button" data-move="up" data-id="${id}" aria-label="Mover ${routeNames[id]} para cima" ${index === 0 ? 'disabled' : ''}>↑</button><button type="button" data-move="down" data-id="${id}" aria-label="Mover ${routeNames[id]} para baixo" ${index === ids.length - 1 ? 'disabled' : ''}>↓</button></span></li>`).join('');
  const canNavigate = ids.length >= 2;
  $('#route-open').toggleAttribute('aria-disabled', !canNavigate);
  $('#route-open').classList.toggle('is-disabled', !canNavigate);
  $('#route-save').disabled = !canNavigate;
  try {
    const saved = JSON.parse(localStorage.getItem('mapa-cultura-rota-salva') || 'null');
    const same = Array.isArray(saved) && JSON.stringify(saved) === JSON.stringify(ids);
    $('#route-save').textContent = same ? '♥ Roteiro salvo neste aparelho' : '♡ Salvar roteiro neste aparelho';
    $('#route-save').setAttribute('aria-pressed', same ? 'true' : 'false');
  } catch { $('#route-save').textContent = '♡ Salvar roteiro neste aparelho'; }
  $('#route-hint').textContent = canNavigate ? 'A ordem escolhida será enviada ao Google Maps para navegação a pé.' : 'Selecione pelo menos duas paradas para abrir um percurso.';
  if (canNavigate) {
    const addresses = ids.map(id => places[id].route);
    const params = new URLSearchParams({ api: '1', origin: addresses[0], destination: addresses.at(-1), travelmode: 'walking' });
    if (addresses.length > 2) params.set('waypoints', addresses.slice(1, -1).join('|'));
    $('#route-open').href = `https://www.google.com/maps/dir/?${params.toString()}`;
  } else {
    $('#route-open').href = '#roteiro';
  }
  drawTicket(ids);
}
routeChecks.forEach(input => input.addEventListener('change', drawRoute));
$('#itinerary-list').addEventListener('click', event => {
  const button = event.target.closest('[data-move]');
  if (!button) return;
  const ids = selectedRoute();
  const from = ids.indexOf(button.dataset.id);
  const to = from + (button.dataset.move === 'up' ? -1 : 1);
  if (from < 0 || to < 0 || to >= ids.length) return;
  [ids[from], ids[to]] = [ids[to], ids[from]];
  routeSequence = [...ids, ...routeOrder.filter(id => !ids.includes(id))];
  drawRoute();
});
$$('[data-preset]').forEach(button => button.addEventListener('click', () => {
  const ids = presets[button.dataset.preset];
  routeSequence = [...ids, ...routeOrder.filter(id => !ids.includes(id))];
  routeChecks.forEach(input => { input.checked = ids.includes(input.value); });
  drawRoute();
}));
$('#route-save').addEventListener('click', event => {
  const key = 'mapa-cultura-rota-salva';
  try {
    localStorage.setItem(key, JSON.stringify(selectedRoute()));
    drawRoute();
  } catch { event.currentTarget.textContent = 'Não foi possível salvar neste navegador'; }
});
try {
  const saved = JSON.parse(localStorage.getItem('mapa-cultura-rota-salva') || 'null');
  if (Array.isArray(saved)) {
    routeSequence = [...saved, ...routeOrder.filter(id => !saved.includes(id))];
    routeChecks.forEach(input => { input.checked = saved.includes(input.value); });
  }
} catch { /* O protótipo continua utilizável sem armazenamento local. */ }
drawRoute();
