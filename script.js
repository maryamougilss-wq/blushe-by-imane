const prixProduit = 129;
const fraisLivraison = 0;
const selectVille = document.getElementById('ville');
const fraisText = document.getElementById('frais-livraison');
const totalText = document.getElementById('total-estime');
const orderForm = document.getElementById('orderForm');

function mettreAJourResume() {
    fraisText.textContent = "Gratuite (0 DH)";
    totalText.textContent = (prixProduit + fraisLivraison) + " DH";
}

mettreAJourResume();

selectVille.addEventListener('change', mettreAJourResume);

orderForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const prenom = document.getElementById('prenom').value;
    const tel = document.getElementById('telephone').value;
    const villeText = selectVille.options[selectVille.selectedIndex].text;

    if (tel.length < 10) {
        alert("Erreur : Veuillez entrer un numéro de téléphone valide (10 chiffres).");
        return;
    }

    alert(Merci ${prenom} ! 💖\nVotre commande "Cheeky Blush" est confirmée.\nVille : ${villeText}\nLivraison : Gratuite\nTotal : ${prixProduit} DH\nNous vous contacterons bientôt au ${tel}.);

    orderForm.reset();
    mettreAJourResume();
});
