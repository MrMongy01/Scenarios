function show(resultId) {
  // Encontrar el elemento resultado
  const resultElement = document.getElementById(resultId);
  if (!resultElement) return;

  // Encontrar la tarjeta contenedora más cercana
  const card = resultElement.closest('.card');
  if (!card) {
    resultElement.style.display = 'block';
    return;
  }

  // Ocultar SOLO los resultados dentro de ESTA tarjeta
  card.querySelectorAll('.result').forEach(el => {
    el.style.display = 'none';
  });

  // Mostrar el que queremos
  resultElement.style.display = 'block';
}