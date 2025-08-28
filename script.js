// Exemple simple pour ajouter une classe au survol (pas nécessaire si le CSS gère tout)
const menuDeroulantItems = document.querySelectorAll('.menu-deroulant');

menuDeroulantItems.forEach(item => {
  item.addEventListener('mouseover', () => {
    item.classList.add('active'); // Ajouter une classe pour appliquer d'autres styles CSS
  });

  item.addEventListener('mouseout', () => {
    item.classList.remove('active');
  });
});

function toggleModal(modalId) {
    const modal = document.getElementById(`modal-${modalId}`);
    const button = document.querySelector(`.card-container 
                                           .card:nth-child(${modalId}) 
                                           .card-button`);

    if (modal.style.display === "block") {
        modal.style.display = "none";
        button.textContent = "En savoir plus...";
    } else {
        modal.style.display = "block";
        button.textContent = "Afficher moins...";
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(`modal-${modalId}`);
    modal.style.display = "none";
    const button = document.querySelector(`.card-container 
                .card:nth-child(${modalId}) .card-button`);
    button.textContent = "En savoir plus...";
}

// Exemple : Afficher un message au clic sur un lien
document.querySelectorAll('.footer-links a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault(); // Empêche la navigation par défaut
        alert(`Vous avez cliqué sur : ${this.textContent}`);
    });
});

 function toggleMenu(hamburger){
    hamburger.classList.toggle("active");
    document.querySelector(".navmenu").classList.toggle("active");
  }
  function toggleDropdown(element){
    element.classList.toggle("active");
  }