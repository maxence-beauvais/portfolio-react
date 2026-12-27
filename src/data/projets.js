// Contenu des projets : cartes de l'accueil et pages « /projets/<id> », affichés dans cet ordre.
// - id              : partie de l'URL (/projets/<id>), ne pas mettre d'accents ni d'espaces
// - technos         : étiquettes affichées sur la carte de l'accueil
// - description     : phrase courte, affichée sur la carte de l'accueil
// - presentation    : paragraphes d'introduction, à côté de l'image sur la page du projet
// - captures        : facultatif, galerie d'images { src, legende }, fichiers dans public/images/projets/captures/
// - details         : autant de blocs { titre, texte } que tu veux, sous l'introduction
// - contribution    : facultatif, ce que j'ai fait dans un projet d'équipe { texte, points }
// - fonctionnalites : liste affichée sous les détails
// - cadrage         : facultatif, partie de l'image à garder sur la carte ("top" ou "bottom")
// - video           : facultatif, remplace l'image (qui sert alors d'image fixe)
// - demo            : facultatif, application à tester directement sur la page (fichiers dans public/demos/)
// - membres         : facultatif, affiche l'équipe en bas de la page

const dreamTeam = [
  {
    prenom: "Thomas",
    nom: "Barloy",
    photo: "/images/thomas.jpg",
    description: {
      fr: "Motivé et sérieux, il prend part aux différentes missions du groupe et veille à apporter une contribution positive. Son esprit d'équipe et sa participation favorisent le bon déroulement du projet.",
      en: "Motivated and reliable, he takes part in the group's various tasks and strives to make a positive contribution. His team spirit and active participation help ensure the smooth running of the project."
    },
    github: "https://github.com/thomas-barloy",
    linkedin: "https://www.linkedin.com/in/thomas-barloy",
    portfolio: ""
  },
  {
    prenom: "Kevin",
    nom: "Dubreucq",
    photo: "",
    description: {
      fr: "Autonomie et rigueur : Kevin avance avec méthode sur ses tâches et partage volontiers ses solutions avec le reste du groupe.",
      en: "Independent and thorough, Kevin works methodically and readily shares solutions with the rest of the group."
    },
    github: "https://github.com/kevin-dubreucq",
    linkedin: "https://fr.linkedin.com/in/kevin-dubreucq-developpeur",
    portfolio: ""
  },
  {
    prenom: "Lucas",
    nom: "Vanstraceele",
    photo: "",
    description: {
      fr: "Curiosité et bonne humeur : Lucas s'investit dans les projets communs, propose des idées et aide l'équipe à avancer.",
      en: "Curious and cheerful, Lucas gets involved in group projects, suggests ideas, and helps the team move forward."
    },
    github: "",
    linkedin: "https://www.linkedin.com/in/lucas-vanstraceele-661a43443/",
    portfolio: ""
  }
];

const laikip = [
  {
    prenom: "Thomas",
    nom: "Barloy",
    photo: "/images/thomas.jpg",
    description: {
      fr: "Motivé et sérieux, il prend part aux différentes missions du groupe et veille à apporter une contribution positive. Son esprit d'équipe et sa participation favorisent le bon déroulement du projet.",
      en: "Motivated and reliable, he takes part in the group's various tasks and strives to make a positive contribution. His team spirit and active participation help ensure the smooth running of the project."
    },
    github: "https://github.com/thomas-barloy",
    linkedin: "https://www.linkedin.com/in/thomas-barloy",
    portfolio: ""
  },
  {
    prenom: "Thibaut",
    nom: "Vermersch",
    photo: "",
    description: {
      fr: "Sens de l'initiative et implication : Thibaut cherche des solutions concrètes et garde toujours l'objectif du groupe en tête.",
      en: "Proactive and committed, Thibaut looks for practical solutions and always keeps the group's goal in mind."
    },
    github: "https://github.com/ThibautVermersch",
    linkedin: "https://www.linkedin.com/in/thibaut-vermersch/",
    portfolio: "https://thibautvermersch.github.io/Portfolio/"
  },
  {
    prenom: "Lohan",
    nom: "De Gorter",
    photo: "",
    description: {
      fr: "Calme et sens de l'écoute : Lohan prend le temps de comprendre les besoins du groupe et contribue avec sérieux au travail commun.",
      en: "Calm and attentive, Lohan takes the time to understand the group's needs and contributes reliably to the shared work."
    },
    github: "",
    linkedin: "https://www.linkedin.com/in/lohan-de-gorter/",
    portfolio: ""
  },
  {
    prenom: "Noémie",
    nom: "Rivière",
    photo: "",
    description: {
      fr: "Créativité et souci du détail : Noémie apporte des idées et veille à la qualité du résultat final.",
      en: "Creative and detail-oriented, Noémie brings ideas and pays close attention to the quality of the final result."
    },
    github: "",
    linkedin: "https://www.linkedin.com/in/noemie-riviere/",
    portfolio: ""
  },
  {
    prenom: "Florian",
    nom: "Valembois",
    photo: "",
    description: {
      fr: "Motivation et esprit d'équipe : Florian participe activement aux échanges et apporte son aide là où le groupe en a besoin.",
      en: "Motivated and team-minded, Florian takes an active part in discussions and helps wherever the group needs it."
    },
    github: "",
    linkedin: "",
    portfolio: ""
  }
]

// Sources des images de projets :
// - todolist.png, otakulist-avis.jpg, cuborama.jpg, fractalens.jpg et fractalens.mp4 : captures de nos propres projets
// - cabinet-medical.png, fractalens-concours.jpg et le dossier captures/ : captures de nos propres projets, avec des données fictives
// - app-tournament.svg : illustration créée pour ce portfolio
const projets = [
  {
    id: "cuborama",
    titre: { fr: "Cuborama – Marathon du Web", en: "Cuborama – Marathon du Web" },
    type: { fr: "Projet universitaire, en équipe · PHP, Laravel", en: "Academic team project · PHP, Laravel" },
    technos: ["PHP", "Laravel"],
    description: {
      fr: "Galerie d'art virtuelle créée à 6 en 2 jours lors du Marathon du Web de l'IUT de Lens : visite salle par salle, dépôt d'œuvres, avis et profils.",
      en: "Virtual art gallery built by a team of 6 in 2 days during the IUT de Lens web hackathon: room-by-room tour, artwork uploads, reviews, and profiles."
    },
    presentation: {
      fr: [
        "Cuborama est une galerie d'art virtuelle consacrée à Minecraft, créée à 6 en 2 jours lors du Marathon du Web de l'IUT de Lens.",
        "Elle réunit deux expositions, l'une sur les paysages et l'autre sur les constructions des joueurs, pour montrer qu'un jeu fait de blocs peut aussi être un moyen d'expression artistique."
      ],
      en: [
        "Cuborama is a virtual art gallery dedicated to Minecraft, built by a team of 6 in 2 days during the IUT de Lens web hackathon.",
        "It brings together two exhibitions, one on landscapes and the other on players' builds, to show that a game made of blocks can also be a means of artistic expression."
      ]
    },
    captures: [
      { src: "/images/projets/captures/cuborama-aether.webp", legende: { fr: "L'Aether, la salle d'accueil", en: "The Aether, the welcome room" } },
      { src: "/images/projets/captures/cuborama-nether.webp", legende: { fr: "Le Nether, la salle des paysages", en: "The Nether, the landscapes room" } },
      { src: "/images/projets/captures/cuborama-end.webp", legende: { fr: "L'End, la salle des constructions", en: "The End, the builds room" } },
      { src: "/images/projets/captures/cuborama-oeuvre.webp", legende: { fr: "La page d'une œuvre (Louvre, par ChocoPie)", en: "An artwork's page (Louvre, by ChocoPie)" } },
      { src: "/images/projets/captures/cuborama-404.webp", legende: { fr: "La page 404", en: "The 404 page" } }
    ],
    details: [
      {
        titre: { fr: "La visite", en: "The tour" },
        texte: {
          fr: "Depuis la page d'accueil, un portail mène à une première salle flottant dans le ciel, puis aux salles d'exposition. Chaque salle a son propre décor, inspiré de l'univers du jeu, et un plan sur lequel les œuvres sont placées. En cliquant sur une œuvre, on découvre son auteur, sa description et ses tags, présentés comme les enchantements d'un objet. Les membres connectés peuvent donner un « j'aime » ou un « je n'aime pas », et laisser un commentaire noté.",
          en: "From the home page, a portal leads to a first room floating in the sky, then to the exhibition rooms. Each room has its own scenery, inspired by the world of the game, and a map on which the artworks are placed. Clicking on an artwork reveals its author, description and tags, displayed like the enchantments of an item. Logged-in members can like or dislike an artwork and leave a rated comment."
        }
      },
      {
        titre: { fr: "Les commissaires d'exposition", en: "The curators" },
        texte: {
          fr: "Le contenu se gère directement depuis le site. Un commissaire ajoute des œuvres, crée ses salles, y place les œuvres grâce à leurs coordonnées et relie les salles entre elles pour construire le parcours. L'administrateur peut verrouiller une salle terminée et gère la liste des tags.",
          en: "The content is managed directly on the website. A curator adds artworks, creates rooms, positions the artworks using coordinates and links the rooms together to build the tour. The administrator can lock a finished room and manages the list of tags."
        }
      },
      {
        titre: { fr: "Côté technique", en: "Technical side" },
        texte: {
          fr: "Le site est développé avec Laravel et Fortify pour les comptes. Les droits de chaque rôle sont définis dans des policies, vérifiées à chaque action. La création d'une salle est enregistrée en une seule transaction : si une œuvre a été prise entre-temps, rien n'est enregistré. Avec seulement deux jours, l'organisation comptait autant que le code : tickets, une branche par fonctionnalité et déploiement automatique à chaque mise à jour de la branche principale.",
          en: "The website is built with Laravel, with Fortify handling accounts. Each role's permissions are defined in policies, checked on every action. Creating a room is saved in a single transaction: if an artwork has been taken in the meantime, nothing is saved. With only two days, organisation mattered as much as code: tickets, one branch per feature and automatic deployment with every update of the main branch."
        }
      }
    ],
    contribution: {
      texte: {
        fr: "Je me suis occupé de l'accueil, du profil, de la page 404, du header et du footer, et j'ai intégré au site les visuels créés par mes coéquipiers de BUT MMI (Métiers du Multimédia et de l'Internet).",
        en: "I took care of the home page, the profile, the 404 page, the header and the footer, and integrated the visuals created by my teammates from the Multimedia and Internet degree (BUT MMI)."
      },
      points: {
        fr: [
          "La page d'accueil : le portail animé qui ouvre la visite, le ciel, les arbres, et une abeille qui réagit aux clics comme dans le jeu.",
          "La page de profil et sa modification : œuvres aimées, commentaires, avatar, et les tests qui vont avec.",
          "La page 404 : un portail en ruine entouré de particules, pour rester dans l'univers du site.",
          "Les visuels des coéquipiers MMI, mis en place et animés sur l'accueil et dans les salles de l'Aether, du Nether et de l'End.",
          "Le header, en forme de barre d'inventaire, et le footer."
        ],
        en: [
          "The home page: the animated portal that opens the tour, the sky, the trees, and a bee that reacts to clicks just like in the game.",
          "The profile page and its edit form: liked artworks, comments, avatar, and the tests that go with them.",
          "The 404 page: a ruined portal surrounded by particles, in keeping with the world of the website.",
          "My MMI teammates' visuals, set up and animated on the home page and in the Aether, Nether and End rooms.",
          "The header, shaped like an inventory bar, and the footer."
        ]
      }
    },
    fonctionnalites: {
      fr: [
        "Visite salle par salle, où chaque salle mène à d'autres",
        "Page détaillée pour chaque œuvre",
        "Mentions « j'aime » et commentaires pour les membres connectés",
        "Ajout d'œuvres et page de profil"
      ],
      en: [
        "Room-by-room tour, where each room leads to others",
        "Detailed page for each artwork",
        "Likes and comments for logged-in members",
        "Artwork uploads and a profile page"
      ]
    },
    lien: "https://github.com/maxence-beauvais/cuborama",
    categories: "universitaire",
    cadrage: "bottom",
    image: "/images/projets/cuborama.jpg",
    membres: laikip
  },
  {
    id: "fractalens",
    titre: { fr: "FractaLens", en: "FractaLens" },
    type: { fr: "Projet universitaire, en équipe · Java", en: "Academic team project · Java" },
    technos: ["Java"],
    description: {
      fr: "Conception et développement d’une bibliothèque Java pour la génération d’images fractales en utilisant des patrons de conception.",
      en: "Design and development of a Java library for generating fractal images using design patterns."
    },
    presentation: {
      fr: [
        "FractaLens est une bibliothèque Java qui génère des images fractales, fixes ou animées. On choisit une suite, une palette de couleurs et un cadrage, puis la bibliothèque calcule l'image.",
        "Nous l'avons développée à 4 pendant notre deuxième année de BUT."
      ],
      en: [
        "FractaLens is a Java library that generates still or animated fractal images. You choose a sequence, a colour palette and a framing, and the library computes the image.",
        "We built it as a team of 4 during our second year."
      ]
    },
    captures: [
      { src: "/images/projets/captures/fractalens-burning-ship.webp", legende: { fr: "Burning Ship, zoomé sur ses « navires »", en: "Burning Ship, zoomed in on its “ships”" } },
      { src: "/images/projets/captures/fractalens-julia-couleurs.webp", legende: { fr: "Ensemble de Julia, palette multicolore", en: "Julia set, multicoloured palette" } },
      { src: "/images/projets/captures/fractalens-julia-gris.webp", legende: { fr: "Ensemble de Julia, niveaux de gris", en: "Julia set, greyscale" } },
      { src: "/images/projets/captures/fractalens-julia-degrade.webp", legende: { fr: "Ensemble de Julia, dégradé jaune et rouge", en: "Julia set, yellow and red gradient" } }
    ],
    details: [
      {
        titre: { fr: "Comment ça marche", en: "How it works" },
        texte: {
          fr: "Chaque pixel de l'image correspond à un nombre complexe. La bibliothèque calcule une suite à partir de ce nombre et compte les étapes avant qu'elle ne s'échappe : c'est ce nombre d'étapes qui donne la couleur du pixel. En changeant de suite, on passe d'un ensemble de Mandelbrot à un ensemble de Julia ou à un Burning Ship. En enchaînant plusieurs images, on obtient un zoom ou une rotation sous forme de GIF animé.",
          en: "Each pixel of the image matches a complex number. The library computes a sequence from that number and counts the steps before it escapes: this number of steps gives the pixel its colour. Changing the sequence takes you from a Mandelbrot set to a Julia set or a Burning Ship. Chaining several images produces a zoom or a rotation as an animated GIF."
        }
      },
      {
        titre: { fr: "Côté technique", en: "Technical side" },
        texte: {
          fr: "L'architecture s'appuie sur des patrons de conception, chacun avec un rôle précis : Stratégie pour les suites et les palettes, Décorateur pour le zoom, le déplacement et les couleurs inversées, Itérateur pour parcourir une suite, Adaptateur pour l'image produite, Composite pour les animations et Monteur pour configurer le générateur. On peut ainsi ajouter une fractale ou une palette sans réécrire le reste. Une interface en ligne de commande, faite avec picocli, permet d'utiliser la bibliothèque sans écrire une ligne de Java.",
          en: "The architecture relies on design patterns, each with a clear role: Strategy for sequences and palettes, Decorator for zooming, moving and inverted colours, Iterator for going through a sequence, Adapter for the output image, Composite for animations and Builder for configuring the generator. A new fractal or palette can be added without rewriting the rest. A command-line interface built with picocli makes the library usable without writing a single line of Java."
        }
      }
    ],
    contribution: {
      texte: {
        fr: "Je me suis surtout occupé des suites qui dessinent les fractales, de la palette inversée, de l'image finale et du zoom animé.",
        en: "I mainly worked on the sequences that draw the fractals, the inverted palette, the output image and the animated zoom."
      },
      points: {
        fr: [
          "Les suites de Julia et de Mandelbrot, c'est-à-dire les calculs qui donnent leur forme à ces deux fractales, puis des suites génériques comme Tricorn, avec Thomas.",
          "La palette inversée : un décorateur qui s'ajoute à n'importe quelle palette pour en retourner les couleurs.",
          "L'adaptateur entre notre bibliothèque et les images de Java, qui colore chaque pixel puis enregistre le fichier.",
          "Le zoom animé, ajouté au monteur : chaque image du GIF zoome un peu plus que la précédente.",
          "Les tests de l'image, de la palette inversée et de l'interface en ligne de commande."
        ],
        en: [
          "The Julia and Mandelbrot sequences, meaning the calculations that give these two fractals their shape, then generic sequences such as Tricorn, with Thomas.",
          "The inverted palette: a decorator that can be added to any palette to invert its colours.",
          "The adapter between our library and Java images, which colours each pixel and then saves the file.",
          "The animated zoom, added to the builder: each frame of the GIF zooms in a little more than the previous one.",
          "The tests for the image, the inverted palette and the command-line interface."
        ]
      }
    },
    fonctionnalites: {
      fr: [
        "Plusieurs fractales : Mandelbrot, Julia, Burning Ship, Tricorn…",
        "Palettes de couleurs en niveaux de gris, en dégradé ou inversées",
        "Animations GIF : zoom progressif ou rotation d'un ensemble de Julia",
        "Utilisation en ligne de commande, avec taille, zoom et couleurs au choix"
      ],
      en: [
        "Several fractals: Mandelbrot, Julia, Burning Ship, Tricorn…",
        "Greyscale, gradient or inverted colour palettes",
        "GIF animations: progressive zoom or rotation of a Julia set",
        "Command-line use, with a choice of size, zoom and colours"
      ]
    },
    lien: "https://github.com/maxence-beauvais/fractalens",
    categories: "universitaire",
    image: "/images/projets/fractalens.jpg",
    video: "/images/projets/fractalens.mp4",
    membres: dreamTeam
  },
  {
    id: "fractalens-concours",
    titre: { fr: "Fractalens Concours", en: "Fractalens Contest" },
    type: { fr: "Projet universitaire, en équipe · PHP, Laravel", en: "Academic team project · PHP, Laravel" },
    technos: ["PHP", "Laravel"],
    description: {
      fr: "Site de concours d'images fractales : comptes et rôle administrateur, dépôt d'images, avis notés et classement par catégorie.",
      en: "Fractal image contest website: user accounts and admin role, image uploads, rated reviews, and rankings by category."
    },
    presentation: {
      fr: [
        "Fractalens Concours est le site d'un concours d'images fractales, développé à 4 avec Laravel.",
        "Il prolonge notre projet FractaLens : chaque image présentée doit être générée avec la bibliothèque, et son auteur indique la ligne de commande utilisée."
      ],
      en: [
        "Fractalens Contest is the website of a fractal image contest, built by a team of 4 with Laravel.",
        "It extends our FractaLens project: every image must be generated with the library, and its author provides the command line used."
      ]
    },
    captures: [
      { src: "/images/projets/captures/concours-catalogue.webp", legende: { fr: "Le catalogue des images", en: "The image catalogue" } },
      { src: "/images/projets/captures/concours-classement.webp", legende: { fr: "Le classement par note moyenne", en: "The ranking by average rating" } },
      { src: "/images/projets/captures/concours-image.webp", legende: { fr: "La page d'une image et ses avis", en: "An image's page and its reviews" } },
      { src: "/images/projets/captures/concours-depot.webp", legende: { fr: "Le dépôt d'une image", en: "Uploading an image" } }
    ],
    details: [
      {
        titre: { fr: "Comment ça marche", en: "How it works" },
        texte: {
          fr: "L'accueil présente le concours, ses règles et une sélection aléatoire d'images. Tout le monde peut parcourir le catalogue, ouvrir la page d'une image et consulter le classement. Une fois inscrit, un participant dépose ses images avec un titre, une description et une catégorie, puis donne son avis sur celles des autres : un texte et une note de 1 à 5. Le classement se construit à partir de la note moyenne de chaque image.",
          en: "The home page presents the contest, its rules and a random selection of images. Anyone can browse the catalogue, open an image's page and check the ranking. Once registered, participants upload their images with a title, a description and a category, then review those of others: a text and a rating from 1 to 5. The ranking is based on the average rating of each image."
        }
      },
      {
        titre: { fr: "Côté technique", en: "Technical side" },
        texte: {
          fr: "Plusieurs règles rendent le concours équitable : un index unique dans la base empêche de noter deux fois la même image, et personne ne peut noter la sienne. La note moyenne n'est pas stockée mais calculée à partir des avis, donc le classement est toujours à jour. Les comptes sont gérés avec Fortify, et l'interface utilise des composants Blade, Tailwind CSS et Alpine.js. Le site a été construit par étapes, sprint après sprint.",
          en: "Several rules keep the contest fair: a unique index in the database prevents anyone from rating the same image twice, and nobody can rate their own. The average rating is not stored but calculated from the reviews, so the ranking is always up to date. Accounts are handled with Fortify, and the interface uses Blade components, Tailwind CSS and Alpine.js. The website was built step by step, sprint after sprint."
        }
      }
    ],
    contribution: {
      texte: {
        fr: "Je me suis occupé du design du site, du formulaire de dépôt et de la page des images, du filtre par catégorie, du profil et du rôle administrateur.",
        en: "I took care of the website's design, the upload form and the image page, the category filter, the profile and the administrator role."
      },
      points: {
        fr: [
          "Le formulaire pour déposer une image, avec la vérification des champs avant l'enregistrement.",
          "La page de détails d'une image, et les cartes cliquables qui y mènent.",
          "Le filtre par catégorie (Julia, Mandelbrot ou libre).",
          "La page de profil, réservée aux personnes connectées, et les droits : seuls la personne concernée ou un administrateur peuvent modifier un profil.",
          "Le style du site : couleurs orangées, fonds sombres, header en dégradé et animations en CSS.",
          "Deux effets en JavaScript : des cartes qui s'inclinent en suivant la souris, et des éléments qui apparaissent quand on descend dans la page. Ils se désactivent si l'on a choisi de réduire les animations sur son appareil."
        ],
        en: [
          "The form for uploading an image, with the fields checked before saving.",
          "The details page of an image, and the clickable cards that lead to it.",
          "The category filter (Julia, Mandelbrot or free).",
          "The profile page, for logged-in users only, and the permissions: only the person concerned or an administrator can edit a profile.",
          "The style of the website: orange tones, dark backgrounds, gradient header and CSS animations.",
          "Two JavaScript effects: cards that tilt to follow the mouse, and elements that appear as you scroll down the page. They are turned off for people who have chosen to reduce animations on their device."
        ]
      }
    },
    fonctionnalites: {
      fr: [
        "Catalogue et classement filtrables par catégorie : Julia, Mandelbrot ou libre",
        "Dépôt d'images avec titre, description et ligne de commande utilisée",
        "Un seul avis par image, et jamais sur la sienne",
        "Comptes utilisateurs et rôle administrateur"
      ],
      en: [
        "Catalogue and ranking filterable by category: Julia, Mandelbrot or free",
        "Image uploads with title, description and the command line used",
        "One review per image, and never on your own",
        "User accounts and an administrator role"
      ]
    },
    lien: "https://github.com/maxence-beauvais/fractalens-concours",
    categories: "universitaire",
    image: "/images/projets/fractalens-concours.jpg",
    membres: dreamTeam
  },
  {
    id: "otakulist",
    titre: { fr: "OtakuList", en: "OtakuList" },
    type: { fr: "Projet universitaire, en équipe · PHP, Laravel", en: "Academic team project · PHP, Laravel" },
    technos: ["PHP", "Laravel"],
    description: {
      fr: "Conception d'une application de gestion de mangas et animes avec système de notation et listes personnalisées.",
      en: "Development of a manga and anime management application featuring a rating system and custom lists."
    },
    presentation: {
      fr: [
        "OtakuList est une application web Laravel pour parcourir un catalogue d'animes et de mangas, suivre ses lectures et publier des avis notés.",
        "Nous l'avons réalisée à 4 pour le cours de développement web de deuxième année, en livrant cinq versions successives."
      ],
      en: [
        "OtakuList is a Laravel web application for browsing an anime and manga catalogue, tracking what you read or watch, and posting rated reviews.",
        "We built it as a team of 4 for our second-year web development course, delivering five successive versions."
      ]
    },
    captures: [
      { src: "/images/projets/captures/otakulist-avis.webp", legende: { fr: "Les avis des lecteurs", en: "Reader reviews" } },
      { src: "/images/projets/captures/otakulist-episodes.webp", legende: { fr: "Les épisodes d'une œuvre, vus par un contributeur", en: "A title's episodes, as seen by a contributor" } },
      { src: "/images/projets/captures/otakulist-connexion.webp", legende: { fr: "La page de connexion", en: "The login page" } }
    ],
    details: [
      {
        titre: { fr: "Comment ça marche", en: "How it works" },
        texte: {
          fr: "Un visiteur peut parcourir la liste des œuvres et la filtrer par statut. Une fois connecté, il ouvre la fiche complète d'une œuvre : auteur, année, studio, genres, nombre de tomes et épisodes. Il peut la suivre dans son profil, avec un statut et une note personnelle visibles de lui seul, ou publier un avis que les autres peuvent lire. Les contributeurs, eux, ajoutent et modifient les œuvres et leurs épisodes, et les administrateurs gèrent l'ensemble.",
          en: "Visitors can browse the list of titles and filter it by status. Once logged in, they can open the full page of a title: author, year, studio, genres, number of volumes and episodes. They can track it in their profile, with a status and a personal rating only they can see, or post a review for others to read. Contributors add and edit titles and their episodes, and administrators manage everything."
        }
      },
      {
        titre: { fr: "Côté technique", en: "Technical side" },
        texte: {
          fr: "La base de données relie chaque œuvre à son studio, à ses épisodes et à ses genres. Les lectures et les avis passent par deux tables de liaison entre les utilisateurs et les œuvres, ce qui garantit un seul avis par personne et par œuvre. Les comptes sont gérés avec Laravel Fortify, et les droits sont vérifiés côté serveur selon le rôle. L'interface est construite avec des composants Blade réutilisables, Tailwind CSS et Alpine.js.",
          en: "The database links each title to its studio, episodes and genres. Tracking and reviews go through two pivot tables between users and titles, which guarantees a single review per person and per title. Accounts are handled with Laravel Fortify, and permissions are checked on the server according to the role. The interface is built with reusable Blade components, Tailwind CSS and Alpine.js."
        }
      }
    ],
    contribution: {
      texte: {
        fr: "J'ai mis en place la base du catalogue, puis développé le profil, l'ajout et la modification des œuvres, et tout le système d'avis.",
        en: "I set up the foundations of the catalogue, then built the profile, the adding and editing of titles, and the whole review system."
      },
      points: {
        fr: [
          "La base de données SQLite et l'entité Œuvre : migration, modèle, contrôleur et données de test.",
          "La création et la modification d'une œuvre.",
          "La connexion avec des messages d'erreur personnalisés, et les pages de mot de passe oublié.",
          "La page de profil et sa modification.",
          "L'affichage du studio et des épisodes sur la fiche d'une œuvre.",
          "Les avis, de bout en bout : droits, enregistrement, note en étoiles et affichage sur la fiche et dans le profil.",
          "Le style général du site : thème, en-tête, pied de page et page 404."
        ],
        en: [
          "The SQLite database and the title entity: migration, model, controller and test data.",
          "Creating and editing a title.",
          "Login with custom error messages, and the forgotten password pages.",
          "The profile page and its edit form.",
          "The display of the studio and episodes on a title's page.",
          "Reviews, from start to finish: permissions, saving, star rating and display on the title page and in the profile.",
          "The overall style of the website: theme, header, footer and 404 page."
        ]
      }
    },
    fonctionnalites: {
      fr: [
        "Catalogue filtrable par statut, avec une fiche détaillée par œuvre",
        "Gestion des épisodes, des genres et des studios",
        "Suivi personnel : en cours, terminé ou à voir",
        "Avis notés de 1 à 5, avec la note moyenne de chaque œuvre"
      ],
      en: [
        "Catalogue filterable by status, with a detailed page for each title",
        "Management of episodes, genres and studios",
        "Personal tracking: in progress, completed or to watch",
        "Reviews rated from 1 to 5, with an average rating for each title"
      ]
    },
    lien: "https://github.com/maxence-beauvais/OtakuList",
    categories: "universitaire",
    image: "/images/projets/otakulist-avis.jpg",
    membres: dreamTeam
  },
  {
    id: "cabinet-medical",
    titre: { fr: "Application de cabinet médical", en: "Medical Clinic Management Application" },
    type: { fr: "Projet universitaire, en équipe · Java", en: "Academic team project · Java" },
    technos: ["Java", "JavaFX"],
    description: {
      fr: "Conception et développement d'une application Java pour la gestion administrative et médicale d'un cabinet.",
      en: "Design and development of a Java application for the administrative and medical management of a clinic."
    },
    presentation: {
      fr: [
        "Application de bureau en Java et JavaFX pour gérer un cabinet médical : patients, médecins, rendez-vous, médicaments et ordonnances.",
        "Le projet a été réalisé à 4, à partir d'un code de base fourni que nous avons corrigé, réorganisé et complété."
      ],
      en: [
        "Desktop application built with Java and JavaFX to manage a medical practice: patients, doctors, appointments, medication and prescriptions.",
        "It was built by a team of 4, starting from a provided code base that we fixed, reorganised and completed."
      ]
    },
    captures: [
      { src: "/images/projets/captures/cabinet-medecins.webp", legende: { fr: "Les médecins, l'écran que j'ai développé", en: "The doctors, the screen I built" } },
      { src: "/images/projets/captures/cabinet-patients.webp", legende: { fr: "Les patients", en: "The patients" } },
      { src: "/images/projets/captures/cabinet-rendez-vous.webp", legende: { fr: "Les rendez-vous", en: "The appointments" } },
      { src: "/images/projets/captures/cabinet-ordonnances.webp", legende: { fr: "Les ordonnances", en: "The prescriptions" } }
    ],
    details: [
      {
        titre: { fr: "Comment ça marche", en: "How it works" },
        texte: {
          fr: "L'application comprend un accueil et cinq espaces : patients, médecins, médicaments, rendez-vous et ordonnances. Chacun a son écran de liste et son formulaire d'ajout. Un rendez-vous relie un patient à un médecin, et l'application calcule le prix de la consultation. Une ordonnance regroupe plusieurs lignes de prescription, une par médicament, et son montant total est calculé automatiquement.",
          en: "The application has a home screen and five areas: patients, doctors, medication, appointments and prescriptions. Each one has its own list screen and its own form. An appointment links a patient to a doctor, and the application works out the price of the consultation. A prescription groups several lines, one per medication, and its total amount is calculated automatically."
        }
      },
      {
        titre: { fr: "Côté technique", en: "Technical side" },
        texte: {
          fr: "Nous avons séparé le code selon le découpage Modèle-Vue-Contrôleur, pour ne pas mélanger les écrans JavaFX et les règles de gestion. Les affichages dans la console ont été remplacés par de vrais journaux avec Log4j. Les classes principales sont couvertes par des tests JUnit 5, avec AssertJ pour les vérifications et Mockito pour simuler les dépendances. Le travail était réparti en tickets, et le code est documenté avec la Javadoc.",
          en: "We split the code following the Model-View-Controller pattern, to keep the JavaFX screens separate from the business rules. Console output was replaced with proper logging using Log4j. The main classes are covered by JUnit 5 tests, with AssertJ for assertions and Mockito to simulate dependencies. The work was divided into tickets, and the code is documented with Javadoc."
        }
      }
    ],
    contribution: {
      texte: {
        fr: "J'ai travaillé sur l'organisation du code et sur toute la partie médecins de l'application.",
        en: "I worked on the organisation of the code and on the whole doctors section of the application."
      },
      points: {
        fr: [
          "Le passage au Modèle-Vue-Contrôleur : j'ai réorganisé les classes existantes pour séparer les données, les écrans et la logique.",
          "Les écrans des médecins : la liste, le formulaire d'ajout et de modification, et leurs contrôleurs JavaFX.",
          "Le calcul du prix total d'une ordonnance, qui tient compte des quantités et du remboursement du patient.",
          "La réécriture de la classe qui recherche les patients et les médecins.",
          "La mise en place des journaux avec Log4j et de JUnit 5, puis les tests de la classe Médicament."
        ],
        en: [
          "The move to Model-View-Controller: I reorganised the existing classes to separate data, screens and logic.",
          "The doctors screens: the list, the form for adding and editing, and their JavaFX controllers.",
          "The calculation of a prescription's total price, taking into account quantities and the patient's reimbursement.",
          "The rewrite of the class that searches for patients and doctors.",
          "The setup of logging with Log4j and of JUnit 5, then the tests for the Medication class."
        ]
      }
    },
    fonctionnalites: {
      fr: [
        "Liste et ajout de patients, de médecins et de médicaments",
        "Rendez-vous, avec calcul du prix de la consultation",
        "Ordonnances, avec calcul du montant total",
        "Tests unitaires avec JUnit 5, AssertJ et Mockito"
      ],
      en: [
        "List and add patients, doctors and medication",
        "Appointments, with consultation price calculation",
        "Prescriptions, with total amount calculation",
        "Unit tests with JUnit 5, AssertJ and Mockito"
      ]
    },
    lien: "https://github.com/maxence-beauvais/gestion-cabinet-medical",
    categories: "universitaire",
    cadrage: "top",
    image: "/images/projets/cabinet-medical.png",
    membres: dreamTeam
  },
  {
    id: "todo-list",
    titre: { fr: "Todo-List web", en: "Web Todo-List" },
    type: { fr: "Projet personnel · HTML, JavaScript", en: "Personal project · HTML, JavaScript" },
    technos: ["HTML", "CSS", "JavaScript"],
    description: {
      fr: "Application pour créer, valider et ranger ses tâches par catégories.",
      en: "Web application for creating, completing, and organizing tasks by category."
    },
    presentation: {
      fr: [
        "Application web pour organiser ses tâches, écrite en HTML, CSS et JavaScript, sans framework.",
        "C'est un projet personnel, réalisé pendant mon apprentissage en BUT Informatique pour pratiquer le JavaScript."
      ],
      en: [
        "Web application for organising tasks, written in HTML, CSS and plain JavaScript, without a framework.",
        "It is a personal project, built during my computer science studies to practise JavaScript."
      ]
    },
    details: [
      {
        titre: { fr: "Comment ça marche", en: "How it works" },
        texte: {
          fr: "On ajoute une tâche avec une date limite, une catégorie (BUT, personnel, travail ou loisirs) et une priorité. La liste se filtre selon l'état des tâches, à faire ou terminées, et la recherche retrouve une tâche au fil de la saisie. Un compteur affiche le total, ce qui est terminé, ce qui reste et le pourcentage d'avancement.",
          en: "You add a task with a due date, a category (studies, personal, work or leisure) and a priority. The list can be filtered by status, to do or completed, and the search finds a task as you type. A counter shows the total, what is done, what is left and the completion percentage."
        }
      },
      {
        titre: { fr: "Côté technique", en: "Technical side" },
        texte: {
          fr: "Tout fonctionne dans le navigateur, sans serveur ni bibliothèque externe. Les tâches sont enregistrées dans le LocalStorage à chaque modification, donc on les retrouve en rouvrant la page. Le thème choisi, clair ou sombre, est lui aussi mémorisé. Pour garder une copie de ses données, on peut exporter toutes ses tâches dans un fichier JSON.",
          en: "Everything runs in the browser, with no server or external library. Tasks are saved to LocalStorage on every change, so they are still there when you reopen the page. The chosen theme, light or dark, is remembered too. To keep a copy of your data, you can export all your tasks to a JSON file."
        }
      }
    ],
    fonctionnalites: {
      fr: [
        "Ajout, modification, suppression et validation des tâches",
        "Catégories, priorités et dates limites",
        "Recherche, filtres et statistiques de progression",
        "Mode sombre et export des tâches en JSON"
      ],
      en: [
        "Add, edit, delete and complete tasks",
        "Categories, priorities and due dates",
        "Search, filters and progress statistics",
        "Dark mode and JSON export"
      ]
    },
    lien: "https://github.com/maxence-beauvais/todo-list",
    demo: "/demos/todo-list/index.html",
    categories: "personnel",
    cadrage: "top",
    image: "/images/projets/todolist.png"
  },
  {
    id: "app-tournament",
    titre: { fr: "App Tournament", en: "App Tournament" },
    type: { fr: "Projet personnel · Java", en: "Personal project · Java" },
    technos: ["Java"],
    description: {
      fr: "Application en ligne de commande pour gérer un tournoi à élimination directe : tirage au sort, saisie des scores, export des résultats et tests unitaires JUnit.",
      en: "Command-line application for running a single-elimination tournament: random draw, score entry, results export, and JUnit unit tests."
    },
    presentation: {
      fr: [
        "App Tournament gère un tournoi à élimination directe depuis le terminal, de l'inscription des équipes jusqu'au vainqueur.",
        "Ce projet personnel m'a permis d'approfondir la programmation orientée objet en Java et les tests unitaires."
      ],
      en: [
        "App Tournament runs a single-elimination tournament from the terminal, from team registration to the winner.",
        "This personal project helped me go further with object-oriented programming in Java and unit testing."
      ]
    },
    captures: [
      { src: "/images/projets/captures/tournament-equipes.webp", legende: { fr: "Création du tournoi et inscription des équipes", en: "Creating the tournament and registering teams" } },
      { src: "/images/projets/captures/tournament-resultat.webp", legende: { fr: "Scores, vainqueur et historique", en: "Scores, winner and history" } }
    ],
    details: [
      {
        titre: { fr: "Comment ça marche", en: "How it works" },
        texte: {
          fr: "Un menu permet de créer un tournoi, de fixer la récompense et d'inscrire les équipes. L'application tire les matchs au sort, puis on saisit les scores au fil des rencontres, jusqu'à 13 points, un format inspiré de Counter-Strike 2. Si le nombre d'équipes est impair, l'une d'elles passe directement au tour suivant. Quand le vainqueur est connu, le terminal affiche le résumé de tous les matchs.",
          en: "A menu lets you create a tournament, set the prize and register the teams. The application draws the matches at random, then you enter the scores as the matches are played, up to 13 points, a format inspired by Counter-Strike 2. If the number of teams is odd, one of them goes straight to the next round. Once the winner is known, the terminal displays a summary of every match."
        }
      },
      {
        titre: { fr: "Côté technique", en: "Technical side" },
        texte: {
          fr: "Chaque classe a une seule responsabilité : Tournament pilote le déroulement et l'historique, Match gère une rencontre et son score, Team et Player représentent les participants. Les saisies invalides sont interceptées, pour qu'une faute de frappe ne fasse pas planter le programme. Ces quatre classes sont couvertes par des tests JUnit 5. Prochaines étapes prévues : enregistrer les tournois dans une base SQLite et afficher l'arbre des matchs dans la console.",
          en: "Each class has a single responsibility: Tournament runs the event and keeps its history, Match handles a game and its score, Team and Player represent the participants. Invalid input is caught, so a typo does not crash the program. These four classes are covered by JUnit 5 tests. Planned next steps: saving tournaments to an SQLite database and displaying the bracket in the console."
        }
      }
    ],
    fonctionnalites: {
      fr: [
        "Tirage au sort des matchs au premier tour",
        "Qualification automatique d'une équipe si leur nombre est impair",
        "Saisie des scores contrôlée, sans match nul possible",
        "Export de l'historique du tournoi dans un fichier texte",
        "Tests unitaires avec JUnit 5"
      ],
      en: [
        "Random draw for the first round",
        "Automatic qualification of one team when the number is odd",
        "Validated score entry, with no draws allowed",
        "Tournament history exported to a text file",
        "Unit tests with JUnit 5"
      ]
    },
    lien: "https://github.com/maxence-beauvais/app-tournament",
    categories: "personnel",
    image: "/images/projets/app-tournament.svg"
  }
];

export default projets
