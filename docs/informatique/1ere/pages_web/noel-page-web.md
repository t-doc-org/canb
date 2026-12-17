% Copyright 2026 Brice Canvel <brccvl@proton.me>
% SPDX-License-Identifier: CC-BY-NC-SA-4.0

# Ma page web de Noël

Pour ce dernier cours avant les vacances, tu vas créer ta première page web :
une page de Noël à personnaliser. Tu reçois une base qui fonctionne déjà, à toi
de la transformer !

```{note}
**Deux langages :** le **HTML** décrit le contenu de la page (titres, textes,
images). Le **CSS** décrit son apparence (couleurs, polices, tailles).
```

## Le contenu de la page

### Étape 1 - Ouvrir ton projet

1.  Connecte-toi sur [webeditor.duckdns.org](https://webeditor.duckdns.org) avec
    l'e-mail et le mot de passe que tu as reçus, puis choisis un nouveau mot de
    passe.
2.  Ton projet **Ma page de Noël** est déjà créé. Clique sur **Ouvrir**.
3.  Observe les trois parties de l'éditeur. La page de départ est déjà là : un
    sapin apparaît dans l'aperçu.

```{figure} images/noel-web-editeur.png
:alt: Éditeur avec le HTML en haut à gauche, le CSS en bas à gauche et l'aperçu à droite
:width: 90%
:align: center

À gauche, le HTML en haut et le CSS en bas (vide au début). À droite, l'aperçu
de ta page.
```

### Étape 2 - Personnaliser la page

Tous les exemples dont tu as besoin se trouvent déjà dans la page : observe bien
le code. Ton travail est enregistré automatiquement.

- **Le titre :** remplace « Bienvenue sur ma page de Noël » par « Le Noël de
  ... » avec ton prénom.
- **Mon Noël :** complète les deux paragraphes, puis ajoutes-en un troisième. Tu
  peux parler d'une tradition, d'un souvenir, d'un plat ou de tes vacances.
- **Ma liste au père Noël :** remplace les « blah » par tes souhaits et ajoute au
  moins deux lignes. Les souhaits impossibles sont bienvenus !
- **Mes images de Noël :** ajoute 2 ou 3 images. Enregistre-les sur
  l'ordinateur, place ton curseur au bon endroit dans le HTML, puis utilise le
  bouton **Images** de l'éditeur : « Ajouter des images », puis « Insérer ».
- **L'image du haut :** remplace le sapin par une autre image de Noël, ou change
  sa largeur (`width`).
- **Un lien à découvrir :** remplace le lien par celui d'une recette, d'une
  chanson ou d'un film de Noël. Change aussi son texte, puis clique dessus dans
  l'aperçu pour le tester.

```{attention}
N'indique aucune donnée personnelle (nom de famille, adresse, numéro de
téléphone, photo de toi ou d'autres personnes). Choisis des images libres de
droits, par exemple sur [Pixabay](https://pixabay.com/fr/) ou
[Wikimedia Commons](https://commons.wikimedia.org).
```

### Étape 3 - Partager la page et échanger des vœux

1.  Crée un lien de partage : clique sur **Inviter**, puis sur **Copier le
    lien**.
2.  Envoie ce lien **à ton enseignant** et **à un ou plusieurs camarades**.
3.  Garde ta page ouverte. Dans un nouvel onglet, ouvre le lien d'un ou d'une
    camarade et clique sur **Rejoindre le projet**.
4.  Dans sa page, sous « Les vœux de mes camarades », ajoute un titre `<h3>` avec
    ton prénom et un paragraphe avec ton message.
5.  Reviens à l'onglet de ta page et lis les vœux que tu as reçus.

```{important}
Les personnes qui ont ton lien peuvent modifier ta page, même en même temps que
toi. Chez les autres, ne modifie que la partie des vœux : l'historique montre
qui a écrit quoi.

Dans ta liste, les projets de tes camarades portent le même nom que le tien :
reconnais ta page à son titre « Le Noël de ... ».
```

### Étape 4 - Synthèse

Une page web est composée de **balises**, par exemple `<h1> ... </h1>` pour
afficher un titre principal. Retrouve dans ta page la balise ouvrante qui
correspond à chaque rôle :

```{role} balise(quiz-input)
:right: width: 6rem;
:check: remove json
```

```{quiz}
:style: max-width: 30rem;
1.  {balise}`{"<h1>": true, "h1": true, "<h1></h1>": true}`
    Titre principal
2.  {balise}`{"<h2>": true, "h2": true, "<h2></h2>": true}`
    Titre un peu moins important
3.  {balise}`{"<h3>": true, "h3": true, "<h3></h3>": true}`
    Titre encore moins important
4.  {balise}`{"<p>": true, "p": true, "<p></p>": true}`
    Paragraphe
5.  {balise}`{"<img>": true, "img": true}`
    Image
6.  {balise}`{"<a>": true, "a": true, "<a></a>": true}`
    Lien vers une autre page
7.  {balise}`{"<ul>": true, "ul": true, "<ul></ul>": true}`
    Liste à puces
```

## L'apparence de la page

Ta page est encore un peu triste... À toi de la décorer ! En CSS, on indique
l'élément à modifier, puis ses propriétés :

```{code-block} text
élément {
  propriété: valeur;
}
```

### Étape 1 - Les couleurs de Noël

Recopie ce code dans **style.css**, puis regarde ce qui change :

```{code-block} css
body {
  background-color: darkgreen;
  color: white;
}

h1 {
  color: gold;
  text-align: center;
}
```

### Étape 2 - Ta décoration

1.  Remplace les couleurs par celles de ton choix.
2.  Change la couleur des titres `h2`.
3.  Le lien est difficile à lire sur le fond vert : change sa couleur. Quel est
    le nom de sa balise ?
4.  Essaie au moins trois propriétés du tableau.

| Exemple                    | Effet                                             |
| -------------------------- | ------------------------------------------------- |
| `font-family: cursive;`    | Police de caractères                              |
| `font-size: 20px;`         | Taille du texte                                   |
| `text-align: center;`      | Texte centré                                      |
| `border: 3px dashed red;`  | Bordure en traitillés rouges                      |
| `border-radius: 20px;`     | Coins arrondis, pour les images par exemple       |
| `list-style-type: "🎁 ";`  | Cadeaux à la place des puces, avec l'élément `ul` |

Tu trouveras d'autres idées dans l'onglet **Aide** de l'éditeur et dans cette
[liste de propriétés CSS](https://lesdocs.fr/principales-proprietes-et-valeurs-css/).

### Bonus - Faire tomber la neige

Ajoute ce code à la fin de **style.css**. Essaie ensuite de faire tomber la neige
plus vite.

```{code-block} css
body {
  background-image: radial-gradient(white 2px, transparent 3px),
                    radial-gradient(white 1px, transparent 2px);
  background-size: 90px 90px, 50px 50px;
  animation: neige 8s linear infinite;
}

@keyframes neige {
  to { background-position: 90px 180px, 0 150px; }
}
```

```{figure} images/noel-web-exemple.png
:alt: Page de Noël terminée, avec neige, titre doré et liste de souhaits
:width: 70%
:align: center

Un exemple de page terminée
```

**Joyeux Noël et bonnes vacances !**
