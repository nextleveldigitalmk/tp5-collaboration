const produits = [
    { id: 1, nom: 'Clavier mécanique', categorie: 'Informatique', prix: 450 },
    { id: 2, nom: 'Souris sans fil', categorie: 'Informatique', prix: 120 },
    { id: 3, nom: 'Écran 24 pouces', categorie: 'Informatique', prix: 1300 },
    { id: 4, nom: 'Lampe de bureau', categorie: 'Maison', prix: 180 },
    { id: 5, nom: 'Cafetière', categorie: 'Maison', prix: 350 },
    { id: 6, nom: 'Tapis de yoga', categorie: 'Sport', prix: 150 },
    { id: 7, nom: 'Ballon de football', categorie: 'Sport', prix: 90 },
    { id: 8, nom: 'Haltères 10 kg', categorie: 'Sport', prix: 260 }
];

const filtres = [];
const conteneur = document.getElementById('liste-produits');

function afficher(liste) {
    if (liste.length === 0) {
        conteneur.innerHTML = '<p class="text-muted">Aucun produit trouvé.</p>';
        return;
    }

    conteneur.innerHTML = liste.map((produit) => `
        <div class="col-md-3">
            <div class="card h-100 shadow-sm">
                <div class="card-body">
                    <span class="badge bg-secondary mb-2">${produit.categorie}</span>
                    <h5 class="card-title">${produit.nom}</h5>
                    <p class="card-text">${produit.prix} DH</p>
                </div>
            </div>
        </div>`).join('');
}

function appliquerFiltres() {
    let resultat = produits;

    filtres.forEach((filtre) => {
        resultat = filtre(resultat);
    });

    afficher(resultat);
}
