function startListening() {
  if (typeof annyang === 'undefined') { alert('Annyang not loaded'); return; }

  annyang.removeCommands(); // clear old commands before re-adding

  const commands = {
    'hello': () => alert('Hello World'),
    'change the color to *color': (color) => {
      document.body.style.backgroundColor = color;
    },
    'navigate to *page': (page) => {
      const p = page.toLowerCase().trim();
      if (p === 'home')   window.location.href = 'index.html';
      else if (p === 'stocks') window.location.href = 'stocks.html';
      else if (p === 'dogs')   window.location.href = 'dogs.html';
      else alert(`Page "${page}" not found`);
    }
  };

  if (typeof lookupStockFromVoice === 'function') {
    commands['lookup *stock'] = (stock) => lookupStockFromVoice(stock.toUpperCase().trim());
  }
  if (typeof loadDogBreedFromVoice === 'function') {
    commands['load dog breed *breed'] = (breed) => loadDogBreedFromVoice(breed);
  }

  annyang.addCommands(commands);
  annyang.start({ autoRestart: true, continuous: true });
}

function stopListening() {
  if (typeof annyang !== 'undefined') annyang.abort();
}