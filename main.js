document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('form');
    const inputs = document.querySelectorAll('input, select');

    // 1. Validation visuelle en temps réel lors de la saisie
    inputs.forEach(input => {
        input.addEventListener('input', () => {
            if (input.checkValidity()) {
                input.style.borderColor = '#06b6d4'; // Vert/Cyan si valide
                input.style.boxShadow = '0 0 8px rgba(6, 182, 212, 0.3)';
            } else {
                input.style.borderColor = '#ef4444'; // Rouge si invalide (ex: âge négatif)
                input.style.boxShadow = '0 0 8px rgba(239, 68, 68, 0.3)';
            }
        });
    });

    // 2. Gestion de la soumission du formulaire
    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Empêche le rechargement de la page

        // Récupération des données du formulaire
        const formData = {
            nom: document.getElementById('lastname').value,
            prenom: document.getElementById('firstname').value,
            age: document.getElementById('age').value,
            sexe: document.getElementById('gender').value
        };

        // Effet visuel de succès sur le bouton
        const button = form.querySelector('button');
        const originalText = button.textContent;
        
        button.style.background = 'linear-gradient(90deg, #10b981, #34d399)'; // Changement en vert succès
        button.textContent = '✓ Inscription Réussie !';
        button.disabled = true;

        // Affichage des données dans la console (pour le développement)
        console.log('%c🚀 Données reçues :', 'color: #06b6d4; font-weight: bold; font-size: 14px;', formData);

        // Réinitialisation du bouton après 3 secondes
        setTimeout(() => {
            button.style.background = 'linear-gradient(90deg, #06b6d4, #22d3ee)';
            button.textContent = originalText;
            button.disabled = false;
            form.reset();
            
            // Remet les bordures d'origine
            inputs.forEach(input => {
                input.style.borderColor = '#334155';
                input.style.boxShadow = 'none';
            });
        }, 3000);
    });

    // 3. Effet bonus : Micro-interactivité de fond au clic sur la page
    document.body.addEventListener('click', (e) => {
        // Crée une petite particule de lumière cyan au clic
        const ripple = document.createElement('div');
        ripple.className = 'click-ripple';
        ripple.style.left = `${e.clientX - 10}px`;
        ripple.style.top = `${e.clientY - 10}px`;
        document.body.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    });
});
