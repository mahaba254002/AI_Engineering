# Handling Numerical Data — Exercise Set (Intermediate → Advanced, 80+)

This set covers: Rescaling, Standardization, Normalization, Polynomial/Interaction Features,
Outlier Detection (statistical), Outlier Detection (scikit-learn model-based), plus mixed
pipeline/debugging exercises.

Each topic has two parts:
- **Conceptual / Reasoning** — no coding, tests deep understanding and decision-making (the
  "why" and "when," not just the "how"). Answer in comments or a markdown cell.
- **Coding** — hands-on tasks to do in VSCode using `pandas`, `numpy`, `scikit-learn`,
  `matplotlib`/`seaborn`.

No solutions are included — write your own code/answers, then we can review them together.

---

## Setup (run once)

```python
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns
from sklearn.preprocessing import (
    MinMaxScaler, StandardScaler, RobustScaler, MaxAbsScaler,
        Normalizer, PolynomialFeatures
        )
        from sklearn.covariance import EllipticEnvelope
        from sklearn.ensemble import IsolationForest
        from sklearn.neighbors import LocalOutlierFactor
        from sklearn.svm import OneClassSVM

        np.random.seed(42)

# Synthetic dataset used across many exercises
n = 500
df = pd.DataFrame({
    "age": np.random.randint(18, 70, n),
    "income": np.random.exponential(scale=40000, size=n) + 20000,
    "rainfall": np.random.normal(120, 30, n),
    "fertilizer": np.random.normal(50, 10, n),
    "transaction_amount": np.random.exponential(scale=100, size=n),
    "transaction_frequency": np.random.poisson(5, n),
})

# Inject some outliers/missing for realism
df.loc[np.random.choice(n, 5, replace=False), "income"] = np.random.uniform(800000, 2000000, 5)
df.loc[np.random.choice(n, 3, replace=False), "age"] = np.random.choice([150, -5, 200], 3)
```

---

# SECTION 1 — Rescaling (Min-Max, Robust, Max-Abs)

### 1.1 Conceptual
1. Explain why Min-Max scaling is sensitive to outliers, using a concrete numeric example
   (pick 5 values, add one outlier, show how the scaled range shifts).
2. A colleague says "I always use Min-Max scaling because it puts everything between 0 and 1."
   Identify two scenarios where this default choice would hurt model performance.
3. You scale your **training set** with Min-Max scaling using its own min/max. Explain what
   goes wrong if you fit a *new* scaler on the test set separately, instead of reusing the
   training scaler.
4. Compare Robust Scaling vs Min-Max scaling for a feature with a heavy right skew and a few
   extreme values. Which preserves more information about the "typical" data point and why?
5. Max-Abs scaling is often recommended for sparse data. Explain why centering (subtracting
   the mean) would be a bad idea for sparse data, even before scaling.
6. True/False with justification: "Rescaling can change the correlation between two features."

### 1.2 Coding
7. Apply `MinMaxScaler` to the `income` column of `df`. Print the min/max before and after.
8. Apply `RobustScaler` to `income` instead, and compare the resulting distributions with a
   side-by-side boxplot (before vs Min-Max vs Robust).
9. Write a function `minmax_scale(series)` from scratch (no sklearn) that reproduces
   `MinMaxScaler` behavior on a pandas Series. Validate it matches `MinMaxScaler` output
   using `np.allclose`.
10. Correctly split `df` into train/test (80/20), fit `MinMaxScaler` on train only, and apply
    it to both train and test. Show what happens (numerically) if a test value falls below
    the train minimum or above the train maximum.
11. Using `MaxAbsScaler`, scale `transaction_amount`. Confirm that the sign of every value is
    preserved (write an assertion).
12. Build a small comparison table (as a DataFrame) showing the mean, std, min, and max of
    `income` under: raw, Min-Max, Standardization, Robust, Max-Abs. Discuss the result.

---

# SECTION 2 — Standardization (Z-score)

### 2.1 Conceptual
13. Explain, in terms of gradient descent, why standardizing features can speed up
    convergence for logistic regression. Sketch (in words) what the loss surface looks like
    with vs without standardization.
14. A feature is bimodal (two clear humps), not normally distributed. Will standardization
    "fix" this and make it normal? Justify your answer.
15. You standardize a feature that has a single extreme outlier (e.g., one value 50x the
    typical value). Explain quantitatively how that one point distorts the mean and std used
    for every other point.
16. Why is it generally *unnecessary* (not just "not required") to standardize features before
    fitting a Random Forest? Tie your answer to how trees choose splits.
17. Compare standardizing **before** vs **after** train/test split. Write out, step by step,
    the correct order of operations to avoid data leakage.
18. Give an example of a situation where you would standardize the **target variable** `y` as
    well as the features, and explain how you would invert the transformation on predictions.

### 2.2 Coding
19. Standardize `age` and `income` using `StandardScaler`. Verify the resulting mean ≈ 0 and
    std ≈ 1 using `.mean()` and `.std()`.
20. Implement Z-score standardization manually (without sklearn) and confirm it matches
    `StandardScaler` to 6 decimal places.
21. Fit `StandardScaler` on a training split, then write code that intentionally (for the
    exercise) refits it on the test split too — print the different means/stds learned, and
    explain in a comment why this is a bug.
22. Standardize `income` with and without first removing the 5 injected outliers. Plot both
    resulting distributions and describe the difference.
23. Write a function `inverse_standardize(z, mean, std)` that reconstructs original values
    from standardized ones, and prove correctness on a sample of 10 values.
24. Using `Pipeline` from `sklearn.pipeline`, build a pipeline that standardizes features and
    then fits a `LogisticRegression` (use any binary target you construct, e.g.,
    `income > income.median()`). Print the learned coefficients.

---

# SECTION 3 — Normalization (Row-wise / Unit Norm)

### 3.1 Conceptual
25. Explain the difference between "normalization" in the vector sense (unit norm per row)
    and the colloquial use of "normalize" to mean Min-Max scaling. Why does this ambiguity
    cause confusion in tutorials and job interviews?
26. Why does L2-normalizing a row of TF-IDF values make cosine similarity between two
    documents equivalent to a simple dot product?
27. If two rows point in the exact same direction but have very different magnitudes (e.g.,
    a short document and a long document with the same word proportions), what happens to
    them after L2 normalization?
28. Explain why normalizing rows (not columns) generally does *not* make sense for a typical
    tabular dataset like `df` above (mixing `age`, `income`, `rainfall`, etc. in one row).
29. Compare L1 vs L2 row normalization conceptually: which one is more robust to a single
    dominant feature value in a row, and why?

### 3.2 Coding
30. Take 3 rows of `df[['rainfall', 'fertilizer']]`, apply `Normalizer(norm='l2')` manually
    with numpy (compute the norm and divide), and confirm your result matches sklearn's
    output.
31. Create two synthetic text-like vectors (rows of word counts) where one is a scaled
    version of the other (e.g., `[2, 4, 6]` and `[1, 2, 3]`). Show that after L2 normalization
    they become identical.
32. Apply `Normalizer(norm='l1')` to `df[['rainfall', 'fertilizer']]` and verify that the
    absolute values in each row sum to 1.
33. Build a small cosine-similarity function from scratch and show that
    `cosine_similarity(a, b) == dot(normalize(a), normalize(b))` for two random vectors.
34. Demonstrate, with a deliberately bad example, why applying `Normalizer` directly to
    `df[['age', 'income']]` produces a nonsensical result (income dominates the row norm,
    crushing age's contribution to near 0).

---

# SECTION 4 — Polynomial & Interaction Features

### 4.1 Conceptual
35. Explain, geometrically, why adding `x^2` lets a linear regression model fit a parabola
    even though the model itself is still "linear" (linear in its *parameters*).
36. With 10 original features and `degree=3`, roughly how does the number of generated
    features scale? Explain why this matters for overfitting risk and training time.
37. Explain the difference between `interaction_only=True` and the default behavior of
    `PolynomialFeatures`. When would you prefer interaction-only terms?
38. Why should you generate polynomial features **before** scaling rather than after, and
    then scale the *combined* feature set? What goes wrong if you scale first and then
    generate polynomial terms from already-scaled features (think about whether it actually
    breaks anything, or just changes interpretation)?
39. Give a real-world example (other than the ones already discussed) where you'd expect a
    strong interaction effect between two features but a weak effect from either alone.
40. Tree-based models can capture interactions and non-linearities natively. Explain *how* a
    decision tree captures an interaction effect through its split structure, in contrast to
    how `PolynomialFeatures` does it explicitly.

### 4.2 Coding
41. Generate degree-2 polynomial features for `df[['rainfall', 'fertilizer']]`, and print the
    resulting feature names using `get_feature_names_out`.
42. Repeat with `interaction_only=True` and confirm the squared terms are absent.
43. Fit a `LinearRegression` to predict a synthetic `yield` column you construct as
    `yield = 0.3*rainfall + 0.2*fertilizer + 0.01*rainfall*fertilizer + noise`, first using
    only raw features, then using polynomial+interaction features. Compare R² scores.
44. Write code that counts how many new columns `PolynomialFeatures(degree=3)` generates for
    5 input features, and verify your manual calculation against the formula for combinations
    with repetition.
45. Build a small experiment: train a linear model on `degree=1, 2, 3, 4` polynomial features
    of a single noisy feature vs a noisy target, and plot training vs validation error to
    visually demonstrate overfitting at high degree.
46. Using `Pipeline`, chain `PolynomialFeatures(degree=2)` → `StandardScaler` →
    `LinearRegression`, and fit it on `df[['rainfall', 'fertilizer']]` vs your synthetic
    `yield`.

---

# SECTION 5 — Outlier Detection: Statistical Methods (Z-score, IQR)

### 5.1 Conceptual
47. Explain why the Z-score method becomes unreliable for outlier detection when the dataset
    itself is small (e.g., n=15) or heavily skewed.
48. Walk through why the IQR method is described as "robust" — specifically, what happens to
    Q1 and Q3 when you add one extreme outlier to the dataset, compared to what happens to
    the mean and std?
49. You apply IQR-based outlier detection separately to 10 different columns of a dataset and
    then drop any row flagged in *any* column. What risk does this introduce as the number of
    columns grows?
50. Give a scenario where removing an "outlier" is the wrong decision, even though it's
    statistically extreme by both Z-score and IQR.
51. Explain why you should compute Q1/Q3 thresholds only on the training data, and reuse the
    same thresholds on test/production data, rather than recomputing per-batch.
52. A dataset has many values exactly equal to 0 (e.g., zero-inflated sales data). Explain why
    Z-score or IQR methods might misbehave on such a column, and propose an alternative
    approach.

### 5.2 Coding
53. Implement IQR-based outlier flagging on `income`, and print how many rows are flagged.
54. Implement Z-score-based outlier flagging on the same column with threshold `|z| > 3`, and
    compare the flagged rows to the IQR method's flagged rows (overlap vs differences).
55. Write a reusable function `iqr_bounds(series, k=1.5)` that returns `(lower, upper)` and
    test it with `k=1.5` and `k=3` ("extreme outliers" rule), comparing how many rows get
    flagged at each threshold.
56. Visualize `income` with a boxplot before and after Winsorizing (clipping) at the IQR
    bounds, and describe the visual change.
57. Apply a log transform (`np.log1p`) to `income` first, then re-run IQR-based outlier
    detection. Compare the number of flagged rows to detection on the raw scale, and explain
    the difference.
58. Build a small report (as a DataFrame) summarizing, for every numeric column in `df`: the
    count of IQR-flagged outliers, the count of Z-score-flagged outliers, and the percentage
    of rows affected.

---

# SECTION 6 — Outlier Detection: scikit-learn Model-Based Methods

### 6.1 Conceptual
59. Explain why `EllipticEnvelope` would perform poorly on a dataset with two distinct,
    well-separated clusters of "normal" data (e.g., two different customer segments).
60. Isolation Forest doesn't rely on distance or density directly — explain in your own words
    how randomly splitting features can still successfully isolate anomalies faster than
    normal points.
61. Local Outlier Factor (LOF) can flag a point as an outlier even if it's well within the
    overall data range. Explain how this is possible, using the concept of *local density*.
62. Explain what the `contamination` parameter actually controls across these models, and why
    setting it incorrectly (e.g., far higher than the true outlier rate) can hurt model
    quality even on clean data.
63. One-Class SVM uses a kernel (often RBF). Explain, conceptually, why the choice of `gamma`
    affects whether the learned decision boundary is tight/wiggly or loose/smooth, and what
    the practical consequence is for outlier detection.
64. For LOF specifically, explain the practical limitation around scoring genuinely new data
    points and how `novelty=True` changes its usage.

### 6.2 Coding
65. Apply `EllipticEnvelope(contamination=0.02)` to `df[['transaction_amount',
    "transaction_frequency"]]`, and scatter-plot the points colored by inlier/outlier.
66. Apply `IsolationForest(contamination=0.02)` to the same two columns, plot it the same way,
    and visually compare against EllipticEnvelope's flagged points.
67. Apply `LocalOutlierFactor(n_neighbors=20, contamination=0.02)` to the same data and
    compare flagged points once more. Discuss any points flagged by LOF but not by the other
    two methods.
68. Apply `OneClassSVM(nu=0.02, kernel='rbf')` and compare runtime (`%timeit` or manual timing)
    against Isolation Forest on the same data.
69. Build a synthetic dataset with two clusters of normal points plus a few scattered
    outliers. Run all four methods (`EllipticEnvelope`, `IsolationForest`, `LOF`,
    `OneClassSVM`) and visually compare which method correctly identifies the two-cluster
    structure as "normal."
70. For Isolation Forest, extract and plot the `decision_function` (anomaly score) values
    instead of just the binary label, and pick your own threshold instead of relying on
    `contamination`.

---

# SECTION 7 — Mixed / Integration Exercises

71. Build a full preprocessing pipeline for `df` that: (a) detects and caps outliers in
    `income` using IQR, (b) standardizes `age` and `income`, (c) generates interaction
    features between `rainfall` and `fertilizer`, (d) fits a `LinearRegression` on a target
    you define. Wrap steps (b)-(d) using `Pipeline`/`ColumnTransformer`.
72. Take the raw `transaction_amount`/`transaction_frequency` data, detect outliers with
    Isolation Forest, **then** standardize the remaining inlier data, and show the before/after
    distribution plots at each stage.
73. Compare model performance (e.g., a simple classifier predicting `income > median`) under
    four preprocessing strategies: (a) no preprocessing, (b) Min-Max scaling only,
    (c) Standardization + outlier capping, (d) Standardization + polynomial features.
    Summarize results in a table.
74. Write a `ColumnTransformer` that applies `StandardScaler` to `age` and `income`, but
    `MinMaxScaler` to `rainfall` and `fertilizer`, in a single fitted object.
75. Investigate whether outlier removal **before** vs **after** generating polynomial features
    changes the magnitude of the generated interaction terms. Explain why.
76. Take the 5 injected income outliers and the 3 injected invalid ages from the setup code.
    Build a short "data audit" function that automatically flags out-of-range values (e.g.,
    age outside [0, 110]) separately from statistically-extreme-but-plausible values (e.g.,
    income outliers), and explain why these two categories need different handling.

---

# SECTION 8 — Debugging / Code Review

For each snippet below, find the bug(s) and explain *why* it's wrong before fixing it.

77.
```python
scaler = MinMaxScaler()
df['income_scaled'] = scaler.fit_transform(df['income'])  # bug: passing a Series, not a DataFrame
```

78.
```python
# Bug: fitting separately on train and test
train_scaler = StandardScaler().fit(X_train)
test_scaler = StandardScaler().fit(X_test)
X_train_scaled = train_scaler.transform(X_train)
X_test_scaled = test_scaler.transform(X_test)
```

79.
```python
# Bug: outlier bounds computed on the full dataset including test data
Q1 = df['income'].quantile(0.25)
Q3 = df['income'].quantile(0.75)
IQR = Q3 - Q1
df_train, df_test = train_test_split(df, test_size=0.2)
# bounds were computed before the split — leakage
```

80.
```python
# Bug: PolynomialFeatures fit_transform called separately on train/test
poly = PolynomialFeatures(degree=2)
X_train_poly = poly.fit_transform(X_train)
X_test_poly = poly.fit_transform(X_test)  # should be .transform(), reusing the fitted poly
```

81.
```python
# Bug: using contamination as if it were a hard guarantee
iso = IsolationForest(contamination=0.05)
preds = iso.fit_predict(X)
assert (preds == -1).sum() == int(0.05 * len(X))  # this assumption is not guaranteed to hold exactly
```

82.
```python
# Bug: standardizing after generating polynomial features but reusing original scaler stats
scaler = StandardScaler().fit(df[['rainfall', 'fertilizer']])
poly_features = PolynomialFeatures(degree=2).fit_transform(df[['rainfall', 'fertilizer']])
poly_scaled = scaler.transform(poly_features)  # shape mismatch / wrong scaler for new columns
```

---

## How to use this set in VSCode

1. Create a new file `numerical_exercises.py` or a Jupyter notebook `numerical_exercises.ipynb`.
2. Paste the **Setup** block first and run it.
3. Work through sections in order — each section builds on concepts from the previous one.
4. For conceptual questions, write your answer as a comment block or markdown cell directly
   above your code for that section, so reasoning and implementation stay together.
5. Bring your answers/code back here whenever you want feedback or a walkthrough of a
   specific exercise.
