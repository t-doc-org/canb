% Corrigés - Étude de signes dans des modèles réels
% Copyright 2026 Brice Canvel <brccvl@proton.me>
% SPDX-License-Identifier: CC-BY-NC-SA-4.0

# Corrigés — Étude de signes dans des modèles réels

```{metadata}
subject: "Mathématiques 2e année"
```

---

## Trajectoire d’une balle

On résout :

$12t - 4.9t^2 > 5$

$-4.9t^2 + 12t - 5 > 0$

Discriminant : $\Delta = 46$.

Racines :

$t_1 \approx 0.51,\qquad t_2 \approx 2.00$

### Tableau de signes

```{flex-table} function-table
|$t$|{.l .w}$-\infty$|$0.51$|{.w}|$2$|{.r .w}$+\infty$
|$t - 0.51$|$-$|{.g}$0$|$+$||$+$
|$t - 2$|$-$||$-$|{.g}$0$|$+$
|$-4.9$|$-$||$-$||$-$
|$\text{Produit}$|$-$|{.g}$0$|$+$|{.g}$0$|$-$
```

#### **Conclusion**

$[0.51 < t < 2.00]$

---

## Rentabilité d’un artisan

On résout :

$B(x)= -0.2x^2 + 14x - 100 > 0$

Discriminant : $\Delta = 2900$

Racines :

$x_1 \approx 9.13,\qquad x_2 \approx 54.87$

### Tableau de signes

```{flex-table} function-table
|$x$|{.l .w}$-\infty$|$9.13$|{.w}|$54.87$|{.r .w}$+\infty$
|$x-9.13$|$-$|{.g}$0$|$+$||$+$
|$x-54.87$|$-$||$-$|{.g}$0$|$+$
|$-0.2$|$-$||$-$||$-$
|$\text{Produit}$|$-$|{.g}$0$|$+$|{.g}$0$|$-$
```

#### **Conclusion**

$[9 \le x \le 55]$

---

## Débit d’un bassin pluvial

Numérateur nul : $h=20$

### Tableau de signes

```{flex-table} function-table
|$h$|{.l .w}$0$|$20$|{.r .w}$+\infty$
|$h-20$|$-$|{.g}$0$|$+$
|$h+5$|$+$|{.g}|$+$
|$\text{Quotient}$|$-$|{.g}$\texttt{X}$|$+$
```

#### **Conclusion**

$[0 \le h < 20]$
