// Contenu des pages « Centres d'intérêt ».
// Textes provisoires : remplace-les par ton contenu perso.
// - slug    : partie de l'URL (/interets/<slug>), ne pas mettre d'accents ni d'espaces
// - icone   : classe FontAwesome (https://fontawesome.com/icons)
// - image   : facultatif, chemin depuis public/ (ex. "/images/interets/esport.jpg")
// - sections: autant de blocs { titre, texte } que tu veux
// Pour la tuile de l'accueil (src/components/TuilesInterets.jsx) :
// - legende : petite phrase affichée sous le titre, sur téléphone et tablette
// - visuel  : image de la tuile. Sans elle, la tuile tire au hasard un aperçu de jeu
//             ("apercu" dans "jeux") ou une photo de voyage ("photos" dans "pays")
// - cadrage : facultatif, partie du visuel à garder quand la tuile est étroite
// Les artistes de "wrapped" s'affichent en grand sur la tuile Musique.

const interets = [
  {
    slug: "esport",
    icone: "fa-solid fa-trophy",
    titre: { fr: "E-sport", en: "E-sports" },
    resume: {
      fr: "L'e-sport, une passion que je suis de près : compétitions, équipes et joueurs.",
      en: "E-sports, a passion I follow closely: competitions, teams and players."
    },
    legende: { fr: "Supporter de la Team Vitality", en: "Team Vitality supporter" },
    visuel: "/images/accueil/esport.svg",
    image: "",
    sections: [
      {
        titre: { fr: "Ce qui me plaît", en: "What I like about it" },
        texte: {
          fr: "Ce que j'adore dans l'e-sport, c'est apprendre de nouvelles stratégies et découvrir de nouvelles manières de jouer. Regarder les meilleurs joueurs change ma façon de voir le jeu : on comprend mieux leurs choix, leur lecture de la partie, et on y trouve toujours quelque chose à appliquer soi-même.",
          en: "What I love about e-sports is learning new strategies and discovering new ways to play. Watching the best players changes the way I see the game: you better understand their choices and how they read the match, and there is always something to apply yourself."
        }
      },
      {
        titre: { fr: "Équipes et joueurs que je suis", en: "Teams and players I follow" },
        // Cartes d'équipe : logo à gauche, texte à droite.
        // "theme" ajoute la classe CSS equipe-<theme> (couleurs du club, dans style.css).
        equipes: [
          {
            nom: "Team Vitality",
            logo: "/images/interets/vitality.png",
            theme: "vitality",
            badge: { fr: "Mon équipe préférée", en: "My favourite team" },
            texte: {
              fr: "La première fois que j'ai regardé de l'e-sport, j'ai été impressionné par les performances d'une structure française au plus haut niveau. Les valeurs du club, ne jamais abandonner, me donnent envie de me donner à fond, dans le jeu comme dans mes études.",
              en: "The first time I watched e-sports, I was impressed by the performance of a French organisation at the highest level. The club's values, never giving up, make me want to give my all, in games as well as in my studies."
            },
            // Bloc « saison » affiché sous le texte. "major: true" met le titre en avant.
            saison: {
              titre: { fr: "2025 : une saison historique sur Counter-Strike 2", en: "2025: a historic Counter-Strike 2 season" },
              texte: {
                fr: "En 2025, Vitality a remporté les deux Majors de l'année, Austin puis Budapest, une première depuis 2019. Avec 9 titres internationaux, une série de 30 matchs sans défaite et l'ESL Grand Slam, l'équipe a signé l'une des plus grandes saisons de l'histoire de CS.",
                en: "In 2025, Vitality won both Majors of the year, Austin and then Budapest, a first since 2019. With 9 international titles, a 30-match winning streak and the ESL Grand Slam, the team delivered one of the greatest seasons in CS history."
              },
              titres: [
                { nom: "IEM Katowice" },
                { nom: "ESL Pro League S21" },
                { nom: "BLAST Open Lisbon" },
                { nom: "IEM Melbourne" },
                { nom: "IEM Dallas" },
                { nom: "BLAST Rivals S1" },
                { nom: "BLAST.tv Austin Major", major: true },
                { nom: "ESL Pro League S22" },
                { nom: "StarLadder Budapest Major", major: true }
              ]
            }
          }
        ],
        // Carte joueurs, affichée sous la carte d'équipe, dans les mêmes couleurs ("theme").
        joueurs: {
          theme: "vitality",
          badge: { fr: "Les joueurs que je suis", en: "The players I follow" },
          titre: "Team Vitality · Counter-Strike 2",
          liste: [
            {
              prenom: "Dan",
              pseudo: "apEX",
              nom: "Madesclaire",
              role: { fr: "Capitaine et stratège (IGL)", en: "In-game leader (IGL)" },
              description: {
                fr: "C'est lui qui dirige l'équipe pendant la partie : il choisit les stratégies, annonce les décisions à chaque round et s'adapte à l'adversaire. Vétéran de la scène, il apporte aussi son expérience et un style de jeu agressif qui donne le rythme à Vitality.",
                en: "He leads the team during the match: he chooses the strategies, calls the decisions every round and adapts to the opponent. A veteran of the scene, he also brings his experience and an aggressive style that sets Vitality's pace."
              }
            },
            {
              prenom: "Mathieu",
              pseudo: "ZywOo",
              nom: "Herbaut",
              role: { fr: "AWPer (sniper)", en: "AWPer (sniper)" },
              description: {
                fr: "Il joue avec l'AWP, le fusil de précision, capable d'éliminer un adversaire en un seul tir. Considéré comme l'un des meilleurs joueurs du monde, il tient les positions clés et fait souvent basculer les rounds décisifs. Il a été élu MVP des deux Majors de 2025.",
                en: 'He plays the AWP, the sniper rifle that can take out an opponent in a single shot. Considered one of the best players in the world, he holds key positions and often swings the decisive rounds. He was named MVP of both 2025 Majors.'
              }
            },
            {
              prenom: "Robin",
              pseudo: "ropz",
              nom: "Kool",
              role: { fr: "Rifler (lurker)", en: "Rifler (lurker)" },
              description: {
                fr: "Le lurker joue souvent seul, à l'écart du reste de l'équipe, pour surprendre l'adversaire par derrière ou couper ses rotations. Très calme et précis, il est particulièrement fort dans les fins de rounds, quand il faut gagner des duels en infériorité numérique.",
                en: 'The lurker often plays alone, away from the rest of the team, to catch opponents from behind or cut off their rotations. Calm and precise, he is especially strong at the end of rounds, when duels have to be won while outnumbered.'
              }
            },
            {
              prenom: "Shahar",
              pseudo: "flameZ",
              nom: "Shushan",
              role: { fr: "Entry fragger", en: "Entry fragger" },
              description: {
                fr: "L'entry fragger est le premier à entrer sur un site : son rôle est de prendre le premier duel pour ouvrir le passage à ses coéquipiers. C'est un rôle risqué, qui demande beaucoup d'agressivité et de bons réflexes.",
                en: 'The entry fragger is the first to step onto a site: his job is to take the first duel and open the way for his teammates. It is a risky role that demands a lot of aggression and sharp reflexes.'
              }
            },
            {
              prenom: "William",
              pseudo: "mezii",
              nom: "Merriman",
              role: { fr: "Rifler (support)", en: "Rifler (support)" },
              description: {
                fr: "Le joueur de soutien met l'équipe dans les meilleures conditions : il lance les grenades (fumigènes, flashs, molotovs), aide ses coéquipiers à entrer sur les sites et s'adapte aux besoins de chaque round. Un rôle moins visible, mais indispensable.",
                en: 'The support player puts the team in the best position: he throws the utility (smokes, flashes, molotovs), helps his teammates take sites and adapts to what each round needs. A less visible role, but an essential one.'
              }
            }
          ]
        }
      }
    ]
  },
  {
    slug: "musique",
    icone: "fa-solid fa-music",
    titre: { fr: "Musique", en: "Music" },
    resume: {
      fr: "La musique m'accompagne au quotidien : près de 60 000 minutes d'écoute en 2026, avec le rap français en tête.",
      en: "Music is part of my daily life: almost 60,000 minutes of listening in 2026, with French rap at the top."
    },
    legende: { fr: "59 505 min d'écoute en 2026", en: "59,505 min of listening in 2026" },
    visuel: "/images/accueil/musique.svg",
    cadrage: "left",
    image: "",
    sections: [
      {
        titre: { fr: "Mon année 2026 en musique", en: "My 2026 in music" },
        // Bloc façon « récap de l'année », d'après mon Spotify Wrapped 2026.
        // "photo" (facultatif) sur un artiste : chemin dans public/images/interets/artistes/ (affichée en couleurs)
        wrapped: {
          annee: 2026,
          minutes: 59505,
          topPourcent: 3,
          auditeursDerriere: { fr: "976 millions", en: "976 million" },
          genres: ["Rap français", "R&B pop", "Pop-rap", "Dance-pop", "Techno"],
          genresEn: ["French rap", "R&B pop", "Pop rap", "Dance pop", "Techno"],
          titres: [
            { titre: "Call Back", artiste: "Don Toliver" },
            { titre: "Tuition", artiste: "Don Toliver" },
            { titre: "FACTS", artiste: "Hamza" },
            { titre: "CRYPTO", artiste: "La Rvfleuze, Hamza" },
            { titre: "E85", artiste: "Don Toliver" }
          ],
          albums: [
            { titre: "OCTANE", artiste: "Don Toliver" },
            { titre: "HARDSTONE PSYCHO", artiste: "Don Toliver" },
            { titre: "MANIA", artiste: "Hamza" },
            { titre: "Sincèrement", artiste: "Hamza" },
            { titre: "HARMONY", artiste: "J9ueve" }
          ],
          artistes: [
            { nom: "Hamza", topFans: "0,001 %", rang: "96", photo: "/images/interets/artistes/hamza.jpg" },
            { nom: "Don Toliver", topFans: "0,01 %", rang: "7 253", photo: "/images/interets/artistes/don-toliver.jpg" },
            { nom: "Travis Scott", topFans: "0,5 %", rang: "206 361", photo: "/images/interets/artistes/travis-scott.jpg" },
            { nom: "Josman", topFans: "0,5 %", rang: "23 221", photo: "/images/interets/artistes/josman.jpg" },
            { nom: "La Fève", topFans: "0,5 %", rang: "11 346", photo: "/images/interets/artistes/la-feve.jpg" }
          ]
        }
      }
    ]
  },
  {
    slug: "jeux-video",
    icone: "fa-solid fa-gamepad",
    titre: { fr: "Jeux vidéo", en: "Video games" },
    resume: {
      fr: "Les jeux vidéo, entre réflexion tactique et maîtrise technique.",
      en: "Video games, between tactical thinking and technical mastery."
    },
    legende: { fr: "CS2 et Rocket League", en: "CS2 and Rocket League" },
    image: "",
    sections: [
      {
        titre: { fr: "Mes jeux préférés", en: "My favourite games" },
        // Cartes de jeu : clip (ou image) en haut, texte en dessous.
        // "theme" ajoute la classe CSS jeu-<theme> (couleurs, dans style.css).
        // - clip  : facultatif, ta vidéo de meilleurs moments, dans public/videos/ (mp4, idéalement < 20 Mo)
        // - apercu : facultatif, version courte et légère du clip pour l'accueil, dans public/videos/.
        //            Une image du même nom en .jpg s'affiche pendant le chargement.
        // - mention : facultatif, texte demandé par l'éditeur du jeu, affiché en petit partout où le clip
        //            apparaît. Celui d'Epic est officiel, ne pas le modifier (règle 1.10) :
        //            https://legal.epicgames.com/epicgames/fan-art-policy
        // - image : facultatif, image affichée s'il n'y a pas de clip (et aperçu du clip sinon)
        // - icone : icône de la bannière affichée s'il n'y a ni clip ni image
        // Ordre d'affichage : clip, sinon image, sinon bannière aux couleurs du jeu.
        jeux: [
          {
            nom: "Counter-Strike 2",
            theme: "cs2",
            clip: "/videos/cs2-meilleurs-moments.mp4",
            apercu: "/videos/apercu-cs2.mp4",
            icone: "fa-solid fa-crosshairs",
            tag: { fr: "Tactique", en: "Tactics" },
            texte: {
              fr: "Ce qui me plaît dans Counter-Strike 2, c'est l'aspect tactique : chaque round se prépare, entre placements, utilisation des grenades et communication avec l'équipe. Une bonne stratégie peut faire la différence face à des adversaires plus forts individuellement.",
              en: "What I like about Counter-Strike 2 is the tactical side: every round is planned, between positioning, grenade usage and communication with the team. A good strategy can make the difference against individually stronger opponents."
            }
          },
          {
            nom: "Rocket League",
            theme: "rocket-league",
            clip: "/videos/rocket-league-meilleurs-moments.mp4",
            apercu: "/videos/apercu-rocket-league.mp4",
            mention: {
              fr: "Des parties des supports utilisés sont des marques déposées et/ou des travaux soumis aux droits d’auteur d’Epic Games, Inc. Tous droits réservés par Epic. Ce produit n’est pas officiel et n’a pas l'approbation d'Epic.",
              en: "Portions of the materials used are trademarks and/or copyrighted works of Epic Games, Inc. All rights reserved by Epic. This material is not official and is not endorsed by Epic."
            },
            icone: "fa-solid fa-car",
            tag: { fr: "Mécanique", en: "Mechanics" },
            texte: {
              fr: "Dans Rocket League, c'est l'aspect mécanique qui m'attire : contrôle de la voiture, aerials, maîtrise du ballon. Chaque technique demande des heures d'entraînement, et réussir enfin un geste qu'on travaille depuis longtemps est une vraie satisfaction.",
              en: "In Rocket League, it is the mechanical side that draws me in: car control, aerials, ball control. Every technique takes hours of practice, and finally landing a move you have been working on for a long time is really satisfying."
            }
          }
        ]
      }
    ]
  },
  {
    slug: "voyage",
    icone: "fa-solid fa-plane",
    titre: { fr: "Voyage", en: "Travel" },
    resume: {
      fr: "Voyager pour découvrir d'autres cultures, d'autres langues et d'autres paysages.",
      en: "Travelling to discover other cultures, languages and landscapes."
    },
    legende: { fr: "Islande, Portugal, Tenerife", en: "Iceland, Portugal, Tenerife" },
    image: "",
    sections: [
      {
        titre: { fr: "Où je suis allé", en: "Where I have been" },
        // Une carte par destination. "theme" choisit le drapeau (src/components/Drapeau.jsx)
        // et la couleur d'accent (classe CSS pays-<theme>, dans style.css).
        // - annee  : facultatif, affichée à côté du nom : "2024" ou { fr: "Juillet 2024", en: "July 2024" }
        // - photos : chemins depuis public/. Mets tes photos dans public/images/voyage/<dossier>/
        //            avec ces noms (jpg, format paysage). Tant qu'une photo manque,
        //            un cadre « Photo à venir » s'affiche à sa place.
        //            Tu peux ajouter ou retirer des lignes pour avoir plus ou moins de photos.
        //            Pour une vidéo, mets "video" à la place de "src" (fichier .mp4) :
        //            elle tourne en boucle, sans son, comme les clips des jeux.
        // - lieu   : facultatif, affiché en légende sous la photo/vidéo.
        // - cadrage : facultatif, partie de la photo à garder sur la tuile de l'accueil ("50% 30%").
        // - villes : facultatif, liste des villes visitées, affichées en pastilles sous le texte.
        pays: [
          {
            nom: { fr: "Islande", en: "Iceland" },
            theme: "islande",
            annee: { fr: "Février 2024", en: "February 2024" },
            texte: {
              fr: "En plein hiver, depuis Reykjavik, j'ai parcouru la côte sud de l'Islande : les cascades de Seljalandsfoss et de Skógafoss, à moitié prises dans la glace, et des paysages de neige à perte de vue. Le moment qui m'a le plus marqué reste ma première aurore boréale, au-dessus de la mer : un spectacle dont on ne se lasse pas.",
              en: "In the middle of winter, from Reykjavik, I explored Iceland's south coast: the Seljalandsfoss and Skógafoss waterfalls, half frozen, and snowy landscapes as far as the eye can see. The moment that stood out most was my first northern lights, over the sea: a sight you never get tired of."
            },
            villes: [
              { fr: "Reykjavik", en: "Reykjavik" }
            ],
            photos: [
              { src: "/images/voyage/islande/photo-1.jpg", cadrage: "50% 34%", lieu: { fr: "Seljalandsfoss", en: "Seljalandsfoss" }, alt: { fr: "La cascade de Seljalandsfoss sous la neige", en: "Seljalandsfoss waterfall in the snow" } },
              { src: "/images/voyage/islande/photo-2.jpg", cadrage: "50% 42%", lieu: { fr: "Aurores boréales", en: "Northern lights" }, alt: { fr: "Aurore boréale au-dessus de la mer, la nuit", en: "Northern lights over the sea at night" } },
              { src: "/images/voyage/islande/photo-3.jpg", cadrage: "50% 72%", lieu: { fr: "Skógafoss", en: "Skógafoss" }, alt: { fr: "La cascade de Skógafoss avec un arc-en-ciel", en: "Skógafoss waterfall with a rainbow" } }
            ]
          },
          {
            nom: { fr: "Portugal", en: "Portugal" },
            theme: "portugal",
            annee: { fr: "Juillet 2024", en: "July 2024" },
            texte: {
              fr: "Un été pour traverser le Portugal du nord au sud : Porto et ses quais, Nazaré et ses vagues géantes, Lisbonne et le palais de Pena à Sintra, puis l'Algarve, entre Lagos et Faro, avec ses falaises et ses criques. Ce qui m'a le plus marqué, c'est la culture locale, que j'ai adorée : un pays chaleureux, où l'on passe de la ville à l'océan en quelques heures.",
              en: "A summer spent crossing Portugal from north to south: Porto and its riverside, Nazaré and its giant waves, Lisbon and Pena Palace in Sintra, then the Algarve, between Lagos and Faro, with its cliffs and coves. What stood out most was the local culture, which I loved: a warm country where you go from the city to the ocean in just a few hours."
            },
            villes: [
              { fr: "Porto", en: "Porto" },
              { fr: "Nazaré", en: "Nazaré" },
              { fr: "Lisbonne", en: "Lisbon" },
              { fr: "Lagos", en: "Lagos" },
              { fr: "Faro", en: "Faro" }
            ],
            photos: [
              { video: "/images/voyage/portugal/video-1.mp4", lieu: { fr: "Nazaré", en: "Nazaré" }, alt: { fr: "Vue sur la plage de Nazaré depuis les hauteurs du Sítio", en: "View over Nazaré beach from the Sítio hilltop" } },
              { src: "/images/voyage/portugal/photo-2.jpg", cadrage: "8% 50%", lieu: { fr: "Palais de Pena, Sintra", en: "Pena Palace, Sintra" }, alt: { fr: "Le palais de Pena à Sintra, ses tours jaunes et rouges", en: "Pena Palace in Sintra, with its yellow and red towers" } },
              { src: "/images/voyage/portugal/photo-3.jpg", cadrage: "10% 50%", lieu: { fr: "Praia da Luz, Algarve", en: "Praia da Luz, Algarve" }, alt: { fr: "La baie de Praia da Luz et ses falaises, en Algarve", en: "The bay of Praia da Luz and its cliffs, in the Algarve" } }
            ]
          },
          {
            nom: { fr: "Tenerife", en: "Tenerife" },
            sousTitre: { fr: "Îles Canaries, Espagne", en: "Canary Islands, Spain" },
            theme: "tenerife",
            annee: { fr: "Février 2025", en: "February 2025" },
            texte: {
              fr: "J'ai fait le tour de presque toute l'île, qui change de paysage à chaque virage : forêts, plages de sable noir ou doré, villages et terres volcaniques. Le point fort a été l'ascension du Teide, le plus haut sommet d'Espagne, avec La Gomera et La Palma à l'horizon. Et en plein mois de février, profiter du soleil à Santa Cruz et sur la plage de Las Teresitas, ça ne se refuse pas.",
              en: "I went around almost the whole island, where the scenery changes at every turn: forests, black and golden sand beaches, villages and volcanic land. The highlight was climbing Mount Teide, Spain's highest peak, with La Gomera and La Palma on the horizon. And enjoying the sun in Santa Cruz and on Las Teresitas beach in the middle of February is hard to say no to."
            },
            villes: [
              { fr: "Tour de toute l'île", en: "All around the island" }
            ],
            photos: [
              { src: "/images/voyage/tenerife/photo-1.jpg", lieu: { fr: "Parc García Sanabria, Santa Cruz", en: "García Sanabria Park, Santa Cruz" }, alt: { fr: "Palmiers et fontaine du parc García Sanabria à Santa Cruz de Tenerife", en: "Palm trees and fountain in García Sanabria Park, Santa Cruz de Tenerife" } },
              { src: "/images/voyage/tenerife/photo-2.jpg", cadrage: "72% 50%", lieu: { fr: "Sommet du Teide", en: "Summit of Mount Teide" }, alt: { fr: "Au sommet du Teide, avec La Gomera et La Palma à l'horizon", en: "At the summit of Mount Teide, with La Gomera and La Palma on the horizon" } },
              { src: "/images/voyage/tenerife/photo-3.jpg", cadrage: "30% 50%", lieu: { fr: "Playa de Las Teresitas", en: "Las Teresitas beach" }, alt: { fr: "La plage de Las Teresitas et sa montagne, près de Santa Cruz", en: "Las Teresitas beach and its mountain, near Santa Cruz" } }
            ]
          }
        ]
      },
      {
        titre: { fr: "Ce que le voyage m'apporte", en: "What travelling brings me" },
        // photo : facultatif, le titre et le texte s'affichent alors par-dessus
        photo: "/images/voyage/tenerife/photo-2.jpg",
        texte: {
          fr: "Chaque voyage m'apprend quelque chose\u00a0: m'adapter à un pays et à une langue que je ne connais pas, organiser un itinéraire, et surtout aller à la rencontre d'autres cultures. C'est ce qui me donne envie de continuer à découvrir de nouveaux endroits.",
          en: "Every trip teaches me something: adapting to a country and a language I don't know, planning an itinerary, and above all discovering other cultures. That is what makes me want to keep exploring new places."
        }
      }
    ]
  }
];

export default interets;
