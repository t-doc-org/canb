% Copyright 2026 Brice Canvel <brccvl@proton.me>
% SPDX-License-Identifier: CC-BY-NC-SA-4.0

# Introduction aux caractères

Un ordinateur ne connaît que des 0 et des 1. Pour qu'il puisse écrire, afficher
ou stocker un texte, il faut un **code** qui associe une valeur à chaque
caractère. Des codes de ce genre existaient déjà bien avant les ordinateurs.

## Exercice {num2}`exercice`

Tom est enfermé dans un grand magasin. Pour appeler à l'aide, il allume et
éteint les lumières de sapins de Noël, en code binaire sur **5 bits**
(**allumé = 1, éteint = 0**). Quel est son message?

```{figure} images/tom-sapins.svg
:alt: Message de Tom, 14 lignes de 5 sapins allumés ou éteints
:width: 150px
:align: center
```

Chaque ligne donne un nombre, et chaque nombre correspond à une lettre:

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 |
|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| a | b | c | d | e | f | g | h | i | j | k | l | m |

| 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 | 26 |
|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| n | o | p | q | r | s | t | u | v | w | x | y | z |

```{role} input(quiz-input)
:right: width: 12rem;
:check: lowercase remove
```

```{quiz}
:style: max-width: 30rem;
- {input}`sos ouvrez moi`
  Message de Tom:
```

Vous pouvez vérifier vos conversions avec
[cet outil](https://coding.tools/fr/binary-to-decimal).

```{solution}
Le message est **SOS OUVREZ MOI**.

| Binaire | Décimal | Lettre |
|:-------:|:-------:|:------:|
| 10011 | 19 | s |
| 01111 | 15 | o |
| 10011 | 19 | s |
| 00000 | 0 | espace |
| 01111 | 15 | o |
| 10101 | 21 | u |
| 10110 | 22 | v |
| 10010 | 18 | r |
| 00101 | 5 | e |
| 11010 | 26 | z |
| 00000 | 0 | espace |
| 01101 | 13 | m |
| 01111 | 15 | o |
| 01001 | 9 | i |
```

## Code morse

Le code morse est un des premiers jeux de caractères codés. Il associe chaque
lettre de l'alphabet latin à une série de **pressions courtes** et de
**pressions longues** sur le manipulateur du télégraphe. Le nombre de signes
varie selon la lettre.

```{figure} images/morse.png
:alt: Tableau du code morse international
:width: 60%
:align: center
```

Exemple: Le mot **INFO** en morse.

| I | N | F | O |
|:-:|:-:|:-:|:-:|
| ● ● | ▬ ● | ● ● ▬ ● | ▬ ▬ ▬ |

## Braille

Le braille est une écriture qui se lit **avec les doigts**, inventée par Louis
Braille. Chaque caractère est formé de **6 points**, en relief ou non. Il y a
donc $2^6 = 64$ combinaisons possibles.

```{figure} images/braille.png
:alt: Alphabet braille de 1829
:width: 60%
:align: center

source: [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Final_braille.png),
alphabet de 1829
```

Exemple: Le mot **info** en braille.

| i | n | f | o |
|:-:|:-:|:-:|:-:|
| ⠊ | ⠝ | ⠋ | ⠕ |
