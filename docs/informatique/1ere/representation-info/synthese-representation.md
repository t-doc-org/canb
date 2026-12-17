% Copyright 2026 Brice Canvel <brccvl@proton.me>
% SPDX-License-Identifier: CC-BY-NC-SA-4.0

# Synthèse: binaire, caractères et images

<link rel="stylesheet" href="../../../_static/pnm_editor.css">
<script src="../../../_static/pnm_editor.js"></script>

Un ordinateur ne manipule que des **0** et des **1**: les **bits**. Pour
enregistrer un nombre, un texte ou une image, il faut donc le transformer en une
suite de bits. Cette page résume comment on représente les nombres entiers, les
caractères et les images.

Pour vous entraîner: [quiz de révision](quiz-representation.md).

## Le binaire

### Les bases

| Base | Nom         | Symboles utilisés          | Exemple                                                                              |
| :--: | :---------- | :------------------------- | :----------------------------------------------------------------------------------- |
| 10   | décimal     | 0 à 9                      | $7356 = 7 \cdot 10^3 + 3 \cdot 10^2 + 5 \cdot 10^1 + 6 \cdot 10^0$                   |
| 2    | binaire     | 0 et 1                     | $10101_2 = 1 \cdot 2^4 + 0 \cdot 2^3 + 1 \cdot 2^2 + 0 \cdot 2^1 + 1 \cdot 2^0 = 21$ |
| 16   | hexadécimal | 0 à 9, puis A (10) à F (15) | $\mathrm{3A}_{16} = 3 \cdot 16^1 + 10 \cdot 16^0 = 58$                                        |

```{important}
Quand on n'utilise pas la base 10, on écrit la base en indice:
$100 \neq 100_2$ (le second vaut 4).
```

### Conversions

**Binaire → décimal**: on écrit le nombre comme une somme de puissances de 2,
puis on additionne.

$$1101101_2 = 64 + 32 + 0 + 8 + 4 + 0 + 1 = 109$$

**Décimal → binaire**: on décompose le nombre en puissances de 2, en partant de
la plus grande qui « rentre » dans le reste.

| $2^n$             | $2^7$ | $2^6$ | $2^5$ | $2^4$ | $2^3$ | $2^2$ | $2^1$ | $2^0$ |
| :---------------: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
|                   | 128   | 64    | 32    | 16    | 8     | 4     | 2     | 1     |
| $2^n \leq$ reste? | 1     | 0     | 0     | 1     | 0     | 1     | 0     | 1     |
| Reste             | $149$ | $21$  | $21$  | $21$  | $5$   | $5$   | $1$   | $1$   |

$$149 = 1001\,0101_2$$

**Binaire ↔ hexadécimal**: un chiffre hexadécimal correspond exactement à
**4 bits**. On groupe les bits par 4 depuis la droite (ou on remplace chaque
chiffre hexadécimal par ses 4 bits).

| binaire     | 1010 | 0000 | 1101 | 0111 |
| ----------- | :--: | :--: | :--: | :--: |
| valeur      | 10   | 0    | 13   | 7    |
| hexadécimal | A    | 0    | D    | 7    |

$$1010\,0000\,1101\,0111_2 = \mathrm{A0D7}_{16}$$

### Nombre de bits

Avec $n$ bits, on peut écrire $2^n$ valeurs différentes. Pour un entier
positif (non signé), ce sont les nombres de $0$ à $2^n - 1$.

| Nombre de bits | Valeurs possibles | Plus grand entier non signé |
| :------------: | :---------------: | :-------------------------: |
| 4              | $2^4 = 16$        | $15 = 1111_2$               |
| 8 (1 octet)    | $2^8 = 256$       | $255 = 1111\,1111_2$        |
| 16             | $2^{16} = 65\,536$ | $65\,535$                  |

### Addition et dépassement de capacité

On additionne comme en base 10, mais il y a une retenue dès qu'on atteint 2:
$0 + 1 = 1$, $1 + 1 = 10_2$, $1 + 1 + 1 = 11_2$.

```{code-block} text
     1 1     (retenues)
   1 0 1 1
 + 0 0 1 1
 ---------
   1 1 1 0
```

Si le résultat demande plus de bits que ceux disponibles, le bit en trop est
perdu: c'est un **dépassement de capacité** (*overflow*). Sur 4 bits,
$1101_2 + 1010_2 = \cancel{1}0111_2$, soit $13 + 10 = 7$: le résultat est faux.

### Entiers signés: le complément à 2

Pour représenter des entiers négatifs, le bit de poids fort (le plus à gauche)
indique le **signe**: 0 pour un nombre positif, 1 pour un nombre négatif.

Pour obtenir l'**opposé** d'un nombre:

1. on inverse tous les bits (0 → 1 et 1 → 0);
2. on ajoute 1.

Exemple sur 4 bits: l'opposé de $0101_2$ ($5$) est $1010_2 + 1 = 1011_2$ ($-5$).

| Sur $n$ bits     | Non signé          | Signé (complément à 2) |
| :--------------- | :----------------: | :--------------------: |
| plus petit       | $0$                | $-2^{n-1}$             |
| plus grand       | $2^n - 1$          | $2^{n-1} - 1$          |
| exemple, 4 bits  | de $0$ à $15$      | de $-8$ à $7$          |
| exemple, 8 bits  | de $0$ à $255$     | de $-128$ à $127$      |

## Les caractères

Pour représenter un texte, on associe à chaque caractère un **numéro unique**
(son code), qui est ensuite écrit en binaire. Avant l'informatique, le **morse**
(signaux courts et longs) et le **braille** (6 points en relief ou non, donc
$2^6 = 64$ combinaisons) codaient déjà des caractères.

### Le code ASCII

L'**ASCII** (*American Standard Code for Information Interchange*, années 60)
code **128 caractères** sur **7 bits** ($2^7 = 128$). Les codes s'écrivent
souvent en hexadécimal: la ligne donne le premier chiffre, la colonne le second.

|        | _0 | _1 | _2 | _3 | _4 | _5 | _6 | _7 | _8 | _9 | _A | _B | _C | _D | _E | _F |
| :----: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| **2_** | esp. | `!` | `"` | `#` | `$` | `%` | `&` | `'` | `(` | `)` | `*` | `+` | `,` | `-` | `.` | `/` |
| **3_** | `0` | `1` | `2` | `3` | `4` | `5` | `6` | `7` | `8` | `9` | `:` | `;` | `<` | `=` | `>` | `?` |
| **4_** | `@` | `A` | `B` | `C` | `D` | `E` | `F` | `G` | `H` | `I` | `J` | `K` | `L` | `M` | `N` | `O` |
| **5_** | `P` | `Q` | `R` | `S` | `T` | `U` | `V` | `W` | `X` | `Y` | `Z` | `[` | `\` | `]` | `^` | `_` |
| **6_** | `` ` `` | `a` | `b` | `c` | `d` | `e` | `f` | `g` | `h` | `i` | `j` | `k` | `l` | `m` | `n` | `o` |
| **7_** | `p` | `q` | `r` | `s` | `t` | `u` | `v` | `w` | `x` | `y` | `z` | `{` | `\|` | `}` | `~` | DEL |

Exemple: `A` est à la ligne `4_` et à la colonne `_1`: son code est $41_{16}$.
Le mot `INFO` s'écrit $\mathrm{49\ 4E\ 46\ 4F}_{16}$.

| Codes (décimal) | Codes (hexadécimal)     | Caractères                                         |
| :-------------: | :---------------------: | :------------------------------------------------- |
| 0 à 31          | $00_{16}$ à $\mathrm{1F}_{16}$   | caractères de contrôle (retour à la ligne, bip...) |
| 32              | $20_{16}$               | espace                                             |
| 48 à 57         | $30_{16}$ à $39_{16}$   | chiffres                                           |
| 65 à 90         | $41_{16}$ à $\mathrm{5A}_{16}$   | majuscules                                         |
| 97 à 122        | $61_{16}$ à $\mathrm{7A}_{16}$   | minuscules                                         |

L'ASCII a été conçu pour l'anglais: il ne contient **aucun caractère
accentué**. L'**ASCII étendu** utilise 8 bits pour ajouter des caractères, mais
il n'est pas le même dans tous les pays.

### Unicode et UTF-8

L'**Unicode** est une table qui donne un numéro à **plus d'un million de
caractères**: toutes les langues, des symboles et des emojis. Coder chaque
caractère sur 3 octets prendrait trois fois plus de place que l'ASCII.

L'**UTF-8** code tous les caractères de l'Unicode avec une **taille variable**:
les caractères les plus courants prennent le moins de place.

| Octets | Bits | Caractères                                         |
| :----: | :--: | :------------------------------------------------- |
| 1      | 8    | table ASCII (le code commence par `0`)             |
| 2      | 16   | lettres accentuées et autres langues courantes     |
| 3      | 24   | chinois, japonais, coréen...                       |
| 4      | 32   | emojis, symboles mathématiques...                  |

Exemple: le « é » (U+00E9) s'écrit sur 2 octets, `110 00011  10 101001`. Les
bits `110` et `10` indiquent la taille du caractère.

Taille du mot « Début » (5 caractères):

| Encodage | Calcul                | Taille   | Résultat                    |
| :------- | :-------------------: | -------: | :-------------------------- |
| ASCII    | $5 \cdot 7$           | 35 bits  | « Debut » (pas d'accent)    |
| Unicode  | $5 \cdot 24$          | 120 bits | « Début »                   |
| UTF-8    | $4 \cdot 8 + 1 \cdot 16$ | 48 bits | « Début »                 |

## Les images

### Images vectorielles et matricielles

| Image vectorielle                                  | Image matricielle                                   |
| :------------------------------------------------- | :-------------------------------------------------- |
| décrit des **objets géométriques** (cercles, segments...) | une **grille de pixels**, chacun d'une seule couleur |
| fichier léger                                      | fichier lourd (des millions de pixels)              |
| s'agrandit **sans perte**                          | agrandie, l'image se **pixellise**                  |
| icônes, logos, schémas (format SVG)                | photos (formats PNG, JPEG, PBM, PGM, PPM)           |

### Les couleurs: le système RGB

Une couleur est un mélange de **rouge**, de **vert** et de **bleu** (synthèse
additive). Chaque composante va de **0** à **255** (1 octet): une couleur
occupe donc **3 octets**, ce qui donne $2^{24} = 16\,777\,216$ couleurs.

| Couleur | Nom | Décimal (R, G, B) | Hexadécimal |
| :-----: | :-- | :---------------: | :---------: |
| <span style="display:inline-block;width:3em;height:1.2em;border:1px solid #888;background:#FF0000"></span> | rouge | (255, 0, 0) | `#FF0000` |
| <span style="display:inline-block;width:3em;height:1.2em;border:1px solid #888;background:#00FF00"></span> | vert | (0, 255, 0) | `#00FF00` |
| <span style="display:inline-block;width:3em;height:1.2em;border:1px solid #888;background:#0000FF"></span> | bleu | (0, 0, 255) | `#0000FF` |
| <span style="display:inline-block;width:3em;height:1.2em;border:1px solid #888;background:#FFFF00"></span> | jaune | (255, 255, 0) | `#FFFF00` |
| <span style="display:inline-block;width:3em;height:1.2em;border:1px solid #888;background:#00FFFF"></span> | cyan | (0, 255, 255) | `#00FFFF` |
| <span style="display:inline-block;width:3em;height:1.2em;border:1px solid #888;background:#FF00FF"></span> | magenta | (255, 0, 255) | `#FF00FF` |
| <span style="display:inline-block;width:3em;height:1.2em;border:1px solid #888;background:#000000"></span> | noir | (0, 0, 0) | `#000000` |
| <span style="display:inline-block;width:3em;height:1.2em;border:1px solid #888;background:#FFFFFF"></span> | blanc | (255, 255, 255) | `#FFFFFF` |

Trois composantes égales donnent un **gris**, d'autant plus clair que la valeur
est grande.

### Les formats PBM, PGM et PPM

Ce sont des fichiers texte qui contiennent, dans l'ordre: le **format**, la
**largeur** puis la **hauteur**, la **valeur maximale** (sauf en PBM), puis la
valeur de chaque pixel, **ligne par ligne, de haut en bas et de gauche à
droite**.

| Format | Image           | Code | Valeur maximale | Valeurs par pixel | Signification             |
| :----- | :-------------- | :--: | :-------------: | :---------------: | :------------------------ |
| PBM    | noir et blanc   | `P1` | non             | 1                 | `1` = noir, `0` = blanc   |
| PGM    | niveaux de gris | `P2` | oui             | 1                 | `0` = noir, max = blanc   |
| PPM    | couleurs        | `P3` | oui (souvent 255) | 3 (R, G, B)     | une couleur RGB par pixel |

Après l'en-tête, il y a $\text{largeur} \times \text{hauteur} \times
\text{valeurs par pixel}$ valeurs.

**Exemple en PBM** (`P1`): une image de $5 \times 5$ pixels, donc
$5 \times 5 = 25$ valeurs. Chaque `1` est un pixel noir, chaque `0` un pixel
blanc.

<pre class="pnm-editor" data-readonly data-size="150">
P1
5 5
0 1 0 1 0
0 1 0 1 0
0 0 0 0 0
1 0 0 0 1
0 1 1 1 0
</pre>

**Exemple en PGM** (`P2`): une image de $4 \times 2$ pixels avec une valeur
maximale de 3, donc $4 \times 2 = 8$ valeurs. On obtient 4 nuances: `0` (noir),
`1` (gris foncé), `2` (gris clair) et `3` (blanc).

<pre class="pnm-editor" data-readonly data-size="150">
P2
4 2
3
0 1 2 3
3 2 1 0
</pre>

**Exemple en PPM** (`P3`): une image de $3 \times 2$ pixels, donc
$3 \times 2 \times 3 = 18$ valeurs. Chaque pixel est décrit par trois valeurs
(rouge, vert, bleu).

<pre class="pnm-editor" data-readonly data-size="150">
P3
3 2
255
255 0 0     0 255 0     0 0 255
255 255 0   0 0 0       255 255 255
</pre>

### La taille d'une image

$$\text{taille en bits} = \text{nombre de pixels} \times \text{bits par pixel}$$

Avec $n$ bits par pixel, on a $2^n$ couleurs ou nuances. Pour une image de
$1920 \times 1080 = 2\,073\,600$ pixels:

| Image             | Bits par pixel | Taille              |
| :---------------- | :------------: | ------------------: |
| noir et blanc     | 1              | 259,2 ko            |
| 4 niveaux de gris | 2              | 518,4 ko            |
| 8 niveaux de gris | 3              | 777,6 ko            |
| couleurs RGB      | 24             | $\simeq$ 6,2 Mo     |
