# Gradient Descent & Stochastic Gradient Descent
### A guide from undergraduate to PhD level

---

## Table of Contents

1. [The Optimization Problem](#1-the-optimization-problem)
2. [Undergraduate Level: Gradient Descent Basics](#2-undergraduate-level-gradient-descent-basics)
3. [Undergraduate/Early Graduate: Convexity and Convergence Intuition](#3-undergraduategraduate-convexity-and-convergence-intuition)
4. [Master's Level: Convergence Rate Analysis](#4-masters-level-convergence-rate-analysis)
5. [Master's Level: Stochastic Gradient Descent](#5-masters-level-stochastic-gradient-descent)
6. [Practical Variants: Momentum, Adaptive Methods](#6-practical-variants-momentum-adaptive-methods)
7. [PhD Level: Rigorous Convergence Theory](#7-phd-level-rigorous-convergence-theory)
8. [PhD Level: Variance Reduction Methods](#8-phd-level-variance-reduction-methods)
9. [PhD Level: Non-Convex Optimization & Neural Networks](#9-phd-level-non-convex-optimization--neural-networks)
10. [PhD Level: SGD as Stochastic Differential Equations](#10-phd-level-sgd-as-stochastic-differential-equations)
11. [PhD Level: Generalization and Implicit Regularization](#11-phd-level-generalization-and-implicit-regularization)
12. [Open Research Directions](#12-open-research-directions)
13. [Summary Table](#13-summary-table)

---

## 1. The Optimization Problem

Nearly all of machine learning reduces to solving:

```
minimize   f(w)     over   w ∈ R^d
```

where `w` is a parameter vector (weights of a model) and `f` is a **loss function** — a scalar measuring how badly the model performs.

In supervised learning with a dataset of `n` examples, `f` is usually an **average (empirical risk)**:

```
f(w) = (1/n) * Σᵢ fᵢ(w)
```

where `fᵢ(w)` is the loss on the i-th training example (e.g., squared error, cross-entropy). This *finite-sum structure* is the whole reason SGD exists: computing `f(w)` or its gradient exactly requires touching every one of the `n` terms, which becomes expensive or impossible when `n` is in the millions/billions.

---

## 2. Undergraduate Level: Gradient Descent Basics

### 2.1 The gradient

For a differentiable function `f: R^d → R`, the **gradient** `∇f(w)` is the vector of partial derivatives:

```
∇f(w) = [ ∂f/∂w₁, ∂f/∂w₂, ..., ∂f/∂w_d ]ᵀ
```

**Key fact:** `∇f(w)` points in the direction of *steepest ascent* of `f` at `w`. So `-∇f(w)` points in the direction of steepest *descent* — the direction that decreases `f` fastest, locally.

### 2.2 The update rule

Gradient descent (GD) starts from an initial guess `w₀` and repeatedly moves a small step opposite the gradient:

```
w_{t+1} = w_t - η * ∇f(w_t)
```

- `η` (eta) is the **learning rate** (step size), a small positive scalar.
- `t` indexes the iteration.

This is repeated until some stopping criterion is met (gradient norm small, loss plateaus, fixed number of iterations, etc.).

### 2.3 Why this works: a first-order Taylor argument

Near `w_t`, we can approximate:

```
f(w_t - η∇f(w_t)) ≈ f(w_t) - η‖∇f(w_t)‖²  + O(η²)
```

Since `‖∇f(w_t)‖² ≥ 0`, taking a small enough step in the `-∇f(w_t)` direction is *guaranteed to decrease* `f`, to first order — unless `∇f(w_t) = 0`, i.e., we're already at a stationary point.

### 2.4 A worked example

Let `f(w) = w²` (1-D, convex, minimum at `w = 0`).

- `∇f(w) = 2w`
- Update: `w_{t+1} = w_t - η·2w_t = (1 - 2η) w_t`

So `w_t = (1 - 2η)^t w_0`. This converges to 0 **iff** `|1 - 2η| < 1`, i.e., `0 < η < 1`. This tiny example already reveals a central theme: **the learning rate must be matched to the curvature of f**, or the algorithm diverges or oscillates.

### 2.5 Choosing the learning rate (intuition)

- Too small `η`: convergence is correct but painfully slow.
- Too large `η`: the algorithm overshoots, oscillates, or diverges.
- Just right: fast, stable convergence.

This qualitative picture is made precise in Section 4 using the notion of **smoothness**.

---

## 3. Undergraduate/Graduate: Convexity and Convergence Intuition

### 3.1 Convex functions

`f` is **convex** if for all `w, v` and `λ ∈ [0,1]`:

```
f(λw + (1-λ)v) ≤ λf(w) + (1-λ)f(v)
```

Geometrically: the line segment between any two points on the graph lies above the graph. Convexity matters because:

- Any **local** minimum of a convex function is a **global** minimum.
- Gradient descent on convex functions has clean, provable convergence guarantees (no risk of getting permanently stuck in a bad local minimum).

A simple first-order characterization (if `f` is differentiable):

```
f(v) ≥ f(w) + ∇f(w)ᵀ(v - w)     for all w, v
```

i.e., the tangent plane at any point lies below the whole function (a global underestimate).

### 3.2 Stationary points vs. minima

A point `w*` with `∇f(w*) = 0` is called **stationary**. For convex `f`, every stationary point is a global minimizer. For non-convex `f` (like deep neural network losses), stationary points can be local minima, local maxima, or **saddle points** — this distinction becomes crucial at the PhD level (Section 9).

### 3.3 Why gradient descent "flows downhill"

Think of `f(w)` as the height of a landscape. Gradient descent is a discretized version of **gradient flow**, the continuous-time ODE:

```
dw/dt = -∇f(w(t))
```

This ODE always decreases `f` monotonically: `d/dt f(w(t)) = ∇f(w)ᵀ ẇ = -‖∇f(w)‖² ≤ 0`. Gradient descent is the Euler discretization of this ODE with step size `η`. This connection becomes a serious analytical tool later (Section 10).

---

## 4. Master's Level: Convergence Rate Analysis

To go beyond "it works" to "it works this fast," we need two structural assumptions.

### 4.1 L-smoothness (Lipschitz gradient)

`f` is **L-smooth** if its gradient doesn't change too fast:

```
‖∇f(w) - ∇f(v)‖ ≤ L‖w - v‖    for all w, v
```

This implies the **quadratic upper bound** (descent lemma):

```
f(v) ≤ f(w) + ∇f(w)ᵀ(v - w) + (L/2)‖v - w‖²
```

Plugging in the GD update `v = w - η∇f(w)`:

```
f(w_{t+1}) ≤ f(w_t) - η(1 - Lη/2)‖∇f(w_t)‖²
```

If `η ≤ 1/L`, the bracket is at least `1/2`, giving guaranteed descent:

```
f(w_{t+1}) ≤ f(w_t) - (η/2)‖∇f(w_t)‖²
```

**This is where "choose η ≤ 1/L" comes from** — it's not folklore, it's a direct consequence of smoothness.

### 4.2 Convergence rate for convex, L-smooth functions

Summing the descent inequality over `T` iterations with `η = 1/L` gives:

```
min_{t≤T} ‖∇f(w_t)‖² = O(1/T)
```

and for the function value gap:

```
f(w_T) - f(w*) = O(1/T)
```

This is called a **sublinear** or **O(1/T)** rate.

### 4.3 Strong convexity → linear (geometric) convergence

`f` is **μ-strongly convex** if:

```
f(v) ≥ f(w) + ∇f(w)ᵀ(v-w) + (μ/2)‖v-w‖²
```

(intuitively: `f` curves upward at least as fast as a quadratic bowl of curvature `μ`). Under both L-smoothness and μ-strong convexity, with `η = 1/L`:

```
f(w_T) - f(w*) ≤ (1 - μ/L)^T [f(w_0) - f(w*)]
```

This is **linear convergence** (error shrinks geometrically). The quantity `κ = L/μ` is the **condition number** — it governs how "elongated" the bowl-shaped loss landscape is, and dominates the convergence rate. Ill-conditioned problems (`κ ≫ 1`, e.g. long narrow valleys) converge slowly with vanilla GD — this motivates momentum and preconditioning (Section 6).

### 4.4 Summary of rates

| Assumption | Rate | Iterations to ε-accuracy |
|---|---|---|
| Convex, L-smooth | O(1/T) | O(1/ε) |
| μ-strongly convex, L-smooth | Linear, `(1-μ/L)^T` | O(κ log(1/ε)) |
| Non-convex, L-smooth | `min‖∇f‖² = O(1/T)` | O(1/ε²) to reach `‖∇f‖ ≤ ε` |

---

## 5. Master's Level: Stochastic Gradient Descent

### 5.1 Motivation

Recall `f(w) = (1/n) Σᵢ fᵢ(w)`. Computing `∇f(w) = (1/n) Σᵢ ∇fᵢ(w)` exactly requires a full pass over the data — a **full-batch gradient**. For `n` in the millions, this is expensive per step.

**Idea:** at each iteration, pick a random index (or mini-batch) `i_t` and use `∇fᵢₜ(w_t)` as a cheap, *unbiased* estimate of the true gradient:

```
w_{t+1} = w_t - η_t * ∇f_{i_t}(w_t)
```

### 5.2 Unbiasedness

If `i_t` is sampled uniformly at random from `{1,...,n}`:

```
E[∇f_{i_t}(w_t) | w_t] = (1/n) Σᵢ ∇fᵢ(w_t) = ∇f(w_t)
```

So on average, SGD moves in the right direction — but each individual step is noisy.

### 5.3 The fundamental tradeoff

- **Full-batch GD**: exact gradient, expensive per step (`O(n)` per iteration), typically needs few iterations.
- **SGD**: noisy gradient, cheap per step (`O(1)` per iteration — independent of `n`!), needs more iterations but each is far cheaper. In practice this is a massive net win.

The cost is that SGD does not converge to the exact minimizer with a *fixed* step size — it converges to a **noise ball** around the minimizer, whose radius depends on the gradient variance and `η`.

### 5.4 Convergence with decaying step sizes

Let `σ² = E‖∇fᵢ(w*) - ∇f(w*)‖²` denote the **gradient variance** at the optimum. For convex, L-smooth `f` with a decaying step size `η_t = η₀/t` (Robbins–Monro conditions, see Section 7.1):

```
E[f(w̄_T) - f(w*)] = O(1/√T)     (convex case)
E[f(w_T) - f(w*)] = O(1/T)       (strongly convex case, with η_t ∝ 1/t)
```

where `w̄_T` is often an *average* of iterates (Polyak–Ruppert averaging), which reduces variance and improves the constant in the bound.

Compare to full-batch GD's `O(1/T)` (convex) / linear (strongly convex) rate **in terms of iterations** — SGD needs more iterations to reach the same accuracy, but each iteration is `n` times cheaper, so in terms of **total gradient evaluations (compute)**, SGD usually wins dramatically for large `n`.

### 5.5 Mini-batch SGD

A middle ground: average the gradient over a mini-batch `B_t` of size `b`:

```
w_{t+1} = w_t - η_t * (1/b) Σ_{i∈B_t} ∇fᵢ(w_t)
```

This reduces gradient variance by a factor of `b` (for i.i.d. sampling with replacement: `Var = σ²/b`), at `b` times the per-step cost — enabling parallel hardware (GPU/TPU) to be used efficiently. Batch size becomes a tunable knob trading off gradient noise, hardware utilization, and (as PhD-level research shows) even generalization behavior (Section 11).

---

## 6. Practical Variants: Momentum, Adaptive Methods

### 6.1 Momentum (Polyak's Heavy Ball)

```
v_{t+1} = β v_t + ∇f(w_t)
w_{t+1} = w_t - η v_{t+1}
```

`v_t` accumulates an exponentially-weighted moving average of past gradients (typically `β ≈ 0.9`). Intuition: like a ball rolling downhill with inertia, it dampens oscillation across narrow valleys (high curvature directions) while accelerating along shallow, consistent directions — directly addressing the ill-conditioning problem from Section 4.3.

### 6.2 Nesterov Accelerated Gradient (NAG)

```
w̃_t = w_t + β(w_t - w_{t-1})       (lookahead)
w_{t+1} = w̃_t - η ∇f(w̃_t)
```

Evaluates the gradient at an extrapolated "lookahead" point. For convex, L-smooth `f`, NAG achieves the **optimal** first-order convergence rate `O(1/T²)`, improving on plain GD's `O(1/T)` — this optimality is a landmark result (Nesterov, 1983) and provably cannot be beaten by any method using only gradient information (matching lower bound, Nemirovski–Yudin).

### 6.3 Adaptive per-coordinate methods

**AdaGrad**: accumulates squared gradients per coordinate and scales the step inversely:

```
G_t = G_{t-1} + (∇f(w_t))²        (elementwise)
w_{t+1} = w_t - η * ∇f(w_t) / (√G_t + ε)
```

Good for sparse features (rare features get relatively larger updates) but `G_t` grows unboundedly, causing the effective step size to vanish over long training runs.

**RMSProp**: fixes this with an exponential moving average instead of a running sum:

```
G_t = γG_{t-1} + (1-γ)(∇f(w_t))²
```

**Adam** (Adaptive Moment Estimation): combines momentum (first moment) with RMSProp-style scaling (second moment), plus bias correction:

```
m_t = β₁ m_{t-1} + (1-β₁)∇f(w_t)
v_t = β₂ v_{t-1} + (1-β₂)(∇f(w_t))²
m̂_t = m_t / (1-β₁ᵗ),   v̂_t = v_t / (1-β₂ᵗ)
w_{t+1} = w_t - η m̂_t / (√v̂_t + ε)
```

Adam is the default optimizer for most deep learning today. **Caveat (PhD-relevant):** the original Adam convergence proof was shown to be flawed (Reddi, Kale & Kumar, 2018, "On the Convergence of Adam and Beyond"), and Adam can fail to converge even on simple convex problems; this led to fixes like **AMSGrad**.

---

## 7. PhD Level: Rigorous Convergence Theory

### 7.1 Stochastic approximation and Robbins–Monro

SGD is a special case of the **Robbins–Monro stochastic approximation** algorithm (1951), which predates machine learning as a field. Given noisy observations `g_t` of `∇f(w_t)` with `E[g_t | w_t] = ∇f(w_t)`, convergence (almost surely, to a stationary point) is guaranteed under the step-size conditions:

```
Σ η_t = ∞         (steps large enough to travel any distance)
Σ η_t² < ∞         (steps shrink fast enough for noise to vanish)
```

E.g., `η_t = c/t` satisfies both. This is the classical justification for decaying learning rate schedules, established decades before the deep learning era.

### 7.2 Bias–variance decomposition of the error

For strongly convex, smooth `f`, one can decompose the expected suboptimality into an **optimization (bias) term** that decays with `T`, and a **variance term** driven by gradient noise:

```
E‖w_T - w*‖² ≤ (bias term, decaying) + (η · σ²)/μ  (variance term, roughly constant for fixed η)
```

This formalizes the "noise ball" mentioned in 5.3: with constant `η`, SGD converges *in expectation* to a neighborhood of `w*` whose size is `O(ησ²)` — shrinking `η` shrinks the ball but slows the bias term's decay. This is the precise mathematical statement behind the classic **exploration/exploitation** tradeoff of learning rate schedules, and motivates learning rate *decay* or *warm restarts* in practice.

### 7.3 Tight lower bounds

Nemirovski–Yudin (1983) established **information-theoretic lower bounds** for first-order stochastic optimization: no algorithm using only unbiased stochastic gradients can beat `O(1/√T)` for general convex stochastic problems, or `O(1/T)` for strongly convex ones — meaning **vanilla SGD with averaging is rate-optimal** in these settings; you cannot asymptotically do better with cleverer algorithms (though constants can improve).

### 7.4 Polyak–Ruppert averaging and asymptotic normality

Averaging the SGD iterates, `w̄_T = (1/T)Σ_t w_t`, is not just a variance-reduction heuristic — the **Polyak–Ruppert theorem** shows that under mild conditions, with the right step size schedule, `√T(w̄_T - w*)` converges in distribution to a Gaussian with the *asymptotically optimal covariance* (matching the Cramér–Rao-type efficiency bound of the deterministic Newton method) — a striking result: simple averaged SGD is asymptotically as statistically efficient as a much more expensive second-order method.

---

## 8. PhD Level: Variance Reduction Methods

A major research thread (2013–present) asks: can we get SGD's cheap per-iteration cost *and* GD's fast linear convergence, for finite-sum problems? Answer: **yes**, via variance reduction.

### 8.1 SVRG (Stochastic Variance Reduced Gradient)

Periodically compute a full gradient `∇f(w̃)` at a "snapshot" point `w̃`, then use the corrected estimator:

```
g_t = ∇f_{i_t}(w_t) - ∇f_{i_t}(w̃) + ∇f(w̃)
```

This is still unbiased (`E[g_t] = ∇f(w_t)`), but its variance vanishes as `w_t, w̃ → w*`, unlike plain SGD's variance which stays bounded away from zero. Under strong convexity and smoothness, SVRG achieves **linear convergence with O(1) per-iteration cost** (amortized), something plain SGD provably cannot do with a constant step size.

### 8.2 SAGA and SAG

Maintain a table of the most recent gradient computed for *each* individual `fᵢ`, and update using the average of the table with a correction for the freshly computed term. Avoids the periodic full-gradient snapshots of SVRG at the cost of `O(nd)` memory to store per-example gradients (or gradient summaries).

### 8.3 Why this matters theoretically

These methods show that the `O(1/√T)` / `O(1/T)` SGD rates are not fundamental limits of *finite-sum* stochastic optimization — they're limits of the **general stochastic oracle model** where each `fᵢ` can only be queried once with fresh randomness. When the finite-sum structure is exploitable (same `fᵢ`'s revisited across epochs), better rates are achievable. This distinction between the "stochastic approximation" regime and the "finite-sum / empirical risk minimization" regime is a central theme of modern optimization theory.

---

## 9. PhD Level: Non-Convex Optimization & Neural Networks

Deep learning losses are highly non-convex, so the convex theory above is only a partial guide. Key ideas:

### 9.1 What convergence even means here

For non-convex `f`, we typically can't guarantee convergence to a global (or even local) minimum in general — instead the standard guarantee is convergence to an **ε-stationary point**: `E‖∇f(w_T)‖² ≤ ε`. SGD achieves this in `O(1/ε²)` stochastic gradient evaluations under smoothness and bounded variance — no convexity needed.

### 9.2 Saddle points dominate in high dimensions

A striking empirical/theoretical observation (Dauphin et al. 2014, and related random matrix theory results) is that in high-dimensional non-convex landscapes, **saddle points vastly outnumber local minima**, and most critical points encountered are saddles, not bad local minima. Near a saddle, the Hessian has both positive and negative eigenvalues.

- Plain gradient descent can get *stuck near saddle points* for a long time because the gradient shrinks to zero there too.
- **Stochastic noise helps escape saddles**: the injected randomness in SGD perturbs iterates off the stable manifold of a saddle, and results like Ge et al. (2015) and Jin et al. (2017) prove that (perturbed) SGD escapes strict saddle points and converges to a **second-order stationary point** (positive semi-definite Hessian) in polynomial time.

### 9.3 The loss landscape of overparameterized networks

For sufficiently overparameterized networks, a body of theory (e.g., under the **Polyak–Łojasiewicz (PL) condition**, or in the **Neural Tangent Kernel (NTK)** regime) shows that gradient descent/SGD can provably reach a **global** minimum of the *training* loss despite non-convexity, because the effective landscape near the (wide) initialization behaves like a convex problem in function space. This is an active and still-developing area connecting optimization theory to the empirical success of large models.

### 9.4 Edge of stability

Recent empirical/theoretical work (Cohen et al., 2021, "Gradient Descent on Neural Networks Typically Occurs at the Edge of Stability") shows that in practice, full-batch GD training of neural nets drives the sharpness (top Hessian eigenvalue) to hover right around `2/η` — i.e., right at the boundary where the classical descent-lemma analysis (Section 4.1) predicts instability — yet the loss still decreases, non-monotonically. This challenges the classical smoothness-based analysis and is an open area of study.

---

## 10. PhD Level: SGD as Stochastic Differential Equations

Extending the gradient-flow ODE view (Section 3.3) to the stochastic setting: for small, constant learning rate `η`, SGD's discrete-time trajectory can be approximated by a continuous-time **stochastic differential equation (SDE)**:

```
dw(t) = -∇f(w(t)) dt + √(η Σ(w(t))) dB(t)
```

where `Σ(w)` is the covariance of the per-example gradient noise and `B(t)` is Brownian motion. This framework (Mandt, Hoffman & Blei, 2017; Li, Tai & E, 2017) recasts SGD as **approximate Bayesian posterior sampling**: under certain assumptions, the stationary distribution of this SDE approximates a Gaussian centered at the minimizer with covariance proportional to `η`, connecting SGD to **Stochastic Gradient Langevin Dynamics (SGLD)** and Bayesian inference. This view explains empirically observed phenomena such as:

- Why the **ratio η/b** (learning rate to batch size) — not `η` alone — governs the effective "noise scale" and much of SGD's implicit behavior.
- Why larger batch sizes (less noise) tend to converge to sharper minima, and smaller batches to flatter ones (a proposed, though contested, mechanism for generalization differences — see Section 11).

---

## 11. PhD Level: Generalization and Implicit Regularization

A defining PhD-level question: **why does SGD find solutions that generalize well**, even though the optimization problem (fitting an overparameterized network) has vastly more parameters than data points, and could easily memorize/overfit?

- **Flat vs. sharp minima hypothesis**: SGD's inherent noise tends to bias the trajectory away from sharp minima (high-curvature basins) toward flatter minima, which correlate empirically with better generalization (Keskar et al., 2017; Hochreiter & Schmidhuber, 1997 for the original idea) — though this remains debated, since flatness is not reparameterization-invariant and its precise causal role in generalization is still contested (Dinh et al., 2017).
- **Implicit bias / implicit regularization**: even without any explicit regularizer, gradient descent on certain overparameterized models (e.g., linear models, matrix factorization, some non-linear networks) provably converges to a *specific* solution among many that fit the data perfectly — for example, the minimum-norm or max-margin solution — depending on the parameterization and initialization. This shows the *optimization algorithm itself*, not just the loss function, encodes an inductive bias.
- **Double descent**: empirically, test error as a function of model size (or training time) can exhibit a second descent past the interpolation threshold, contradicting classical bias-variance intuition, and is closely tied to how SGD navigates overparameterized landscapes (Belkin et al., 2019).

These are active research areas without full consensus — the field has moved from "does SGD converge" (largely resolved) to "why does the specific solution SGD finds generalize" (open).

---

## 12. Open Research Directions

A non-exhaustive list of where current research sits:

- **Sharp, non-asymptotic characterization of SGD's implicit bias** for realistic (non-linear, deep) architectures.
- **Understanding "edge of stability"** dynamics and reconciling them with classical smoothness-based convergence theory.
- **Adaptive methods' generalization gap**: Adam-family optimizers often generalize slightly worse than well-tuned SGD+momentum on some tasks — the mechanism is not fully settled.
- **Scaling laws and optimizer interactions**: how optimal learning rate, batch size, and architecture width/depth co-scale (e.g., μP parameterization, "maximal update parameterization").
- **Distributed and federated SGD**: convergence under gradient compression, asynchronous updates, communication constraints, and non-i.i.d. data across workers.
- **Second-order and natural gradient methods** (K-FAC, Shampoo) that better precondition the loss landscape, and their tradeoffs against first-order methods at scale.
- **Differentially private SGD (DP-SGD)**: convergence-privacy tradeoffs when gradients are clipped and noised for privacy guarantees.

---

## 13. Summary Table

| Level | Core Question | Key Tools |
|---|---|---|
| Undergrad | What is a gradient? Why does `-∇f` decrease `f`? | Calculus, Taylor expansion |
| Undergrad/Grad | When is the minimum global? | Convexity |
| Master's | How fast does GD converge, and how do I pick η? | Smoothness, strong convexity, descent lemma |
| Master's | How do I scale to huge datasets? | Unbiased stochastic gradients, variance |
| Master's/PhD | How do I fix ill-conditioning / accelerate? | Momentum, Nesterov, adaptive methods |
| PhD | What are the fundamental limits of stochastic optimization? | Robbins–Monro theory, minimax lower bounds |
| PhD | Can I get GD's rate at SGD's cost? | Variance reduction (SVRG, SAGA) |
| PhD | What happens in non-convex, high-dimensional landscapes? | Saddle-point escape, PL condition, NTK |
| PhD | What is SGD "really" doing? | SDE approximations, SGLD, Bayesian view |
| PhD | Why does the solution SGD finds generalize? | Implicit regularization, flat minima, double descent |

---

*This document builds a single coherent narrative: start with "move opposite the gradient," add rigor via convexity and smoothness, add scalability via stochasticity, and end with open questions about why the resulting algorithm works as well as it empirically does in modern deep learning.*
