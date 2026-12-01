(() => {
  // Preencha os espaços ou acrescente objetos para publicar outros momentos.
  const moments = [
    { title: '', photo: '', alt: '', date: '', context: '', meaning: '' },
    { title: '', photo: '', alt: '', date: '', context: '', meaning: '' },
    { title: '', photo: '', alt: '', date: '', context: '', meaning: '' },
  ];

  const gallery = document.getElementById('galeria');
  const grid = gallery.querySelector('.memory-grid');
  const dialog = gallery.querySelector('.memory-dialog');
  const photo = dialog.querySelector('img');
  const headline = dialog.querySelector('h3');
  const date = dialog.querySelector('.memory-date');
  const context = dialog.querySelector('.memory-context');
  const meaning = dialog.querySelector('.memory-meaning');
  let opener;

  function openMoment(moment, button) {
    opener = button;
    photo.src = moment.photo;
    photo.alt = moment.alt;
    headline.textContent = moment.title;
    date.textContent = moment.date;
    date.hidden = !moment.date;
    context.textContent = moment.context;
    context.hidden = !moment.context;
    meaning.textContent = moment.meaning;
    meaning.hidden = !moment.meaning;
    dialog.querySelector('h4').hidden = !moment.meaning;
    dialog.showModal();
  }

  for (const moment of moments) {
    const card = document.createElement(moment.photo ? 'button' : 'div');
    card.className = 'memory-card';
    if (moment.photo) {
      card.type = 'button';
      card.setAttribute('aria-haspopup', 'dialog');
      const image = document.createElement('img');
      image.src = moment.photo;
      image.alt = '';
      image.loading = 'lazy';
      card.append(image);
      card.addEventListener('click', () => openMoment(moment, card));
    } else {
      const placeholder = document.createElement('div');
      placeholder.className = 'memory-placeholder';
      placeholder.textContent = 'Espaço para foto';
      card.append(placeholder);
    }

    const title = document.createElement('span');
    title.className = 'memory-label';
    title.textContent = moment.title || (moment.photo ? 'Ver momento' : 'Em breve');
    card.append(title);
    grid.append(card);
  }

  dialog.addEventListener('close', () => opener?.focus({ preventScroll: true }));
})();