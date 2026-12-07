document.getElementById('programmingForm').addEventListener('submit', function(event) {
// Zapobiega domyślnej akcji przeglądarki (przeładowaniu strony lub wysłaniu do serwera)
event.preventDefault();
// Tworzy obiekt FormData, który zbiera wszystkie dane z formularza
const formData = new FormData(this);
// Tworzy obiekt do przechowywania przetworzonych danych
const data = {};
// Iteruje przez dane z FormData
formData.forEach((value, key) => {
// Obsługa checkboxów (zbieranie wartości do tablicy)
if (key === 'tech') {
if (!data[key]) {
data[key] = [];
}
data[key].push(value);
} else {
// Standardowa obsługa pozostałych pól
data[key] = value;
}
});
// Wyświetla zebrane dane w JSON (dla lepszej czytelności)
const output = JSON.stringify(data, null, 2);
// Wstawia wynik do elementu HTML
document.getElementById('resultsOutput').textContent = output;
// Pokazuje kontener z wynikami
document.querySelector('.results-container').style.display = 'block';
// Przewija stronę do wyników (opcjonalne)
document.querySelector('.results-container').scrollIntoView({behavior: 'smooth' });
});
