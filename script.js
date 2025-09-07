

const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const mobileMenu = document.getElementById('mobileMenu');

// Gestion du clic sur le bouton hamburger
mobileMenuToggle.addEventListener('click', function() {
    this.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    
    // Empêcher le scroll quand le menu est ouvert
    if (mobileMenu.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
});

// Fermer le menu au clic sur un lien
const mobileMenuLinks = document.querySelectorAll('.mobile-menu a');
mobileMenuLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenuToggle.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// Fermer avec la touche Escape
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
        mobileMenuToggle.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// Fonction principale de validation du formulaire
        function validerFormulaire() {
            // Récupération des éléments du formulaire
            const prenom = document.getElementById('prenom');
            const nom = document.getElementById('nom');
            const sujet = document.getElementById('sujet');
            const message = document.getElementById('message');
            
            // Variable pour suivre si le formulaire est valide
            let formulaireValide = true;
            let champsManquants = [];
            
            // Fonction helper pour valider un champ
            function validerChamp(element, nomChamp) {
                const valeur = element.value.trim(); // Supprime les espaces en début/fin
                const errorElement = document.getElementById(`error-${element.id}`);
                
                if (valeur === '') {
                    // Le champ est vide
                    element.classList.add('error');
                    errorElement.style.display = 'block';
                    champsManquants.push(nomChamp);
                    formulaireValide = false;
                } else {
                    // Le champ est rempli
                    element.classList.remove('error');
                    errorElement.style.display = 'none';
                }
            }
            
            // Validation de chaque champ
            validerChamp(prenom, 'Prénom');
            validerChamp(nom, 'Nom');
            validerChamp(sujet, 'Sujet');
            validerChamp(message, 'Message');
            
            // Si le formulaire n'est pas valide, afficher la popup
            if (!formulaireValide) {
                afficherPopupErreur(champsManquants);
                return false;
            }
            
            return true;
        }
        
        // Fonction pour afficher la popup d'erreur
        function afficherPopupErreur(champsManquants) {
            const popup = document.getElementById('popupOverlay');
            const messagePopup = document.getElementById('popupMessage');
            
            let message = 'Les champs suivants sont obligatoires :\n\n';
            message += '• ' + champsManquants.join('\n• ');
            
            messagePopup.innerHTML = message.replace(/\n/g, '<br>');
            popup.style.display = 'flex';
        }
        
        // Fonction pour fermer la popup
        function fermerPopup() {
            document.getElementById('popupOverlay').style.display = 'none';
        }
        
        // Fonction pour afficher le message de succès
        function afficherSucces() {
            const successMessage = document.getElementById('successMessage');
            successMessage.style.display = 'block';
            
            // Faire défiler vers le message de succès
            successMessage.scrollIntoView({ behavior: 'smooth' });
            
            // Masquer le message après 5 secondes
            setTimeout(() => {
                successMessage.style.display = 'none';
            }, 5000);
        }
        
        // Fonction pour réinitialiser le formulaire
        function reinitialiserFormulaire() {
            document.getElementById('contactForm').reset();
            
            // Supprimer toutes les classes d'erreur
            const champsErreur = document.querySelectorAll('.error');
            champsErreur.forEach(champ => champ.classList.remove('error'));
            
            // Masquer tous les messages d'erreur
            const messagesErreur = document.querySelectorAll('.error-message');
            messagesErreur.forEach(message => message.style.display = 'none');
        }
        
        // Validation en temps réel (optionnelle)
        function ajouterValidationTempsReel() {
            const champs = ['prenom', 'nom', 'sujet', 'message'];
            
            champs.forEach(champId => {
                const champ = document.getElementById(champId);
                const errorElement = document.getElementById(`error-${champId}`);
                
                champ.addEventListener('blur', function() {
                    if (this.value.trim() === '') {
                        this.classList.add('error');
                        errorElement.style.display = 'block';
                    } else {
                        this.classList.remove('error');
                        errorElement.style.display = 'none';
                    }
                });
                
                champ.addEventListener('input', function() {
                    if (this.value.trim() !== '') {
                        this.classList.remove('error');
                        errorElement.style.display = 'none';
                    }
                });
            });
        }
        
        // Gestionnaire d'événement pour la soumission du formulaire
        document.getElementById('contactForm').addEventListener('submit', function(e) {
            e.preventDefault(); // Empêche la soumission par défaut
            
            console.log('Tentative de soumission du formulaire...');
            
            if (validerFormulaire()) {
                console.log('Formulaire valide ! Envoi en cours...');
                
                // Simuler l'envoi (remplacez par votre logique d'envoi)
                const bouton = document.getElementById('submitBtn');
                bouton.disabled = true;
                bouton.textContent = 'Envoi en cours...';
                
                // Simulation d'un délai d'envoi
                setTimeout(() => {
                    afficherSucces();
                    reinitialiserFormulaire();
                    bouton.disabled = false;
                    bouton.textContent = 'Envoyer';
                    
                    console.log('Message envoyé avec succès !');
                }, 1500);
            } else {
                console.log('Formulaire invalide, popup affichée.');
            }
        });
        
        // Fermer la popup en cliquant à l'extérieur
        document.getElementById('popupOverlay').addEventListener('click', function(e) {
            if (e.target === this) {
                fermerPopup();
            }
        });
        
        // Fermer la popup avec la touche Échap
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                fermerPopup();
            }
        });
        
        // Initialiser la validation en temps réel quand la page est chargée
        document.addEventListener('DOMContentLoaded', function() {
            ajouterValidationTempsReel();
            console.log('Système de validation initialisé.');
        });
