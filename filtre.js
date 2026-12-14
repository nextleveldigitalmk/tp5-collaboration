const champCategorie = document.getElementById('filtre-categorie');

filtres.push((liste) => {
    const categorie = champCategorie.value;
    return categorie === '' ? liste : liste.filter((produit) => produit.categorie === categorie);
});

champCategorie.addEventListener('change', appliquerFiltres);
