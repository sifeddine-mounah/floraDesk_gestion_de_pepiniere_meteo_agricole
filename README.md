FloraDesk 🌱


FloraDesk est une application web de gestion d'inventaire destinée à une
pépinière spécialisée dans les plantes ornementales, aromatiques et
fruitières.

Le projet a été réalisé dans le cadre d'un brief Front-End individuel
sur 5 jours (du 30 novembre au 4 décembre 2026). L'objectif est de
remplacer le suivi manuel des stocks par une interface simple,
responsive et dynamique.
🎯 Objectifs
- Consulter l'inventaire des plantes chargé depuis une source JSON.
- Ajouter, modifier et supprimer des plantes sans recharger la page.
- Repérer rapidement les plantes dont le stock est critique.
- Rechercher, filtrer et trier les plantes.
- Suivre les indicateurs clés de l'inventaire.
- Consulter les conditions météorologiques d'une ville grâce à une API
  publique.
✨ Fonctionnalités
Gestion de l'inventaire
- Chargement initial des plantes depuis plants.json.
- Affichage des plantes sous forme de cartes.
- Ajout, modification et suppression d'une plante.
- Validation des champs du formulaire.
- Image facultative avec image de remplacement si nécessaire.
- Badge Stock critique lorsque la quantité est inférieure ou égale
  à 5.
Tableau de bord et indicateurs
Les indicateurs sont calculés à partir des données de l'inventaire :
- Nombre de références.
- Quantité totale en stock.
- Valeur financière totale du stock (DH).
- Nombre de plantes en stock critique.
Recherche, filtres et tri
- Recherche par nom commun ou nom scientifique.
- Filtrage par catégorie.
- Tri par nom, prix ou quantité en stock.
Météo
- Recherche d'une ville.
- Récupération des coordonnées de la ville avec l'API de géocodage
  Open-Meteo.
- Récupération des données météorologiques avec l'API Forecast
  d'Open-Meteo.
- Affichage des informations météo disponibles et d'un conseil
  d'entretien adapté.
🛠️ Technologies utilisées
- HTML5
- Tailwind CSS
- JavaScript Vanilla (sans framework)
- Fetch API (async / await)
- JSON
- Open-Meteo --- API météo et géocodage
- Git et GitHub
📁 Structure du projet
floraDesk/
├── assets/
│   └── placeholder.png
├── css/
│   ├── input.css
│   └── output.css
├── js/
│   └── script.js
├── index.html
├── plants.json
└── README.md
Adaptez cette arborescence si certains fichiers ou dossiers de votre
version du projet portent un autre nom.
🚀 Installation et lancement
1. Cloner le dépôt
git clone https://github.com/sifeddine-mounah/floraDesk_gestion_de_pepiniere_meteo_agricole.git
2. Ouvrir le projet
cd floraDesk_gestion_de_pepiniere_meteo_agricole
3. Installer les dépendances de développement
Le projet utilise Tailwind CSS via sa CLI. Si les dépendances ne sont
pas déjà installées :
npm install
npm install -D tailwindcss @tailwindcss/cli
4. Générer le CSS
À la racine du projet, lancer :
npx @tailwindcss/cli -i ./css/input.css -o ./css/output.css --watch
Laisser ce terminal ouvert pendant le développement afin que Tailwind
actualise le fichier CSS.
5. Lancer l'application
Ouvrir index.html avec un serveur local (par exemple l'extension
Live Server de VS Code).
Conseil : utiliser un serveur local plutôt que d'ouvrir directement le
fichier HTML, notamment pour permettre le chargement de plants.json
avec fetch().

🌦️ API Open-Meteo
FloraDesk utilise les services publics d'Open-Meteo, sans clé API :
- Géocodage : https://geocoding-api.open-meteo.com/v1/search
- Prévisions météo : https://api.open-meteo.com/v1/forecast
Le nom de la ville est d'abord recherché pour obtenir ses coordonnées
géographiques. Ces coordonnées sont ensuite utilisées pour demander les
données météo.

Documentation : https://open-meteo.com/en/docs
🧪 Gestion des erreurs
L'application doit informer clairement l'utilisateur lorsque :
- Le fichier JSON ne peut pas être chargé.
- La ville recherchée est introuvable.
- La requête météo échoue à cause du réseau ou du service.
- Aucun résultat ne correspond à la recherche ou aux filtres.
- Le formulaire contient des données invalides.
Les requêtes asynchrones sont gérées avec async / await et try /
catch.
📱 Responsive et accessibilité
L'interface est conçue pour s'adapter aux écrans mobiles, tablettes et
ordinateurs. Les formulaires et les contrôles doivent rester utilisables
au clavier et disposer de libellés explicites.
📌 Améliorations possibles
- Sauvegarder l'inventaire dans localStorage.
- Mémoriser la dernière ville météo sélectionnée.
- Déployer l'application avec GitHub Pages, Netlify ou Vercel.
- Ajouter un suivi des dates d'arrosage.
- Ajouter un module de vente rapide ou un export CSV.
