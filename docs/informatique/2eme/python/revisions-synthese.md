% Copyright 2026 Brice Canvel <brccvl@proton.me>
% SPDX-License-Identifier: CC-BY-NC-SA-4.0

# Révisions - Synthèse

Résumé des notions de base en Python, avec les exemples de la présentation.
Chaque programme peut être modifié et exécuté.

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

```{exec} python
:editor:
age = 17
age = age + 10
print("Dans 10 ans, tu auras", age, "ans.")
```

### Types de variables

```{exec} python
:editor:
age = 17
taille = 1.75
prenom = "Bob"
majeur = age >= 18
print(type(age), type(taille))
print(type(prenom), type(majeur))
```

### Quel est le type?

```{exec} python
:editor:
print(type(17))
print(type("17"))    # entre guillemets: toujours un texte
print(type(5.0))
print(type(9 // 2))
print(type(8 / 4))   # la division donne toujours un float
print(type(5 > 7))   # une comparaison donne un bool
```

### Une variable stocke un résultat, pas un calcul

```{exec} python
:editor:
a = 4
b = 5
c = a * b
a = 3
print(c)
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

```{exec} python
:editor:
print(3 + 4)
print(9 - 12)
print(5 * 6)
print(11 / 2)
print(2 ** 3)
print(26 // 6)
print(26 % 6)
print(10 - 2 * 5)   # priorités comme en maths
print(8 / 4)        # la division donne toujours un float
n = 7
print(n % 2 == 0)   # n est-il pair?
```

### Comparaison et affectation combinée

```{exec} python
:editor:
x = 6
print(x == 6, x != 6, x > 2, x <= 5)
x += 6
print(x)
x *= 2
print(x)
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

```{exec} python
:editor:
prenom = "Bob"
age = 17
print("Salut", prenom, "!")
print("age")
print(age)
```

### Entrée: input()

```{exec} python
:editor:
age = int(input("Quel âge as-tu? "))
print("Dans 10 ans, tu auras", age + 10, "ans.")

largeur = float(input("Largeur? "))
longueur = float(input("Longueur? "))
print("L'aire vaut", largeur * longueur, "cm^2")
```

### Oubli de conversion

Ce programme produit une erreur. Corrigez-le.

```{exec} python
:editor:
age = input("Quel âge as-tu? ")
print("Dans 10 ans, tu auras", age + 10)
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

```{exec} python
:editor:
a = 22
b = 5
c = 1
print(a > b and b <= c)
print(a < b or c == 1)
print(not(a > b))
```

### if

```{exec} python
:editor:
meteo = "pluie"
if meteo == "pluie":
  print("Je prends un parapluie.")
print("Fin")
```

### if ... else

```{exec} python
:editor:
moyenne = 5
if moyenne >= 4:
  print("Moyenne suffisante")
else:
  print("Moyenne insuffisante")
```

### if ... elif ... else

```{exec} python
:editor:
type_film = "comédie"

if type_film == "action":
  print("Explosions et cascades!")
elif type_film == "comédie":
  print("Mort de rire!")
elif type_film == "horreur":
  print("Terrifiant!")
else:
  print("Je ne connais pas.")
```

### L'ordre des conditions compte

Le `elif` n'est jamais exécuté: si `age >= 65`, alors `age >= 18` est aussi
vrai. Corrigez le programme.

```{exec} python
:editor:
age = 70
if age >= 18:
  print("Prix adulte")
elif age >= 65:
  print("Prix retraité")
else:
  print("Prix enfant")
```

### Plusieurs if ou if ... elif?

````{list-grid} 1fr 1fr
- ```{exec} python
  :editor:
  x = -4
  if x < 0:
    x += 7
  if x < 5:
    x *= 4
  if x < 10:
    x -= 6
  else:
    x = 1000
  print(x)
  ```
- ```{exec} python
  :editor:
  x = -4
  if x < 0:
    x += 7
  elif x < 5:
    x *= 4
  elif x < 10:
    x -= 6
  else:
    x = 1000
  print(x)
  ```
````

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

```{exec} python
:editor:
nb_points = 0
max = 10
while nb_points < max:
  print("Points:", nb_points)
  nb_points += 3
print("Bravo!")
```

### Compter avec while

````{list-grid} 1fr 1fr 1fr
- ```{exec} python
  :editor:
  x = 0
  while x < 10:
    print(x)
    x += 1
  ```
- ```{exec} python
  :editor:
  x = 1
  while x <= 10:
    print(x)
    x += 1
  ```
- ```{exec} python
  :editor:
  x = 5
  while x > 0:
    print(x)
    x -= 1
  print("Bonne année!")
  ```
````

### La position du print compte

````{list-grid} 1fr 1fr
- ```{exec} python
  :editor:
  x = 0
  while x < 4:
    print(x)
    x += 1
  ```
- ```{exec} python
  :editor:
  x = 0
  while x < 4:
    x += 1
    print(x)
  ```
````

### Redemander tant que la réponse n'est pas valide

On pose la question une première fois **avant** la boucle, puis on la repose
**dans** la boucle.

```{exec} python
:editor:
n = int(input("Entrer un nombre strictement positif: "))
while n <= 0:
  print("Le nombre doit être strictement positif!")
  n = int(input("Entrer un nombre strictement positif: "))
print("Merci")
```

```{exec} python
:editor:
nb_cantons = int(input("Combien de cantons en Suisse? "))
while nb_cantons != 26:
  if nb_cantons < 26:
    nb_cantons = int(input("Faux, il y en a plus! "))
  else:
    nb_cantons = int(input("Faux, il y en a moins! "))
print("Bravo!")
```

### Répéter des caractères

```{exec} python
:editor:
print("@" * 6)
x = 1
while x <= 4:
  print(" " * (4 - x) + "^" * x)
  x += 1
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

```{exec} python
:editor:
n = 7
if n < 10
  print("n est plus petit que 10.)
else:
  print("n est plus grand."
```

### Erreurs d'exécution

```{exec} python
:editor:
a = 7
b = 0
print(a / b)
print(c)
```

### Erreur de logique

```{exec} python
:editor:
a = int(input("Nombre: "))
b = int(input("Nombre: "))
somme = a - b
print("La somme est", somme)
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

```{exec} python
:editor:
# Définition
def salutations():
  print("Bonjour, comment vas-tu?")

# Appel
salutations()
salutations()
```

### Paramètres

```{exec} python
:editor:
def affiche_somme(a, b):
  print(a + b)

affiche_somme(4, 9)
affiche_somme(3, 7)
```

### Ordre d'exécution

Python lit les définitions (lignes 1 et 4) sans exécuter leur corps. Ordre
d'exécution: 7 - 2 - 8 - 2 - 9 - 5 - 10.

```{exec} python
:editor:
def salutations(prenom):
  print("Bonjour", prenom)

def au_revoir():
  print("Au revoir à tous!")

salutations("Bob")
salutations("Alice")
au_revoir()
print("Fin du programme")
```

## Synthèse

Ce programme utilise toutes les notions: fonctions, entrée stockée dans une
variable, `while` pour valider la réponse, `and` pour combiner deux conditions,
`if ... else` pour choisir le dessin.

```{exec} python
:editor:
def dessine_chat():
  print(" /\\_/\\")
  print("(=^.^=)")

def dessine_cochon():
  print(" ^---^")
  print("( 'o' )")

choix = input("chat ou cochon? ")
while choix != "chat" and choix != "cochon":
  choix = input("chat ou cochon? ")

if choix == "chat":
  dessine_chat()
else:
  dessine_cochon()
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
