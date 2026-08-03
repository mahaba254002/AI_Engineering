# Linear Regression: A Complete Guide

Linear regression is a method for modeling the relationship between a dependent variable (what you want to predict) and one or more independent variables (what you use to predict it), by fitting a straight line (or hyperplane) through the data.

---

## 1. Foundations: Mean, Variance, Covariance

Before regression itself, you need a few statistics building blocks.

### 1.1 Mean (Average)

The mean of a dataset with $n$ values is:

$$
\bar{x} = \frac{1}{n} \sum_{i=1}^{n} x_i
$$

**Example:** For $x = [2, 4, 6, 8]$:

$$
\bar{x} = \frac{2+4+6+8}{4} = 5
$$

### 1.2 Variance

Variance measures how spread out the data is around the mean.

$$
\text{Var}(x) = \sigma_x^2 = \frac{1}{n} \sum_{i=1}^{n} (x_i - \bar{x})^2
$$

(Use $n-1$ instead of $n$ for the **sample variance**, which corrects for bias when working with a sample rather than the full population.)

**Example:** For $x = [2, 4, 6, 8]$, mean $= 5$:

$$
\text{Var}(x) = \frac{(2-5)^2+(4-5)^2+(6-5)^2+(8-5)^2}{4} = \frac{9+1+1+9}{4} = 5
$$

### 1.3 Standard Deviation

Just the square root of variance — brings the units back to the original scale:

$$
\sigma_x = \sqrt{\text{Var}(x)}
$$

### 1.4 Covariance

Covariance measures how two variables change **together**.

$$
\text{Cov}(x, y) = \frac{1}{n} \sum_{i=1}^{n} (x_i - \bar{x})(y_i - \bar{y})
$$

- Positive covariance → as $x$ increases, $y$ tends to increase.
- Negative covariance → as $x$ increases, $y$ tends to decrease.
- Near zero → little to no linear relationship.

### 1.5 Correlation Coefficient (Pearson's r)

Covariance depends on units, which makes it hard to interpret. Correlation normalizes it:

$$
r = \frac{\text{Cov}(x,y)}{\sigma_x \sigma_y}
$$

$r$ always lies between $-1$ and $1$:
- $r = 1$: perfect positive linear relationship
- $r = -1$: perfect negative linear relationship
- $r = 0$: no linear relationship

---

## 2. Simple Linear Regression (One Variable)

Simple linear regression models the relationship between one independent variable $x$ and one dependent variable $y$ using a straight line:

$$
\hat{y} = b_0 + b_1 x
$$

Where:
- $\hat{y}$ = predicted value
- $b_0$ = intercept (value of $y$ when $x = 0$)
- $b_1$ = slope (how much $y$ changes per unit change in $x$)

### 2.1 Calculating the Slope and Intercept (Least Squares Method)

The goal is to find the line that **minimizes the sum of squared errors** between actual values $y_i$ and predicted values $\hat{y}_i$.

**Slope:**

$$
b_1 = \frac{\text{Cov}(x,y)}{\text{Var}(x)} = \frac{\sum_{i=1}^n (x_i - \bar{x})(y_i - \bar{y})}{\sum_{i=1}^n (x_i - \bar{x})^2}
$$

**Intercept:**

$$
b_0 = \bar{y} - b_1 \bar{x}
$$

### 2.2 Worked Example

| x | y |
|---|---|
| 1 | 2 |
| 2 | 4 |
| 3 | 5 |
| 4 | 4 |
| 5 | 5 |

Step 1 — Means:
$$
\bar{x} = 3, \quad \bar{y} = 4
$$

Step 2 — Deviations and products:

| $x_i - \bar{x}$ | $y_i - \bar{y}$ | product | $(x_i-\bar{x})^2$ |
|---|---|---|---|
| -2 | -2 | 4 | 4 |
| -1 | 0 | 0 | 1 |
| 0 | 1 | 0 | 0 |
| 1 | 0 | 0 | 1 |
| 2 | 1 | 2 | 4 |

Sums: $\sum \text{product} = 6$, $\sum (x_i-\bar{x})^2 = 10$

Step 3 — Slope and intercept:

$$
b_1 = \frac{6}{10} = 0.6
$$

$$
b_0 = 4 - (0.6 \times 3) = 2.2
$$

**Regression line:**

$$
\hat{y} = 2.2 + 0.6x
$$

---

## 3. Why "Least Squares"? The Cost Function

We choose $b_0, b_1$ to minimize the **Sum of Squared Errors (SSE)**, also called the cost/loss function:

$$
J(b_0, b_1) = \sum_{i=1}^{n} (y_i - \hat{y}_i)^2 = \sum_{i=1}^{n} \left(y_i - (b_0 + b_1 x_i)\right)^2
$$

Squaring the errors:
- Makes all errors positive (so overestimates and underestimates don't cancel out)
- Penalizes larger errors more heavily

The formulas in Section 2.1 come from taking partial derivatives of $J$ with respect to $b_0$ and $b_1$, setting them to zero, and solving — this is called the **normal equation** approach.

---

## 4. Evaluating the Model

### 4.1 Residuals

The residual for each point is the difference between actual and predicted value:

$$
e_i = y_i - \hat{y}_i
$$

### 4.2 R-squared (Coefficient of Determination)

R² tells you what proportion of the variance in $y$ is explained by $x$.

$$
R^2 = 1 - \frac{SS_{res}}{SS_{tot}}
$$

Where:

$$
SS_{res} = \sum (y_i - \hat{y}_i)^2 \quad \text{(unexplained variance)}
$$

$$
SS_{tot} = \sum (y_i - \bar{y})^2 \quad \text{(total variance)}
$$

- $R^2 = 1$: model perfectly explains the data
- $R^2 = 0$: model explains nothing (no better than just predicting the mean)
- Note: for simple linear regression, $R^2 = r^2$ (the squared correlation coefficient)

### 4.3 Mean Squared Error (MSE) and RMSE

$$
MSE = \frac{1}{n}\sum_{i=1}^n (y_i - \hat{y}_i)^2
$$

$$
RMSE = \sqrt{MSE}
$$

RMSE is in the same units as $y$, making it easier to interpret than MSE.

---

## 5. Multivariate (Multiple) Linear Regression

When you have multiple independent variables $x_1, x_2, \dots, x_k$ predicting $y$:

$$
\hat{y} = b_0 + b_1 x_1 + b_2 x_2 + \dots + b_k x_k
$$

Each $b_j$ represents the change in $y$ for a one-unit change in $x_j$, **holding all other variables constant**.

### 5.1 Matrix Form

With $n$ observations and $k$ features, define:

$$
X =
\begin{bmatrix}
1 & x_{11} & x_{12} & \dots & x_{1k} \\
1 & x_{21} & x_{22} & \dots & x_{2k} \\
\vdots & \vdots & \vdots & & \vdots \\
1 & x_{n1} & x_{n2} & \dots & x_{nk}
\end{bmatrix}
, \quad
\mathbf{y} =
\begin{bmatrix} y_1 \\ y_2 \\ \vdots \\ y_n \end{bmatrix}
, \quad
\mathbf{b} =
\begin{bmatrix} b_0 \\ b_1 \\ \vdots \\ b_k \end{bmatrix}
$$

The model becomes:

$$
\mathbf{\hat{y}} = X\mathbf{b}
$$

### 5.2 The Normal Equation

The least-squares solution that minimizes $\| \mathbf{y} - X\mathbf{b}\|^2$ is:

$$
\mathbf{b} = (X^T X)^{-1} X^T \mathbf{y}
$$

This directly gives you all coefficients (intercept + slopes) at once — no iteration required, as long as $X^T X$ is invertible.

### 5.3 Gradient Descent (Alternative to Normal Equation)

For large datasets or many features, computing $(X^T X)^{-1}$ can be expensive. Instead, we can iteratively minimize the cost function:

$$
J(\mathbf{b}) = \frac{1}{2n} \sum_{i=1}^n (\hat{y}_i - y_i)^2
$$

Update rule for each coefficient $b_j$, repeated until convergence:

$$
b_j := b_j - \alpha \frac{\partial J}{\partial b_j}
$$

Where $\alpha$ is the **learning rate**, and:

$$
\frac{\partial J}{\partial b_j} = \frac{1}{n}\sum_{i=1}^n (\hat{y}_i - y_i)x_{ij}
$$

- If $\alpha$ is too small: convergence is slow.
- If $\alpha$ is too large: the algorithm may overshoot and diverge.

---

## 6. Key Assumptions of Linear Regression

For the model (and its statistical inferences) to be valid:

1. **Linearity** — the relationship between X and y is actually linear.
2. **Independence** — observations are independent of each other.
3. **Homoscedasticity** — residuals have constant variance across all levels of X (no "fanning out").
4. **Normality of residuals** — errors are approximately normally distributed (mainly matters for confidence intervals/hypothesis tests, not for prediction itself).
5. **No multicollinearity** (multivariate case) — independent variables shouldn't be highly correlated with each other, or coefficient estimates become unstable.

---

## 7. Common Pitfalls

| Problem | Symptom | Fix |
|---|---|---|
| Overfitting | Great fit on training data, poor on new data | Regularization (Ridge/Lasso), simpler model, more data |
| Multicollinearity | Unstable/huge coefficients | Remove correlated features, use PCA, or regularize |
| Outliers | Line skewed toward extreme points | Investigate/remove outliers, use robust regression |
| Non-linear relationship | Poor fit despite low error on some subsets | Add polynomial terms, transform variables, use non-linear model |
| Heteroscedasticity | Residual spread grows with X | Transform y (e.g., log), weighted least squares |

---

## 8. Regularized Variants (Brief Mention)

When you have many features or multicollinearity, plain least squares can overfit. Regularization adds a penalty term to the cost function:

**Ridge Regression (L2 penalty):**

$$
J(\mathbf{b}) = \sum_{i=1}^n (y_i - \hat{y}_i)^2 + \lambda \sum_{j=1}^k b_j^2
$$

**Lasso Regression (L1 penalty):**

$$
J(\mathbf{b}) = \sum_{i=1}^n (y_i - \hat{y}_i)^2 + \lambda \sum_{j=1}^k |b_j|
$$

$\lambda$ controls how strongly coefficients are shrunk toward zero. Lasso can shrink coefficients to exactly zero, effectively performing feature selection.

---

## 9. Quick Reference Summary

| Concept | Formula |
|---|---|
| Mean | $\bar{x} = \frac{1}{n}\sum x_i$ |
| Variance | $\frac{1}{n}\sum (x_i - \bar{x})^2$ |
| Covariance | $\frac{1}{n}\sum (x_i-\bar{x})(y_i-\bar{y})$ |
| Correlation | $r = \text{Cov}(x,y)/(\sigma_x \sigma_y)$ |
| Simple regression slope | $b_1 = \text{Cov}(x,y)/\text{Var}(x)$ |
| Simple regression intercept | $b_0 = \bar{y} - b_1\bar{x}$ |
| Multiple regression (matrix) | $\mathbf{b} = (X^TX)^{-1}X^T\mathbf{y}$ |
| Cost function | $J = \sum (y_i - \hat{y}_i)^2$ |
| R-squared | $1 - SS_{res}/SS_{tot}$ |

---

## 10. Mental Model

Think of linear regression as drawing the "best compromise" straight line (or flat plane in higher dimensions) through a cloud of points — one that minimizes the total squared vertical distance between the line and every point. Everything else (mean, variance, covariance, gradient descent, R²) exists either to **build** that line or to **judge how good** it is.
