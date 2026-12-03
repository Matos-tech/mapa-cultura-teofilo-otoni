const form = document.querySelector('#contribution-form');
const input = document.querySelector('#contribution-files');
const preview = document.querySelector('#media-preview');
const status = document.querySelector('#form-status');
let objectUrls = [];

input.addEventListener('change', () => {
  objectUrls.forEach(URL.revokeObjectURL);
  objectUrls = [];
  preview.replaceChildren();
  const files = [...input.files];
  if (files.length > 3) {
    input.value = '';
    status.textContent = 'Escolha no máximo três arquivos.';
    return;
  }
  status.textContent = '';
  files.forEach(file => {
    const url = URL.createObjectURL(file);
    objectUrls.push(url);
    const figure = document.createElement('figure');
    const media = document.createElement(file.type.startsWith('video/') ? 'video' : 'img');
    media.src = url;
    if (media.tagName === 'VIDEO') { media.controls = true; media.preload = 'metadata'; }
    else media.alt = `Pré-visualização: ${file.name}`;
    const caption = document.createElement('figcaption');
    caption.textContent = `${file.name} · ${(file.size / (1024 * 1024)).toFixed(1)} MB`;
    figure.append(media, caption);
    preview.append(figure);
  });
});

form.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const entry = {
    kind: data.get('kind'),
    title: data.get('title').trim(),
    description: data.get('description').trim(),
    author: data.get('author').trim(),
    contact: data.get('contact').trim(),
    source: data.get('source').trim(),
    selectedFiles: [...input.files].map(file => file.name),
    savedAt: new Date().toISOString()
  };
  try {
    const key = 'mapa-cultura-contribuicoes';
    const entries = JSON.parse(localStorage.getItem(key) || '[]');
    entries.unshift(entry);
    localStorage.setItem(key, JSON.stringify(entries.slice(0, 20)));
    status.textContent = 'Sugestão guardada neste navegador. Ela ainda não foi enviada à equipe; este protótipo não possui servidor de recebimento.';
    form.reset();
    preview.replaceChildren();
    objectUrls.forEach(URL.revokeObjectURL);
    objectUrls = [];
  } catch {
    status.textContent = 'Não foi possível guardar os dados neste navegador. Nenhuma informação foi enviada.';
  }
});
