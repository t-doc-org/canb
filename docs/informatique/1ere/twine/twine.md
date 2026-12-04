% Copyright 2026 Brice Canvel <brccvl@proton.me>
% SPDX-License-Identifier: CC-BY-NC-SA-4.0

# Introduction au logiciel Twine

## Introduction

[Twine](https://twinery.org/2/) est un logiciel qui permet d'écrire des histoires dont vous êtes l'héroïne/le héro.

Dans ce tutoriel, le scénario suivant va être mis en place :
- Le joueur commence le jeu sur la rive d'une rivière ;
- Deux choix s'offre à lui : il traverse la rivière ou il marche 1km pour allez jusqu'au prochain pont ;
- S'il choisit de traverser la rivière, il se fait dévorer par les crocodiles ;
- S'il va jusqu'au pont, il traverse celui-ci et voit de l'autre côté une clé. Si peut la prendre ou la laisser ;
- Il poursuit ensuite sont chemin et se retrouve devant une grande muraille dans laquelle se trouve une porte. S'il a la clé, il peut ouvrir la porte, sinon, il doit retourner au début du jeu ;
- De l'autre côté de la muraille, un sage l'attend pour lui poser une énigme. S'il l'a résoud, il entre au paradis. Sinon, il finit emprisonné pour l'éternité.

Vous pouvez tester l'histoire [ici](https://e-apprendre.ch/twine_histoire.html).

## Découverte de Twine

### Créer une nouvelle histoire

Pour créer une nouvelle histoire :
```{figure} images/twine_1.png
:alt: Twine créer histoire
:width: 500px
:align: center
```

Une première page est automatiquement créée mais elle est vide :
Pour créer une nouvelle histoire :
```{figure} images/twine_2.png
:alt: Twine page vide
:width: 500px
:align: center
```

En double cliquant sur la page, on peut modifier son contenu et changer son nom :
Pour créer une nouvelle histoire :
```{figure} images/twine_3.png
:alt: Twine ajouter contenu
:width: 500px
:align: center
```

### Proposer différents chemins

Pour proposer différents chemins, on peut utiliser la syntaxe ```[[Message->nom de la page]]```. Par exemple, pour notre scénario :
```{figure} images/twine_4.png
:alt: Twine ajouter chemins - 1
:width: 500px
:align: center
```

Cela créé 2 nouvelles pages :
```{figure} images/twine_5.png
:alt: Twine ajouter chemins - 2
:width: 500px
:align: center
```

On peut directement compléter la page pieds qui marque la fin de l'aventure :
```{figure} images/twine_6.png
:alt: Twine crocodiles
:width: 500px
:align: center
```

Et également le début de la page pont :
```{figure} images/twine_7.png
:alt: Twine pont
:width: 500px
:align: center
```

### Utiliser des variables pour différencier le déroulement de l'histoire
Lorsque le joueur arrive au bout du pont, il peut prendre ou non la clé.

La possession ou non de la clé sera nécessaire lorsqu'il arrivera devant la porte.

Pour garder une trace de son action, on va créer une variable ```key``` qui prendra comme valeur ```true``` s'il a pris la clé et ```false``` autrement.

Pour ce faire, on utilise la syntaxe : ```(set: $nomDeVariable to ...)```.

Dans notre exemple, cela donne :
```{figure} images/twine_8.png
:alt: Twine prend clé
:width: 500px
:align: center
```

```{figure} images/twine_9.png
:alt: Twine laisse clé
:width: 500px
:align: center
```

### Faire des choix
Le joueur poursuit son chemin et arrive devant une porte :
```{figure} images/twine_10.png
:alt: Twine ouvrir porte - 1
:width: 500px
:align: center
```

A ce moment de l'histoire, on voudrait que la porte s'ouvre s'il a pris la clé précédemment et sinon qu'il retourne au début du jeu.

Pour cela, on peut utiliser une structure ```if...else``` :

```
(if: qqc)
[Ce qu'il faut faire si c'est vrai]
(else:)
[Ce qu'il faut faire si ce n'est pas vrai]
```

Dans notre scénario, si la valeur de ```key``` est ```true```, le joueur continue et se voit poser une énigme, sinon il retourne au départ :
```{figure} images/twine_11.png
:alt: Twine ouvrir porte - 2
:width: 500px
:align: center
```

### Demander une info à l'utilisateur
Le joueur va se voir poser une énigme. Il va devoir répondre. Pour cela, on va utiliser l'instruction ```input-box``` qui affiche une zone de texte directement dans la page, dans laquelle le joueur peut écrire sa réponse. Grâce au mot ```bind```, ce que le joueur écrit est automatiquement stocké dans la variable ```reponse``` (cela est similaire à ```reponse=input()``` en python) :
```{figure} images/twine_12.png
:alt: Twine énigme - 1
:width: 500px
:align: center
```

```
Vous avez passé la muraille et vous vous retrouvez nez à nez avec un sage. Celui-ci vous pose une énigme.

Mon premier est une portion.
Mon second est au bout de la bouche.
Mon troisième possède 5 doigts.
Passe muraille ne se sépare jamais de mon tout.

(set: $reponse to "")
(input-box: bind $reponse, "=X=", 1)

[[Répondre->verification]]
```

Quelques explications :
- ```(set: $reponse to "")``` vide la variable au cas où le joueur aurait déjà joué une partie ;
- ```"=X="``` indique la largeur de la zone de texte (ici, un tiers de la page, centré) et ```1``` le nombre de lignes ;
- le lien ```Répondre``` mène à une nouvelle page ```verification``` : c'est lorsque le joueur clique dessus que sa réponse est validée.

Il faut ensuite vérifier si la réponse est correcte. Dans la page ```verification```, on utilise à nouveau une structure ```if...else``` :
```{figure} images/twine_13.png
:alt: Twine énigme - 2
:width: 500px
:align: center
```

```
(if: $reponse is "parchemin")
[Félicitations, vous avez répondu juste. Vous pouvez entrer au paradis.]
(else:)
[La réponse est fausse et le sage vous fait prisonnier. C'est la fin du voyage pour vous.]
```

```{note}
La vérification se fait dans une autre page, car si on écrivait le ```if``` directement sous la zone de texte, il serait évalué tout de suite, avant même que le joueur ait écrit quoi que ce soit.
```

```{tip}
La comparaison est sensible aux majuscules : ```Parchemin``` sera considéré comme faux. Pour accepter les deux, on peut écrire ```(if: (lowercase: $reponse) is "parchemin")```.
```

## L'histoire complète
Voici les différentes pages que nous avons créées avec les liens qui existent entre elles :
```{figure} images/twine_14.png
:alt: Twine tout
:width: 700px
:align: center
```

## Améliorer la présentation
Dans le contenu de la page, il est possible d'utiliser des balises HTML.

Il est donc possible d'utiliser des titres, d'ajouter des images, etc.

Pour la page où le joueur se trouve face à une muraille, on pourrait par exemple ajouter l'image d'une muraille :
```{figure} images/twine_15.png
:alt: Twine muraille - 1
:width: 500px
:align: center
```
ce qui donne l'affichage suivant :
```{figure} images/twine_16.png
:alt: Twine muraille - 1
:width: 700px
:align: center
```

## Ressources supplémentaires

[Tutoriel 1/3](https://www.fiction-interactive.fr/tutoriel-premier-jeu-en-twine/)

[Tutoriel 1/3](https://www.fiction-interactive.fr/tutoriel-twine-premieres-macros-et-structures-conditionnelles/)

[Tutoriel 1/3](https://www.fiction-interactive.fr/tutoriel-twine-2-les-variables/)

[Autre tutoriel (vidéo)](https://www.youtube.com/watch?embed=no&v=Eig-Z-wYdRc)

[Documentation (en anglais)](https://twinery-org.translate.goog/cookbook/index.html?_x_tr_sl=auto&_x_tr_tl=fr&_x_tr_hl=en-US&_x_tr_pto=wapp)

Pour traduire ces tutoriels, utiliser [Google translate websites](https://translate.google.com/?sl=auto&tl=de&op=websites).
