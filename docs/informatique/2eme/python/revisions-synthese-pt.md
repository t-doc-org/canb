% Copyright 2026 Brice Canvel <brccvl@proton.me>
% SPDX-License-Identifier: CC-BY-NC-SA-4.0

# Révisions - Synthèse - Python tutor

Résumé des notions de base en Python, avec les exemples de la présentation.
Chaque programme s'exécute pas à pas avec [Python Tutor](https://pythontutor.com):
les boutons permettent d'avancer, de reculer ou de revenir au début, et le
programme affiche à chaque étape la valeur des variables et la sortie.

Pour les programmes qui utilisent `input()`, les réponses de l'utilisateur sont
fixées à l'avance; elles sont indiquées au-dessus du programme.

## Variables et types

Une variable est créée avec une **affectation**: `nom = valeur`.

- Noms: lettres, chiffres et `_`, sans accent, pas de chiffre au début.
- Majuscules et minuscules sont différentes: `age` et `Age` sont deux variables.
- Une nouvelle affectation remplace l'ancienne valeur.
- Une variable stocke un **résultat**, pas un calcul.

| Type    | Description            | Exemples               |
| :------ | :--------------------- | :--------------------- |
| `int`   | nombre entier          | `17`, `-3`             |
| `float` | nombre à virgule       | `1.75`, `5.0`, `8 / 4` |
| `str`   | texte entre guillemets | `"Bob"`, `"17"`        |
| `bool`  | vrai ou faux           | `True`, `5 > 7`        |

La fonction `type()` donne le type d'une valeur. Le symbole `#` introduit un
commentaire: la fin de la ligne est ignorée par Python.

### Affectation

```{iframe} https://pythontutor.com/iframe-embed.html#code=age%20%3D%2017%0Aage%20%3D%20age%20%2B%2010%0Aprint%28%22Dans%2010%20ans%2C%20tu%20auras%22%2C%20age%2C%20%22ans.%22%29&codeDivHeight=400&codeDivWidth=350&cumulative=false&curInstr=0&heapPrimitives=nevernest&origin=opt-frontend.js&py=3&rawInputLstJSON=%5B%5D&textReferences=false
:style: height: 400px; width: 100%;
```

### Types de variables

```{iframe} https://pythontutor.com/iframe-embed.html#code=age%20%3D%2017%0Ataille%20%3D%201.75%0Aprenom%20%3D%20%22Bob%22%0Amajeur%20%3D%20age%20%3E%3D%2018%0Aprint%28type%28age%29%2C%20type%28taille%29%29%0Aprint%28type%28prenom%29%2C%20type%28majeur%29%29&codeDivHeight=400&codeDivWidth=350&cumulative=false&curInstr=0&heapPrimitives=nevernest&origin=opt-frontend.js&py=3&rawInputLstJSON=%5B%5D&textReferences=false
:style: height: 400px; width: 100%;
```

### Quel est le type?

```{iframe} https://pythontutor.com/iframe-embed.html#code=print%28type%2817%29%29%0Aprint%28type%28%2217%22%29%29%20%20%20%20%23%20entre%20guillemets%3A%20toujours%20un%20texte%0Aprint%28type%285.0%29%29%0Aprint%28type%289%20%2F%2F%202%29%29%0Aprint%28type%288%20%2F%204%29%29%20%20%20%23%20la%20division%20donne%20toujours%20un%20float%0Aprint%28type%285%20%3E%207%29%29%20%20%20%23%20une%20comparaison%20donne%20un%20bool&codeDivHeight=400&codeDivWidth=350&cumulative=false&curInstr=0&heapPrimitives=nevernest&origin=opt-frontend.js&py=3&rawInputLstJSON=%5B%5D&textReferences=false
:style: height: 400px; width: 100%;
```

### Une variable stocke un résultat, pas un calcul

```{iframe} https://pythontutor.com/iframe-embed.html#code=a%20%3D%204%0Ab%20%3D%205%0Ac%20%3D%20a%20%2A%20b%0Aa%20%3D%203%0Aprint%28c%29&codeDivHeight=400&codeDivWidth=350&cumulative=false&curInstr=0&heapPrimitives=nevernest&origin=opt-frontend.js&py=3&rawInputLstJSON=%5B%5D&textReferences=false
:style: height: 400px; width: 100%;
```

## Opérateurs

| Mathématiques         | Comparaison (→ `bool`) | Logiques                | Affectation combinée   |
| :-------------------- | :--------------------- | :---------------------- | :--------------------- |
| `+` `-` `*` `/`       | `==` égal              | `and` les deux vraies   | `x += 2` → `x = x + 2` |
| `**` puissance        | `!=` différent         | `or` au moins une vraie | `x -= 2` → `x = x - 2` |
| `//` division entière | `<` `<=`               | `not` inverse           | `x *= 2` → `x = x * 2` |
| `%` reste (modulo)    | `>` `>=`               |                         | `x /= 2` → `x = x / 2` |

- Les priorités sont les mêmes qu'en maths.
- `/` donne toujours un `float`.
- Les nombres à virgule s'écrivent avec un **point**: `4.5`.
- `n % 2 == 0` teste si `n` est pair.
- `=` **affecte** une valeur, `==` **compare** deux valeurs.

### Opérateurs mathématiques

```{iframe} https://pythontutor.com/iframe-embed.html#code=print%283%20%2B%204%29%0Aprint%289%20-%2012%29%0Aprint%285%20%2A%206%29%0Aprint%2811%20%2F%202%29%0Aprint%282%20%2A%2A%203%29%0Aprint%2826%20%2F%2F%206%29%0Aprint%2826%20%25%206%29%0Aprint%2810%20-%202%20%2A%205%29%20%20%20%23%20priorit%C3%A9s%20comme%20en%20maths%0Aprint%288%20%2F%204%29%20%20%20%20%20%20%20%20%23%20la%20division%20donne%20toujours%20un%20float%0An%20%3D%207%0Aprint%28n%20%25%202%20%3D%3D%200%29%20%20%20%23%20n%20est-il%20pair%3F&codeDivHeight=400&codeDivWidth=350&cumulative=false&curInstr=0&heapPrimitives=nevernest&origin=opt-frontend.js&py=3&rawInputLstJSON=%5B%5D&textReferences=false
:style: height: 502px; width: 100%;
```

### Comparaison et affectation combinée

```{iframe} https://pythontutor.com/iframe-embed.html#code=x%20%3D%206%0Aprint%28x%20%3D%3D%206%2C%20x%20%21%3D%206%2C%20x%20%3E%202%2C%20x%20%3C%3D%205%29%0Ax%20%2B%3D%206%0Aprint%28x%29%0Ax%20%2A%3D%202%0Aprint%28x%29&codeDivHeight=400&codeDivWidth=350&cumulative=false&curInstr=0&heapPrimitives=nevernest&origin=opt-frontend.js&py=3&rawInputLstJSON=%5B%5D&textReferences=false
:style: height: 400px; width: 100%;
```

## Entrée et sortie

```{code-block} python
print(element1, element2, ...)               # afficher
variable = input("Question? ")               # str
variable = int(input("Question? "))          # converti en int
variable = float(input("Question? "))        # converti en float
```

- `print` sépare les éléments par des **virgules** et ajoute un espace entre eux.
- `print("age")` affiche le texte `age`, `print(age)` affiche la **valeur** de
  la variable `age`.
- La réponse d'`input` doit être **stockée dans une variable**.
- `input` renvoie toujours un `str`: il faut le convertir avec `int()` ou
  `float()` pour calculer.

### Sortie: print()

```{iframe} https://pythontutor.com/iframe-embed.html#code=prenom%20%3D%20%22Bob%22%0Aage%20%3D%2017%0Aprint%28%22Salut%22%2C%20prenom%2C%20%22%21%22%29%0Aprint%28%22age%22%29%0Aprint%28age%29&codeDivHeight=400&codeDivWidth=350&cumulative=false&curInstr=0&heapPrimitives=nevernest&origin=opt-frontend.js&py=3&rawInputLstJSON=%5B%5D&textReferences=false
:style: height: 400px; width: 100%;
```

### Entrée: input()

Réponses utilisées pour `input()`: `17`, `3.4`, `6.1`

```{iframe} https://pythontutor.com/iframe-embed.html#code=age%20%3D%20int%28input%28%22Quel%20%C3%A2ge%20as-tu%3F%20%22%29%29%0Aprint%28%22Dans%2010%20ans%2C%20tu%20auras%22%2C%20age%20%2B%2010%2C%20%22ans.%22%29%0A%0Alargeur%20%3D%20float%28input%28%22Largeur%3F%20%22%29%29%0Alongueur%20%3D%20float%28input%28%22Longueur%3F%20%22%29%29%0Aprint%28%22L%27aire%20vaut%22%2C%20largeur%20%2A%20longueur%2C%20%22cm%5E2%22%29&codeDivHeight=400&codeDivWidth=350&cumulative=false&curInstr=0&heapPrimitives=nevernest&origin=opt-frontend.js&py=3&rawInputLstJSON=%5B%2217%22%2C%20%223.4%22%2C%20%226.1%22%5D&textReferences=false
:style: height: 400px; width: 100%;
```

### Oubli de conversion

Ce programme produit une erreur.

Réponses utilisées pour `input()`: `17`

```{iframe} https://pythontutor.com/iframe-embed.html#code=age%20%3D%20input%28%22Quel%20%C3%A2ge%20as-tu%3F%20%22%29%0Aprint%28%22Dans%2010%20ans%2C%20tu%20auras%22%2C%20age%20%2B%2010%29&codeDivHeight=400&codeDivWidth=350&cumulative=false&curInstr=0&heapPrimitives=nevernest&origin=opt-frontend.js&py=3&rawInputLstJSON=%5B%2217%22%5D&textReferences=false
:style: height: 400px; width: 100%;
```

## Instructions conditionnelles

```{code-block} python
if condition1:
  instructions      # si condition1 est vraie
elif condition2:
  instructions      # sinon, si condition2 est vraie
else:
  instructions      # dans tous les autres cas
```

- **Deux-points** à la fin de la ligne, puis bloc **indenté**.
- `elif` et `else` sont facultatifs; `else` n'a jamais de condition.
- Seul le bloc de la **première** condition vraie est exécuté: l'ordre des
  conditions compte.
- Plusieurs `if` à la suite sont **tous** testés, contrairement à `elif`.
- Les conditions peuvent être combinées avec `and`, `or` et `not`.

### Opérateurs logiques

```{iframe} https://pythontutor.com/iframe-embed.html#code=a%20%3D%2022%0Ab%20%3D%205%0Ac%20%3D%201%0Aprint%28a%20%3E%20b%20and%20b%20%3C%3D%20c%29%0Aprint%28a%20%3C%20b%20or%20c%20%3D%3D%201%29%0Aprint%28not%28a%20%3E%20b%29%29&codeDivHeight=400&codeDivWidth=350&cumulative=false&curInstr=0&heapPrimitives=nevernest&origin=opt-frontend.js&py=3&rawInputLstJSON=%5B%5D&textReferences=false
:style: height: 400px; width: 100%;
```

### if

```{iframe} https://pythontutor.com/iframe-embed.html#code=meteo%20%3D%20%22pluie%22%0Aif%20meteo%20%3D%3D%20%22pluie%22%3A%0A%20%20print%28%22Je%20prends%20un%20parapluie.%22%29%0Aprint%28%22Fin%22%29&codeDivHeight=400&codeDivWidth=350&cumulative=false&curInstr=0&heapPrimitives=nevernest&origin=opt-frontend.js&py=3&rawInputLstJSON=%5B%5D&textReferences=false
:style: height: 400px; width: 100%;
```

### if ... else

```{iframe} https://pythontutor.com/iframe-embed.html#code=moyenne%20%3D%205%0Aif%20moyenne%20%3E%3D%204%3A%0A%20%20print%28%22Moyenne%20suffisante%22%29%0Aelse%3A%0A%20%20print%28%22Moyenne%20insuffisante%22%29&codeDivHeight=400&codeDivWidth=350&cumulative=false&curInstr=0&heapPrimitives=nevernest&origin=opt-frontend.js&py=3&rawInputLstJSON=%5B%5D&textReferences=false
:style: height: 400px; width: 100%;
```

### if ... elif ... else

```{iframe} https://pythontutor.com/iframe-embed.html#code=type_film%20%3D%20%22com%C3%A9die%22%0A%0Aif%20type_film%20%3D%3D%20%22action%22%3A%0A%20%20print%28%22Explosions%20et%20cascades%21%22%29%0Aelif%20type_film%20%3D%3D%20%22com%C3%A9die%22%3A%0A%20%20print%28%22Mort%20de%20rire%21%22%29%0Aelif%20type_film%20%3D%3D%20%22horreur%22%3A%0A%20%20print%28%22Terrifiant%21%22%29%0Aelse%3A%0A%20%20print%28%22Je%20ne%20connais%20pas.%22%29&codeDivHeight=400&codeDivWidth=350&cumulative=false&curInstr=0&heapPrimitives=nevernest&origin=opt-frontend.js&py=3&rawInputLstJSON=%5B%5D&textReferences=false
:style: height: 480px; width: 100%;
```

### L'ordre des conditions compte

Le `elif` n'est jamais exécuté: si `age >= 65`, alors `age >= 18` est aussi
vrai. Corrigez le programme.

```{iframe} https://pythontutor.com/iframe-embed.html#code=age%20%3D%2070%0Aif%20age%20%3E%3D%2018%3A%0A%20%20print%28%22Prix%20adulte%22%29%0Aelif%20age%20%3E%3D%2065%3A%0A%20%20print%28%22Prix%20retrait%C3%A9%22%29%0Aelse%3A%0A%20%20print%28%22Prix%20enfant%22%29&codeDivHeight=400&codeDivWidth=350&cumulative=false&curInstr=0&heapPrimitives=nevernest&origin=opt-frontend.js&py=3&rawInputLstJSON=%5B%5D&textReferences=false
:style: height: 414px; width: 100%;
```

### Plusieurs if ou if ... elif?

Programme 1:

```{iframe} https://pythontutor.com/iframe-embed.html#code=x%20%3D%20-4%0Aif%20x%20%3C%200%3A%0A%20%20x%20%2B%3D%207%0Aif%20x%20%3C%205%3A%0A%20%20x%20%2A%3D%204%0Aif%20x%20%3C%2010%3A%0A%20%20x%20-%3D%206%0Aelse%3A%0A%20%20x%20%3D%201000%0Aprint%28x%29&codeDivHeight=400&codeDivWidth=350&cumulative=false&curInstr=0&heapPrimitives=nevernest&origin=opt-frontend.js&py=3&rawInputLstJSON=%5B%5D&textReferences=false
:style: height: 480px; width: 100%;
```

Programme 2:

```{iframe} https://pythontutor.com/iframe-embed.html#code=x%20%3D%20-4%0Aif%20x%20%3C%200%3A%0A%20%20x%20%2B%3D%207%0Aelif%20x%20%3C%205%3A%0A%20%20x%20%2A%3D%204%0Aelif%20x%20%3C%2010%3A%0A%20%20x%20-%3D%206%0Aelse%3A%0A%20%20x%20%3D%201000%0Aprint%28x%29&codeDivHeight=400&codeDivWidth=350&cumulative=false&curInstr=0&heapPrimitives=nevernest&origin=opt-frontend.js&py=3&rawInputLstJSON=%5B%5D&textReferences=false
:style: height: 480px; width: 100%;
```

## Boucle while

```{code-block} python
while condition:
  instructions      # répétées tant que la condition est vraie
instructions        # exécutées une seule fois, après la boucle
```

- La condition est testée **avant** chaque tour.
- Vérifier la **valeur de départ**, la **condition** (`<` ou `<=`) et le **pas**.
- La variable testée doit **changer dans la boucle**, sinon la boucle est infinie.
- Une instruction non indentée est en dehors de la boucle.
- `"*" * 5` répète un texte: `*****`.

### Boucle while

```{iframe} https://pythontutor.com/iframe-embed.html#code=nb_points%20%3D%200%0Amax%20%3D%2010%0Awhile%20nb_points%20%3C%20max%3A%0A%20%20print%28%22Points%3A%22%2C%20nb_points%29%0A%20%20nb_points%20%2B%3D%203%0Aprint%28%22Bravo%21%22%29&codeDivHeight=400&codeDivWidth=350&cumulative=false&curInstr=0&heapPrimitives=nevernest&origin=opt-frontend.js&py=3&rawInputLstJSON=%5B%5D&textReferences=false
:style: height: 400px; width: 100%;
```

### Compter avec while

Programme 1:

```{iframe} https://pythontutor.com/iframe-embed.html#code=x%20%3D%200%0Awhile%20x%20%3C%2010%3A%0A%20%20print%28x%29%0A%20%20x%20%2B%3D%201&codeDivHeight=400&codeDivWidth=350&cumulative=false&curInstr=0&heapPrimitives=nevernest&origin=opt-frontend.js&py=3&rawInputLstJSON=%5B%5D&textReferences=false
:style: height: 400px; width: 100%;
```

Programme 2:

```{iframe} https://pythontutor.com/iframe-embed.html#code=x%20%3D%201%0Awhile%20x%20%3C%3D%2010%3A%0A%20%20print%28x%29%0A%20%20x%20%2B%3D%201&codeDivHeight=400&codeDivWidth=350&cumulative=false&curInstr=0&heapPrimitives=nevernest&origin=opt-frontend.js&py=3&rawInputLstJSON=%5B%5D&textReferences=false
:style: height: 400px; width: 100%;
```

Programme 3:

```{iframe} https://pythontutor.com/iframe-embed.html#code=x%20%3D%205%0Awhile%20x%20%3E%200%3A%0A%20%20print%28x%29%0A%20%20x%20-%3D%201%0Aprint%28%22Bonne%20ann%C3%A9e%21%22%29&codeDivHeight=400&codeDivWidth=350&cumulative=false&curInstr=0&heapPrimitives=nevernest&origin=opt-frontend.js&py=3&rawInputLstJSON=%5B%5D&textReferences=false
:style: height: 400px; width: 100%;
```

### La position du print compte

Programme 1:

```{iframe} https://pythontutor.com/iframe-embed.html#code=x%20%3D%200%0Awhile%20x%20%3C%204%3A%0A%20%20print%28x%29%0A%20%20x%20%2B%3D%201&codeDivHeight=400&codeDivWidth=350&cumulative=false&curInstr=0&heapPrimitives=nevernest&origin=opt-frontend.js&py=3&rawInputLstJSON=%5B%5D&textReferences=false
:style: height: 400px; width: 100%;
```

Programme 2:

```{iframe} https://pythontutor.com/iframe-embed.html#code=x%20%3D%200%0Awhile%20x%20%3C%204%3A%0A%20%20x%20%2B%3D%201%0A%20%20print%28x%29&codeDivHeight=400&codeDivWidth=350&cumulative=false&curInstr=0&heapPrimitives=nevernest&origin=opt-frontend.js&py=3&rawInputLstJSON=%5B%5D&textReferences=false
:style: height: 400px; width: 100%;
```

### Redemander tant que la réponse n'est pas valide

On pose la question une première fois **avant** la boucle, puis on la repose
**dans** la boucle.

Réponses utilisées pour `input()`: `-2`, `0`, `5`

```{iframe} https://pythontutor.com/iframe-embed.html#code=n%20%3D%20int%28input%28%22Entrer%20un%20nombre%20strictement%20positif%3A%20%22%29%29%0Awhile%20n%20%3C%3D%200%3A%0A%20%20print%28%22Le%20nombre%20doit%20%C3%AAtre%20strictement%20positif%21%22%29%0A%20%20n%20%3D%20int%28input%28%22Entrer%20un%20nombre%20strictement%20positif%3A%20%22%29%29%0Aprint%28%22Merci%22%29&codeDivHeight=400&codeDivWidth=350&cumulative=false&curInstr=0&heapPrimitives=nevernest&origin=opt-frontend.js&py=3&rawInputLstJSON=%5B%22-2%22%2C%20%220%22%2C%20%225%22%5D&textReferences=false
:style: height: 400px; width: 100%;
```

Réponses utilisées pour `input()`: `16`, `27`, `26`

```{iframe} https://pythontutor.com/iframe-embed.html#code=nb_cantons%20%3D%20int%28input%28%22Combien%20de%20cantons%20en%20Suisse%3F%20%22%29%29%0Awhile%20nb_cantons%20%21%3D%2026%3A%0A%20%20if%20nb_cantons%20%3C%2026%3A%0A%20%20%20%20nb_cantons%20%3D%20int%28input%28%22Faux%2C%20il%20y%20en%20a%20plus%21%20%22%29%29%0A%20%20else%3A%0A%20%20%20%20nb_cantons%20%3D%20int%28input%28%22Faux%2C%20il%20y%20en%20a%20moins%21%20%22%29%29%0Aprint%28%22Bravo%21%22%29&codeDivHeight=400&codeDivWidth=350&cumulative=false&curInstr=0&heapPrimitives=nevernest&origin=opt-frontend.js&py=3&rawInputLstJSON=%5B%2216%22%2C%20%2227%22%2C%20%2226%22%5D&textReferences=false
:style: height: 414px; width: 100%;
```

### Répéter des caractères

```{iframe} https://pythontutor.com/iframe-embed.html#code=print%28%22%40%22%20%2A%206%29%0Ax%20%3D%201%0Awhile%20x%20%3C%3D%204%3A%0A%20%20print%28%22%20%22%20%2A%20%284%20-%20x%29%20%2B%20%22%5E%22%20%2A%20x%29%0A%20%20x%20%2B%3D%201&codeDivHeight=400&codeDivWidth=350&cumulative=false&curInstr=0&heapPrimitives=nevernest&origin=opt-frontend.js&py=3&rawInputLstJSON=%5B%5D&textReferences=false
:style: height: 400px; width: 100%;
```

## Erreurs

| Type      | Quand?              | Exemples |
| :-------- | :------------------ | :------- |
| Syntaxe   | avant l'exécution   | `:` manquants, guillemet ou parenthèse non fermé → `SyntaxError`; mauvaise indentation → `IndentationError` |
| Exécution | pendant l'exécution | division par 0 → `ZeroDivisionError`; variable inconnue → `NameError`; `"17" + 10` → `TypeError` |
| Logique   | jamais signalée     | le programme tourne, mais le résultat est faux |

- Le message d'erreur indique le **type** d'erreur et le **numéro de ligne**.
- Avec une erreur de syntaxe, le programme ne démarre pas du tout.
- Pour trouver une erreur de logique, il faut tester le programme avec
  plusieurs valeurs.

### Erreurs de syntaxe

```{iframe} https://pythontutor.com/iframe-embed.html#code=n%20%3D%207%0Aif%20n%20%3C%2010%0A%20%20print%28%22n%20est%20plus%20petit%20que%2010.%29%0Aelse%3A%0A%20%20print%28%22n%20est%20plus%20grand.%22&codeDivHeight=400&codeDivWidth=350&cumulative=false&curInstr=0&heapPrimitives=nevernest&origin=opt-frontend.js&py=3&rawInputLstJSON=%5B%5D&textReferences=false
:style: height: 400px; width: 100%;
```

### Erreurs d'exécution

```{iframe} https://pythontutor.com/iframe-embed.html#code=a%20%3D%207%0Ab%20%3D%200%0Aprint%28a%20%2F%20b%29%0Aprint%28c%29&codeDivHeight=400&codeDivWidth=350&cumulative=false&curInstr=0&heapPrimitives=nevernest&origin=opt-frontend.js&py=3&rawInputLstJSON=%5B%5D&textReferences=false
:style: height: 400px; width: 100%;
```

### Erreur de logique

Réponses utilisées pour `input()`: `7`, `3`

```{iframe} https://pythontutor.com/iframe-embed.html#code=a%20%3D%20int%28input%28%22Nombre%3A%20%22%29%29%0Ab%20%3D%20int%28input%28%22Nombre%3A%20%22%29%29%0Asomme%20%3D%20a%20-%20b%0Aprint%28%22La%20somme%20est%22%2C%20somme%29&codeDivHeight=400&codeDivWidth=350&cumulative=false&curInstr=0&heapPrimitives=nevernest&origin=opt-frontend.js&py=3&rawInputLstJSON=%5B%227%22%2C%20%223%22%5D&textReferences=false
:style: height: 400px; width: 100%;
```

## Fonctions

```{code-block} python
def nom_de_la_fonction(parametre1, parametre2):   # définition
  instructions

nom_de_la_fonction(valeur1, valeur2)              # appel
```

- `def`, le nom, les parenthèses et les **deux-points**, puis le corps
  **indenté**.
- Une fonction ne fait **rien tant qu'elle n'est pas appelée**.
- Il faut autant de valeurs à l'appel que de paramètres, sinon `TypeError`.
- Une fonction évite de répéter du code et rend le programme plus lisible.
- Fonctions intégrées déjà connues: `print()`, `input()`, `int()`, `float()`,
  `type()`.

### Définir et appeler une fonction

```{iframe} https://pythontutor.com/iframe-embed.html#code=%23%20D%C3%A9finition%0Adef%20salutations%28%29%3A%0A%20%20print%28%22Bonjour%2C%20comment%20vas-tu%3F%22%29%0A%0A%23%20Appel%0Asalutations%28%29%0Asalutations%28%29&codeDivHeight=400&codeDivWidth=350&cumulative=false&curInstr=0&heapPrimitives=nevernest&origin=opt-frontend.js&py=3&rawInputLstJSON=%5B%5D&textReferences=false
:style: height: 414px; width: 100%;
```

### Paramètres

```{iframe} https://pythontutor.com/iframe-embed.html#code=def%20affiche_somme%28a%2C%20b%29%3A%0A%20%20print%28a%20%2B%20b%29%0A%0Aaffiche_somme%284%2C%209%29%0Aaffiche_somme%283%2C%207%29&codeDivHeight=400&codeDivWidth=350&cumulative=false&curInstr=0&heapPrimitives=nevernest&origin=opt-frontend.js&py=3&rawInputLstJSON=%5B%5D&textReferences=false
:style: height: 400px; width: 100%;
```

### Ordre d'exécution

Python lit les définitions (lignes 1 et 4) sans exécuter leur corps. Ordre
d'exécution: 7 - 2 - 8 - 2 - 9 - 5 - 10.

```{iframe} https://pythontutor.com/iframe-embed.html#code=def%20salutations%28prenom%29%3A%0A%20%20print%28%22Bonjour%22%2C%20prenom%29%0A%0Adef%20au_revoir%28%29%3A%0A%20%20print%28%22Au%20revoir%20%C3%A0%20tous%21%22%29%0A%0Asalutations%28%22Bob%22%29%0Asalutations%28%22Alice%22%29%0Aau_revoir%28%29%0Aprint%28%22Fin%20du%20programme%22%29&codeDivHeight=400&codeDivWidth=350&cumulative=false&curInstr=0&heapPrimitives=nevernest&origin=opt-frontend.js&py=3&rawInputLstJSON=%5B%5D&textReferences=false
:style: height: 480px; width: 100%;
```

## Synthèse

Ce programme utilise toutes les notions: fonctions, entrée stockée dans une
variable, `while` pour valider la réponse, `and` pour combiner deux conditions,
`if ... else` pour choisir le dessin.

Réponses utilisées pour `input()`: `cheval`, `chat`

```{iframe} https://pythontutor.com/iframe-embed.html#code=def%20dessine_chat%28%29%3A%0A%20%20print%28%22%20%2F%5C%5C_%2F%5C%5C%22%29%0A%20%20print%28%22%28%3D%5E.%5E%3D%29%22%29%0A%0Adef%20dessine_cochon%28%29%3A%0A%20%20print%28%22%20%5E---%5E%22%29%0A%20%20print%28%22%28%20%27o%27%20%29%22%29%0A%0Achoix%20%3D%20input%28%22chat%20ou%20cochon%3F%20%22%29%0Awhile%20choix%20%21%3D%20%22chat%22%20and%20choix%20%21%3D%20%22cochon%22%3A%0A%20%20choix%20%3D%20input%28%22chat%20ou%20cochon%3F%20%22%29%0A%0Aif%20choix%20%3D%3D%20%22chat%22%3A%0A%20%20dessine_chat%28%29%0Aelse%3A%0A%20%20dessine_cochon%28%29&codeDivHeight=400&codeDivWidth=350&cumulative=false&curInstr=0&heapPrimitives=nevernest&origin=opt-frontend.js&py=3&rawInputLstJSON=%5B%22cheval%22%2C%20%22chat%22%5D&textReferences=false
:style: height: 612px; width: 100%;
```

## Points importants

```{important}
- `=` affecte une valeur, `==` compare deux valeurs.
- `"age"` est un texte, `age` est une variable.
- `input()` renvoie un `str`: convertir avec `int()` ou `float()`.
- `if`, `elif`, `else`, `while`, `def`: **deux-points** à la fin de la ligne,
  puis bloc **indenté**.
- Une instruction non indentée est en dehors du bloc.
- Nombres à virgule avec un **point**: `4.5`.
- `elif`: seule la première condition vraie compte.
- `while`: la variable testée doit changer dans la boucle.
- Une fonction ne fait rien tant qu'on ne l'appelle pas.
- Lire le message d'erreur: type et numéro de ligne.
- Tester son programme avec plusieurs valeurs pour trouver les erreurs de logique.
```
