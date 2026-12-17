% Copyright 2026 Brice Canvel <brccvl@proton.me>
% SPDX-License-Identifier: CC-BY-NC-SA-4.0

# Quiz: binaire, caractères et images

Testez vos connaissances. Les réponses sont vérifiées automatiquement. En cas de
doute, relisez la [synthèse](synthese-representation.md).

```{defaults} quiz-check
:randomize:
:class: grid-2
```

## Le binaire

### Conversions

Écrivez les nombres binaires sans espaces.

```{role} nombre(quiz-input)
:right: width: 9rem;
:check: remove uppercase split
```

```{quiz}
:style: max-width: 34rem;
1.  {nombre}`11` $1011_2$ en décimal
2.  {nombre}`100` $1100100_2$ en décimal
3.  {nombre}`101101,00101101` $45$ en binaire
4.  {nombre}`11001000` $200$ en binaire
5.  {nombre}`AF` $1010\,1111_2$ en hexadécimal
6.  {nombre}`111100,00111100` $\mathrm{3C}_{16}$ en binaire
7.  {nombre}`7` Nombre de bits nécessaires pour écrire $100$ en binaire
8.  {nombre}`255` Plus grand entier non signé sur 8 bits (en décimal)
```

### Calculs sur 4 bits

```{quiz}
:style: max-width: 34rem;
1.  {nombre}`1101` $0110_2 + 0111_2$ sur 4 bits
2.  {nombre}`1101` Opposé de $0011_2$ en complément à 2, sur 4 bits
3.  {nombre}`-2` Valeur décimale de l'entier signé $1110_2$ (4 bits)
4.  {nombre}`-128` Plus petit entier signé sur 8 bits (en décimal)
```

### Questions à choix multiples

1.  Que se passe-t-il quand on calcule $1111_2 + 0001_2$ sur 4 bits?

    ````{quiz}
    ```{quiz-check}
    - :Un dépassement de capacité, le résultat est $0000_2$
    - Le résultat est $1\,0000_2$
    - Le résultat est $1111_2$
    - Le résultat est négatif
    ```
    ````

2.  Pourquoi utilise-t-on souvent l'hexadécimal en informatique?

    ````{quiz}
    ```{quiz-check}
    - :Un chiffre hexadécimal remplace exactement 4 bits, c'est plus court à écrire
    - Les ordinateurs calculent en base 16
    - Il permet d'écrire des nombres négatifs
    - Il prend moins de place en mémoire que le binaire
    ```
    ````

3.  Dans un entier signé en complément à 2, qu'indique le bit de poids fort
    (le plus à gauche)?

    ````{quiz}
    ```{quiz-check}
    - :Le signe (0 si positif, 1 si négatif)
    - Si le nombre est pair ou impair
    - Si un dépassement de capacité a eu lieu
    - Rien de particulier
    ```
    ````

## Les caractères

### Code ASCII

Utilisez la table ASCII de la [synthèse](synthese-representation.md). Écrivez
les codes en hexadécimal, sans espaces.

```{role} hexa(quiz-input)
:right: width: 9rem;
:check: remove uppercase
```

```{role} texte(quiz-input)
:right: width: 9rem;
```

```{quiz}
:style: max-width: 34rem;
1.  {hexa}`41` Code ASCII du caractère `A`
2.  {hexa}`7A` Code ASCII du caractère `z`
3.  {hexa}`4869` Code ASCII du mot `Hi`
4.  {texte}`a` Caractère dont le code est $61_{16}$
5.  {texte}`OK` Texte dont le code est $\mathrm{4F\ 4B}_{16}$
6.  {nombre}`128` Nombre de caractères de la table ASCII
7.  {nombre}`7` Nombre de bits d'un caractère ASCII
```

### Organisation de la table ASCII

```{role} plage(quiz-select)
:right:
:options: |
: caractères de contrôle
: espace
: chiffres
: majuscules
: minuscules
```

```{quiz}
:style: max-width: 30rem;
1.  {plage}`chiffres` $30_{16}$ à $39_{16}$
2.  {plage}`minuscules` $61_{16}$ à $\mathrm{7A}_{16}$
3.  {plage}`caractères de contrôle` $00_{16}$ à $\mathrm{1F}_{16}$
4.  {plage}`majuscules` $41_{16}$ à $\mathrm{5A}_{16}$
5.  {plage}`espace` $20_{16}$
```

### Unicode et UTF-8

```{quiz}
:style: max-width: 34rem;
1.  {nombre}`32` Nombre de bits du mot `chat` en UTF-8
2.  {nombre}`40` Nombre de bits du mot `Été` en UTF-8
3.  {nombre}`64` Nombre de caractères possibles en braille (6 points)
```

1.  Pourquoi l'ASCII ne suffit-il pas pour écrire du français?

    ````{quiz}
    ```{quiz-check}
    - :Il ne contient pas de lettres accentuées
    - Il ne contient pas de majuscules
    - Il ne contient pas de chiffres
    - Il prend trop de place
    ```
    ````

2.  Quel est le principal avantage de l'UTF-8?

    ````{quiz}
    ```{quiz-check}
    - :Il code tous les caractères Unicode, avec une taille variable selon le caractère
    - Il code chaque caractère sur 7 bits
    - Il ne contient que les caractères anglais
    - Il code chaque caractère sur 3 octets
    ```
    ````

## Les images

### Images vectorielles et matricielles

1.  Quelle image peut être agrandie sans perte de qualité?

    ````{quiz}
    ```{quiz-check}
    - :Une image vectorielle
    - Une image matricielle
    - Une image PPM
    - Une photo JPEG
    ```
    ````

2.  Une photo prise avec un téléphone est...

    ````{quiz}
    ```{quiz-check}
    - :une image matricielle
    - une image vectorielle
    ```
    ````

### Couleurs RGB

```{role} couleur(quiz-select)
:right:
:options: |
: rouge
: vert
: bleu
: jaune
: cyan
: magenta
: noir
: blanc
: gris
```

```{quiz}
:style: max-width: 30rem;
1.  {couleur}`cyan` $(0, 255, 255)$
2.  {couleur}`jaune` $(255, 255, 0)$
3.  {couleur}`magenta` `#FF00FF`
4.  {couleur}`noir` `#000000`
5.  {couleur}`gris` $(128, 128, 128)$
6.  {couleur}`bleu` `#0000FF`
```

```{quiz}
:style: max-width: 34rem;
1.  {hexa}`#0080FF` Code hexadécimal de la couleur $(0, 128, 255)$, avec le `#`
2.  {nombre}`3` Nombre d'octets pour coder une couleur RGB
3.  {nombre}`16777216` Nombre de couleurs différentes en RGB
```

### Formats PBM, PGM et PPM

1.  Quel est l'en-tête d'une image en niveaux de gris de 4 pixels de large et
    2 pixels de haut, avec une valeur maximale de 255?

    ````{quiz}
    ```{quiz-check}
    - :`P2 4 2 255`
    - `P2 2 4 255`
    - `P3 4 2 255`
    - `P1 4 2`
    ```
    ````

2.  Dans une image PBM (`P1`), que représente un pixel qui vaut `1`?

    ````{quiz}
    ```{quiz-check}
    - :Un pixel noir
    - Un pixel blanc
    - Un pixel gris
    - Un pixel rouge
    ```
    ````

3.  Dans une image PGM avec une valeur maximale de 255, que représente un
    pixel qui vaut `255`?

    ````{quiz}
    ```{quiz-check}
    - :Un pixel blanc
    - Un pixel noir
    - Un pixel gris foncé
    - Un pixel rouge
    ```
    ````

```{quiz}
:style: max-width: 34rem;
1.  {nombre}`36` Nombre de valeurs après l'en-tête d'une image PPM de $4 \times 3$ pixels
2.  {nombre}`12` Nombre de valeurs après l'en-tête d'une image PGM de $4 \times 3$ pixels
```

### Taille d'une image

Donnez la taille minimale d'une image de $100 \times 100$ pixels, en octets.

```{quiz}
:style: max-width: 34rem;
1.  {nombre}`1250` En noir et blanc (1 bit par pixel)
2.  {nombre}`2500` En 4 niveaux de gris (2 bits par pixel)
3.  {nombre}`30000` En couleurs RGB (3 octets par pixel)
```
