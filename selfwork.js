
let inputTitolo = document.getElementById('titolo');
let textareaParagrafo = document.getElementById('paragrafo');
let bottoneCrea = document.getElementById('btn-crea');
let contenitoreArticoli = document.getElementById('contenitore-articoli');

bottoneCrea.addEventListener('click', function() {
    let valoreTitolo = inputTitolo.value.trim();
    let valoreParagrafo = textareaParagrafo.value.trim();

    if (valoreTitolo === "" || valoreParagrafo === "") {
        alert("Attenzione: sia il titolo che il paragrafo devono essere compilati!");
        return; 
    }

    let nuovoArticolo = document.createElement('div');
    nuovoArticolo.classList.add('articolo'); 

    let tagTitolo = document.createElement('h2');
    tagTitolo.textContent = valoreTitolo;

    let tagParagrafo = document.createElement('p');
    tagParagrafo.textContent = valoreParagrafo;

    nuovoArticolo.appendChild(tagTitolo);
    nuovoArticolo.appendChild(tagParagrafo);

    contenitoreArticoli.appendChild(nuovoArticolo);

    inputTitolo.value = "";
    textareaParagrafo.value = "";
});