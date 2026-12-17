% Copyright 2026 Brice Canvel <brccvl@proton.me>
% SPDX-License-Identifier: CC-BY-NC-SA-4.0

# Un sapin de Noël en Python

À deux, vous allez décorer un sapin de Noël en Python : des boules, des étoiles
et des cadeaux. Vous écrirez **dans le même programme, en même temps**, chacun
sur son ordinateur.

```{note}
**turtle** est un module de Python pour dessiner. On donne des ordres à une
tortue : avancer, tourner, changer de couleur... Elle laisse une trace derrière
elle.
```

## Échauffement - chacun pour soi

1.  Connecte-toi sur [webeditor.duckdns.org](https://webeditor.duckdns.org) (la
    première fois, choisis un nouveau mot de passe). Ouvre ensuite la page
    [webeditor.duckdns.org/essai-python](https://webeditor.duckdns.org/essai-python).
2.  Efface le programme présent, recopie celui-ci et clique sur **Exécuter** :

    ```{code-block} python
    import turtle

    tortue = turtle.Turtle()
    tortue.forward(100)
    tortue.left(90)
    tortue.forward(50)
    ```

    La tortue part du centre et regarde vers la droite. Elle avance de 100,
    tourne de 90 degrés à gauche, puis avance de 50.

3.  Change les deux distances et l'angle. Observe ce qui se passe.
4.  Complète le programme pour dessiner un **carré** de côté 100. Une boucle
    `for` évite de répéter les lignes.
5.  Remplis ton carré de rouge : ajoute `tortue.color("red")` et
    `tortue.begin_fill()` avant le dessin, puis `tortue.end_fill()` après.

```{important}
**Un paramètre, c'est quoi ?** C'est la valeur entre parenthèses, qui précise
l'ordre. Dans `tortue.forward(100)`, le paramètre est `100` : la distance à
parcourir. Avec `tortue.forward(20)`, l'ordre est le même, mais la tortue avance
moins.
```

| Ordre                 | Effet                                                |
| --------------------- | ---------------------------------------------------- |
| `tortue.forward(100)` | Avancer de 100                                       |
| `tortue.left(90)`     | Tourner à gauche de 90 degrés (`right` : à droite)   |
| `tortue.circle(30)`   | Dessiner un cercle de rayon 30                       |
| `tortue.color("red")` | Choisir la couleur, en anglais et entre guillemets   |
| `tortue.pensize(5)`   | Choisir l'épaisseur du trait                         |

## Former l'équipe

1.  Décidez qui est l'élève A et qui est l'élève B.
2.  **Élève A :** ouvre ton projet **Sapin de Noël**, clique sur **Inviter**,
    copie le lien et envoie-le à B.
3.  **Élève B :** ouvre le lien de A et clique sur **Rejoindre le projet**.
4.  Vérifiez que vous voyez chacun deux pastilles en haut à droite : « Moi » et
    le nom de l'autre.
5.  Cliquez chacun sur **Exécuter**. Un sapin apparaît, avec une boule rouge et
    une étoile dorée.

```{attention}
**Élève B :** tu as maintenant deux projets **Sapin de Noël** dans ta liste. Si
tu fermes la page, ouvre celui où tu vois **le nom de ton ou ta camarade** dans
la colonne « Avec ». Laisse l'autre (« Projet individuel ») de côté.
```

Le partage du travail :

| Élève A    | Élève B     | Ensemble    |
| ---------- | ----------- | ----------- |
| Les boules | Les étoiles | Les cadeaux |

```{tip}
**Travailler à deux dans le même programme.** Écris seulement dans ta partie.
Chacun exécute le programme de son côté : clique de nouveau sur **Exécuter** pour
voir ce que l'autre a ajouté. Si une erreur apparaît, regarde le numéro de ligne
(`line`) : elle vient peut-être d'une ligne que l'autre est en train d'écrire.
```

## Décorer le sapin

Deux fonctions sont déjà prêtes : `boule` pour A et `etoile` pour B. Elles ont
chacune **quatre paramètres**, toujours dans le même ordre :

```{code-block} python
boule(0, -100, "red", 12)
```

| Paramètre | Valeur ici | Rôle                                                         |
| --------- | ---------- | ------------------------------------------------------------ |
| `x`       | `0`        | Position horizontale : négatif à gauche, positif à droite    |
| `y`       | `-100`     | Position verticale : négatif en bas, positif en haut         |
| `couleur` | `"red"`    | Couleur, entre guillemets                                    |
| `taille`  | `12`       | Taille : plus le nombre est grand, plus la boule est grosse  |

Une seule fonction suffit donc pour dessiner toutes les boules : on change
seulement les valeurs. Aide-toi de cette image pour choisir `x` et `y` :

```{figure} images/noel-python-grille.png
:alt: Sapin avec les coordonnées, x de -350 à 350 et y de -250 à 250
:width: 80%
:align: center

Le point (0, 0) est au centre. Le sommet du sapin est au point (0, 150).
```

**Élève A - les boules**, dans sa partie :

1.  Change la couleur de la boule rouge.
2.  Ajoute une boule au point (-80, -110).
3.  Ajoute au moins cinq autres boules, de couleurs et de tailles différentes.

**Élève B - les étoiles**, dans sa partie :

1.  Change la taille de l'étoile du sommet.
2.  Ajoute une étoile au point (50, -70).
3.  Ajoute au moins trois étoiles sur le sapin et trois petites dans le ciel.

Quelques couleurs : `red`, `gold`, `orange`, `violet`, `deepskyblue`, `white`,
`yellow`, `pink`, `silver`.

**Échangez :** A ajoute une étoile et B ajoute une boule. Chacun explique à
l'autre ses quatre paramètres.

## Les cadeaux - ensemble

Cette fois, la fonction n'est pas terminée : c'est à vous de l'écrire ! Cherchez
`def cadeau` dans la partie commune.

```{code-block} python
def cadeau(x, y, couleur, taille):
    aller(x, y)
    # Élève A : écris la boîte ici

    aller(x + taille / 2, y)
    # Élève B : écris le ruban ici
```

Au moment de l'appel `cadeau(-200, -220, "crimson", 60)`, la variable `couleur`
vaut `"crimson"` et la variable `taille` vaut `60`. Dans la fonction, on écrit
donc `couleur` et `taille`, **sans guillemets**, à la place des valeurs.

1.  **Élève A - la boîte :** sous « écris la boîte ici », dessine un carré
    rempli, comme dans l'échauffement. Son côté est `taille` et sa couleur est
    `couleur`.
2.  **Élève B - le ruban :** sous « écris le ruban ici », choisis une couleur et
    une épaisseur de 6. Tourne ensuite à gauche et avance de `taille`.
3.  Exécutez le programme : le cadeau doit apparaître à gauche du sapin.
4.  Sous l'appel déjà présent, ajoutez au moins trois cadeaux avec d'autres
    positions, couleurs et tailles.

```{attention}
**Le décalage :** toutes les lignes de la fonction commencent par 4 espaces. La
fonction `aller(x, y)` est déjà écrite : elle déplace la tortue sans dessiner et
la fait regarder vers la droite.
```

## Bonus

1.  Faites tomber la neige et signez votre carte : ajoutez ce code à la fin du
    programme.

    ```{code-block} python
    import random

    for i in range(60):
        x = random.randint(-340, 340)
        y = random.randint(-170, 240)
        aller(x, y)
        tortue.dot(4, "white")

    aller(0, 205)
    tortue.color("gold")
    tortue.write("Joyeux Noël !", align="center", font=("Arial", 24))
    ```

2.  Changez le nombre de flocons, leur taille, puis le message.
3.  Inventez une décoration : un nœud sur les cadeaux, une guirlande, un bonhomme
    de neige...

## Synthèse

À compléter ensemble.

### Question 1

```{role} nombre(quiz-input)
:style: width: 4rem; text-align: center;
:check: trim
```

```{quiz}
Quel est le paramètre dans `tortue.left(45)` ? {nombre}`45`
```

### Question 2

```{role} dessin(quiz-select)
:options: |
: Une grande étoile blanche en bas à gauche
: Une petite étoile blanche en haut à gauche
: Une petite étoile blanche en haut à droite
: Une petite boule blanche en haut à gauche
```

```{quiz}
Que dessine `etoile(-200, 150, "white", 8)` ?
{dessin}`Une petite étoile blanche en haut à gauche`
```

### Question 3

```{role} appel(quiz-input)
:style: width: 16rem;
:check: remove json
```

```{quiz}
Écris l'appel pour une boule bleue (`"blue"`) de taille 20 au point (30, -90) :
{appel}`{"boule(30,-90,\"blue\",20)": true, "boule(30,-90,'blue',20)": true}`
```

### Question 4

Pourquoi écrit-on `forward(taille)` et non `forward(60)` dans la fonction
`cadeau` ?

```{solution}
Avec `forward(60)`, tous les cadeaux auraient la même taille. Avec
`forward(taille)`, la fonction utilise la valeur donnée au moment de l'appel :
une seule fonction dessine des cadeaux de toutes les tailles.
```

### Question 5

Qu'avez-vous trouvé facile ou difficile en travaillant dans le même programme ?
Discutez-en à deux.

```{figure} images/noel-python-exemple.png
:alt: Sapin décoré de boules et d'étoiles, avec des cadeaux, de la neige et le texte Joyeux Noël
:width: 70%
:align: center

Un exemple de sapin décoré
```

**Joyeux Noël et bonnes vacances !**
