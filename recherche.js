const champRecherche = document.getElementById('recherche');

filtres.push((liste) => {
    const terme = champRecherche.value.trim().toLowerCase();
    return liste.filter((produit) => produit.nom.toLowerCase().includes(terme));
});

champRecherche.addEventListener('input', appliquerFiltres);
