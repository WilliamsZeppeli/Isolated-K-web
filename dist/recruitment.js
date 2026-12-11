(() => {
  const form = document.getElementById('recruitment-form');
  const byId = id => document.getElementById(id);
  const main = byId('main-role'), second = byId('second-role'), weak = byId('weak-role');
  const characters = byId('characters');
  function validate() {
    second.setCustomValidity(second.value && second.value === main.value ? 'Elige un segundo rol diferente al principal.' : '');
    weak.setCustomValidity(weak.value && (weak.value === main.value || weak.value === second.value) ? 'El rol más débil debe ser diferente de tus roles más fuertes.' : '');
    const names = characters.value.split(/[,;\n]+/).map(name => name.trim()).filter(Boolean);
    byId('characters-count').textContent = `${names.length} de 10 personajes`;
    characters.setCustomValidity(names.length !== 10 ? 'Escribe exactamente 10 personajes, separados por comas o saltos de línea.' : new Set(names.map(name => name.toLocaleLowerCase())).size !== 10 ? 'Escribe 10 personajes diferentes.' : '');
    for (const id of ['player-name', 'discord', 'reason']) {
      const field = byId(id);
      field.setCustomValidity(field.value.trim() ? '' : 'Completa este campo.');
    }
    form.elements._subject.value = [byId('player-name').value.trim(), byId('peak-rank').value, main.value].join(', ');
  }
  byId('form-next').value = new URL('solicitud-enviada.html', window.location.href).href;
  form.addEventListener('input', validate);
  form.addEventListener('change', validate);
  form.addEventListener('submit', event => {
    validate();
    if (!form.reportValidity()) event.preventDefault();
  });
  validate();
})();
