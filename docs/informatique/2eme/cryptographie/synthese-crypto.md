% Copyright 2026 Brice Canvel <brccvl@proton.me>
% SPDX-License-Identifier: CC-BY-NC-SA-4.0

# Cryptographie : synthèse du cours

## 1. Cacher ou chiffrer ?

Pour protéger un message, il existe deux approches.

| | Stéganographie | Cryptographie |
|---|---|---|
| Principe | Cacher **l'existence** du message | Rendre le message **illisible** sans la clé |
| Faiblesse | Une fois le message trouvé, il est lisible | La sécurité dépend de la clé et de l'algorithme |
| Exemples | Tatouage sous les cheveux (Histiée, V<sup>e</sup> s. av. J.-C.) ; tablette de cire (Démarate) ; boule de cire avalée (Chine) ; œuf dur (Porta, XVI<sup>e</sup> s.) | Code de Marie Stuart (1586) ; chiffre Pig Pen |

## 2. Vocabulaire essentiel

| Terme | Définition |
|---|---|
| Texte clair | Information non protégée |
| Cryptogramme (texte chiffré) | Information rendue confidentielle |
| Clé | Secret utilisé pour chiffrer une information |
| Chiffrer | Transformer un texte clair en cryptogramme |
| **Déchiffrer** | Retrouver le texte clair **avec** la clé |
| **Décrypter** | Retrouver le texte clair **sans** la clé |
| Cryptographie | Techniques pour protéger l'information |
| Cryptanalyse | Mesurer ou casser la sécurité d'un procédé |
| Cryptologie | Cryptographie + cryptanalyse |

> **Piège classique** : déchiffrer, c'est le destinataire légitime (il a la
> clé). Décrypter, c'est l'attaquant (il n'a pas la clé). « Crypter » n'est pas
> le terme correct : on dit « chiffrer ».

## 3. Cryptographie symétrique

**Principe** : on utilise une **même clé secrète** pour chiffrer et pour
déchiffrer. Les participants doivent d'abord se l'échanger.

### 3.1 Transpositions : on mélange les lettres

Dans une transposition, les lettres ne changent pas, seule leur place change.
Le cryptogramme est donc une anagramme du texte clair.

| Procédé | Fonctionnement | Clé |
|---|---|---|
| Scytale (Sparte, Antiquité) | Bande enroulée autour d'un bâton ; on écrit le message le long du bâton | Diamètre du bâton |
| Rail Fence (guerre de Sécession) | On écrit en zig-zag sur plusieurs lignes, puis on lit ligne par ligne | Nombre de lignes |

Exemple de Rail Fence sur 2 lignes : `VIVELECOLLEGE…`

```text
v v l c l e e a n e r i
 i e e o l g s i t c o x
```

Le cryptogramme est la première ligne suivie de la seconde : `vvlcleeaneri` +
`ieeolgsitcox`.

Pour déchiffrer avec 2 lignes, on compte les lettres : la première ligne en
reçoit ⌈longueur / 2⌉.

### 3.2 Substitutions monoalphabétiques : chaque lettre est toujours remplacée par le même symbole

**Chiffre de César** : chaque lettre est décalée de 3 positions (A → d,
B → e, …, X → a).

- Il n'y a que **25 clés possibles** (décalages de 1 à 25). On peut donc
  toutes les essayer : c'est une attaque par force brute.
- Il suffit de connaître une seule lettre pour retrouver le décalage.

| Position | A | B | C | D | E | F | G | H | I | J | K | L | M |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
| **Position** | **N** | **O** | **P** | **Q** | **R** | **S** | **T** | **U** | **V** | **W** | **X** | **Y** | **Z** |
| | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 |

**Cas général** : la clé est un tableau qui associe à chaque lettre une lettre
tirée au hasard. Il y a environ 1,5 · 10<sup>25</sup> clés possibles, donc la
force brute est impossible.

**Attaque : l'analyse des fréquences.** Dans une substitution
monoalphabétique, une lettre est toujours remplacée par le même symbole. Les
fréquences des lettres sont donc conservées. On associe le symbole le plus
fréquent à **E** (≈ 17 % en français), puis on continue avec A, S, I, T, N, R…
et avec les digrammes (ES, EN, RE, LE…). Cette attaque fonctionne si le texte
est assez long.

**Repères historiques**

- **Première Guerre mondiale** : on chiffre encore à la main. Les codes doivent
  donc rester simples, et la cryptanalyse l'emporte : Thévenin en 1914, le
  télégramme Zimmermann en 1917, Painvin en 1918.
- **Seconde Guerre mondiale** : la machine **Enigma** fait un chiffrement
  symétrique électromécanique. Sa clé est la position des rotors et le
  câblage des fiches.

### 3.3 Substitutions polyalphabétiques : une même lettre peut donner des symboles différents

**Chiffre de Vigenère** (XVI<sup>e</sup> s.) : c'est un César dont le décalage
change à chaque lettre. **La clé est un mot.**

Méthode :

1. On répète la clé sous le texte clair.
2. Chaque lettre de la clé donne un décalage : A = 0, B = 1, …, Z = 25.
3. On décale chaque lettre du texte clair vers la droite pour chiffrer, vers la
   gauche pour déchiffrer.

| Texte clair | T | O | U | T | E | S | T | P | E | R | D | U |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clé | C | R | Y | P | T | O | C | R | Y | P | T | O |
| Décalage | 2 | 17 | 24 | 15 | 19 | 14 | 2 | 17 | 24 | 15 | 19 | 14 |
| Chiffré | v | f | s | i | x | g | v | g | c | g | w | i |

Le T devient tantôt v, tantôt i. L'analyse des fréquences simple ne fonctionne
donc plus.

### 3.4 Symétrique moderne (AES)

Le chiffrement se fait **par blocs** :

1. On convertit le texte en binaire (par exemple en ASCII).
2. On le découpe en blocs, par exemple de 128 bits.
3. Pour chaque bloc, on répète plusieurs fois deux opérations : une permutation
   de bits, puis une combinaison avec la clé (par exemple une addition bit à
   bit).

### 3.5 Limites du symétrique

- **Échange de clé** : comment transmettre la clé par un canal sûr ?
- **Authentification** : rien ne prouve qui est l'expéditeur. Quelqu'un qui
  intercepte la clé peut fabriquer de faux messages.

## 4. Cryptographie asymétrique (à clé publique)

### 4.1 Principe

Chaque personne possède **deux clés** liées mathématiquement :

- une **clé publique**, diffusée à tous ;
- une **clé privée**, gardée secrète.

On ne peut pas déduire la clé privée de la clé publique. Ce qui est chiffré
avec l'une de ces clés ne se déchiffre qu'avec l'autre.

| Usage | L'expéditeur utilise… | Le destinataire utilise… | Ce que cela garantit |
|---|---|---|---|
| **Chiffrement** (Alice → Bob) | la clé **publique de Bob** | sa clé **privée** | Confidentialité : seul Bob peut lire |
| **Signature** (Alice → Bob) | sa clé **privée** (elle signe l'empreinte (hash) du message) | la clé **publique d'Alice** | Authenticité : seule Alice a pu signer, et tout le monde peut vérifier |

### 4.2 RSA (Rivest, Shamir, Adleman)

**RSA** est un algorithme de **cryptographie asymétrique**, publié en 1977 par
Ronald **R**ivest, Adi **S**hamir et Leonard **A**dleman. C'est le premier et le
plus célèbre système à clé publique. Chaque personne y possède une clé publique
(*n*, *e*) et une clé privée (*n*, *d*). Il permet à la fois de chiffrer et de
signer des messages (voir 4.1).

#### 4.2.1 Notions mathématiques

- **Nombre premier** : entier naturel divisible uniquement par 1 et par
  lui-même. 1 n'est pas premier.
- **Reste de la division entière** (modulo) : on écrit *a* = *q* · *b* + *r*,
  avec 0 ≤ *r* < *b*, et on note *a* mod *b* = *r*. Exemples : 34 mod 10 = 4,
  26 mod 5 = 1, 12 mod 4 = 0.
- **Opérations à sens unique**, qui sont la base de la sécurité :
  - calculer *a* mod *b* est facile, mais connaissant seulement *b* et le reste,
    on ne peut pas retrouver *a*. Par exemple, si *a* mod 5 = 3, alors *a* peut
    valoir 3, 8, 68, 103… ;
  - multiplier deux nombres premiers est facile : 17 · 241 = 4097, mais
    **factoriser** est difficile : retrouver 4097 = 17 · 241.

#### 4.2.2 Création des clés

1. Choisir deux nombres premiers *p* et *q*. Dans la réalité, ils ont plus de
   100 chiffres.
2. Calculer *n* = *p* · *q*.
3. Calculer φ = (*p* − 1) · (*q* − 1).
4. Choisir un nombre premier *e* tel que φ mod *e* ≠ 0.
5. Trouver *d* ≠ *e* tel que (*e* · *d*) mod φ = 1.

On obtient :

- la **clé publique** (*n*, *e*) ;
- la **clé privée** (*p*, *q*, *d*), ou simplement (*n*, *d*), car seuls
  *n* et *d* servent au déchiffrement.

#### 4.2.3 Chiffrer et déchiffrer

| | Formule | Clé utilisée |
|---|---|---|
| Chiffrement | *c* = *m*<sup>*e*</sup> mod *n* | publique (*n*, *e*) du destinataire |
| Déchiffrement | *m* = *c*<sup>*d*</sup> mod *n* | privée (*n*, *d*) |

Le message est d'abord converti en nombres, en ASCII ou par le rang des lettres
(A = 1, …, Z = 26). Si ce nombre dépasse *n*, on le découpe en blocs
inférieurs à *n*, qu'on chiffre séparément.

#### 4.2.4 Exemple complet (cours)

1. **Clés** : *p* = 5 et *q* = 11.
   - *n* = 55 et φ = 4 · 10 = 40.
   - *e* = 3, car 40 mod 3 = 1 ≠ 0.
   - *d* = 27, car 3 · 27 = 81 et 81 mod 40 = 1.
   - Clé publique (55, 3) ; clé privée (5, 11, 27), ou (55, 27).
2. **Chiffrement de « SALUT »** : on remplace les lettres par leur rang, ce qui
   donne 19 01 12 21 20. Chaque bloc est chiffré par *c* = *m*³ mod 55, ce qui
   donne **39 01 23 21 25**.
3. **Déchiffrement** : chaque bloc est déchiffré par *m* = *c*²⁷ mod 55, ce qui
   redonne 19 01 12 21 20, soit « SALUT ».

**Exercices du cours**

- Avec *p* = 13 et *q* = 11, on obtient *n* = 143 et φ = 120. On choisit
  *e* = 7, d'où *d* = 103.
- Le message *m* = 34 se chiffre en *c* = 34⁷ mod 143 = 122. Inversement,
  122¹⁰³ mod 143 = 34.

#### 4.2.5 Pourquoi c'est sûr

Pour calculer *d*, il faut connaître φ, donc *p* et *q*. Or, à partir de *n*
seul, retrouver *p* et *q* demande de **factoriser *n***, ce qui est
irréalisable en pratique quand les nombres sont très grands.

### 4.3 Autres algorithmes asymétriques

RSA n'est pas le seul algorithme asymétrique.

- **Diffie-Hellman** (1976) : c'est le premier procédé à clé publique. Il ne
  chiffre pas de messages : il permet à deux personnes de se mettre d'accord
  sur une clé secrète commune, même en communiquant sur un canal surveillé.
- **Cryptographie sur courbes elliptiques** (ECC : ECDH pour l'échange de clés,
  ECDSA et Ed25519 pour les signatures) : sa sécurité repose sur un autre
  problème difficile, le logarithme discret sur une courbe elliptique.
  - Elle offre la même sécurité que RSA avec des **clés beaucoup plus
    courtes** : environ 256 bits contre 3072 bits pour RSA.
  - Elle est donc plus rapide et adaptée aux téléphones et aux objets
    connectés.
  - C'est aujourd'hui la solution la plus utilisée : HTTPS, Signal, WhatsApp,
    cryptomonnaies…

### 4.4 La menace des ordinateurs quantiques

Un ordinateur quantique suffisamment puissant pourrait exécuter
l'**algorithme de Shor** (1994). Cet algorithme factorise les grands nombres et
résout le logarithme discret rapidement. **RSA, Diffie-Hellman et les courbes
elliptiques seraient alors cassés.**

Un tel ordinateur n'existe pas encore. Le risque est pourtant déjà actuel :
« **récolter maintenant, déchiffrer plus tard** ». Un attaquant peut enregistrer
aujourd'hui des communications chiffrées pour les déchiffrer dans quelques
années.

- **Chiffrement symétrique** : il est peu touché. L'algorithme de Grover
  divise seulement « par deux » la longueur effective de la clé. Il suffit donc
  d'utiliser des clés plus longues, par exemple **AES-256**.
- **Cryptographie post-quantique** : ce sont de nouveaux algorithmes
  asymétriques. Ils reposent sur des problèmes mathématiques qu'on ne sait pas
  résoudre efficacement, même avec un ordinateur quantique, notamment des
  problèmes sur les réseaux euclidiens. Le NIST (l'organisme de normalisation
  américain) en a standardisé plusieurs en 2024 :
  - **ML-KEM** (ex-Kyber), pour l'échange de clés ;
  - **ML-DSA** (ex-Dilithium) et **SLH-DSA** (ex-SPHINCS+), pour les
    signatures.
- **Transition** : pendant la transition, on combine souvent un algorithme
  classique et un algorithme post-quantique (chiffrement **hybride**). C'est
  déjà le cas dans les navigateurs web récents et dans Signal.

## 5. Symétrique ou asymétrique ? Les deux !

| | Symétrique | Asymétrique |
|---|---|---|
| Clés | 1 clé secrète partagée | 1 paire publique/privée par personne |
| Vitesse | Rapide | Lente |
| Point faible | Distribution de la clé | Faut-il faire confiance à la clé publique ? |
| Authentification | Non | Oui (signature) |

**En pratique, les deux méthodes sont combinées.** C'est par exemple le cas
sur Internet et dans PGP :

1. on échange une clé symétrique grâce au chiffrement asymétrique ;
2. on chiffre ensuite les messages avec cette clé, au moyen d'un algorithme
   symétrique rapide.

**À qui appartient la clé publique ?** Pour s'en assurer, il y a deux moyens :

- échanger la clé en personne ;
- passer par une **autorité de certification**, par exemple DigiCert.

Pourquoi cette question est-elle importante ? Un attaquant pourrait publier sa
propre clé publique en prétendant être Bob. Alice chiffrerait alors ses
messages pour l'attaquant sans s'en rendre compte : c'est l'attaque de
**l'homme du milieu**.

Une **autorité de certification** (AC) est un organisme de confiance, par
exemple DigiCert ou Let's Encrypt, qui garantit le lien entre une clé publique
et son propriétaire (une personne ou un site web).

1. Le propriétaire envoie sa clé publique à l'AC.
2. L'AC vérifie son identité. Pour un site web, elle vérifie par exemple qu'il
   contrôle bien le nom de domaine.
3. L'AC délivre un **certificat** : un document qui contient le nom du
   propriétaire, sa clé publique et une date d'expiration. L'AC **signe** ce
   certificat avec **sa clé privée**.
4. Toute personne qui reçoit le certificat vérifie la signature avec la **clé
   publique de l'AC**. Si elle est valide, la clé publique appartient bien au
   propriétaire indiqué.

Les clés publiques des principales AC sont déjà installées dans les
navigateurs et les systèmes d'exploitation. C'est ce qui permet au navigateur
d'afficher le **cadenas** de HTTPS : le certificat du site a été signé par une
AC reconnue.

## 6. L'essentiel

1. La stéganographie cache le message ; la cryptographie le rend illisible.
2. On déchiffre avec la clé ; on décrypte sans la clé.
3. Le symétrique utilise une seule clé partagée pour chiffrer et déchiffrer.
4. Une transposition mélange les lettres (Scytale, Rail Fence). Une
   substitution les remplace (César, Vigenère).
5. César n'a que 25 clés. Une substitution monoalphabétique se casse par
   l'analyse des fréquences, en commençant par E.
6. Vigenère est polyalphabétique : la clé est un mot, et les fréquences sont
   masquées.
7. Le point faible du symétrique est l'échange de la clé, et il ne permet pas
   l'authentification.
8. L'asymétrique utilise une clé publique pour chiffrer *vers* quelqu'un, et sa
   propre clé privée pour signer.
9. Dans RSA, *n* = *pq*, φ = (*p* − 1)(*q* − 1) et *ed* mod φ = 1. On chiffre
   par *c* = *m*<sup>*e*</sup> mod *n* et on déchiffre par
   *m* = *c*<sup>*d*</sup> mod *n*.
10. La sécurité de RSA repose sur la difficulté de factoriser *n*. En pratique,
    l'asymétrique sert à échanger une clé symétrique.
11. Les courbes elliptiques offrent la même sécurité que RSA avec des clés plus
    courtes.
12. Un ordinateur quantique casserait RSA et les courbes elliptiques. Les
    algorithmes post-quantiques (ML-KEM, ML-DSA) prennent le relais, et AES-256
    reste sûr.
