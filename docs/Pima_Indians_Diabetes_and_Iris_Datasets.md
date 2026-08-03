# Pima Indians Diabetes Dataset

## Overview

The Pima Indians Diabetes Dataset is a binary classification dataset
used to predict whether a patient has diabetes based on diagnostic
measurements.

### Features

  Feature                    Description
  -------------------------- ----------------------------------
  Pregnancies                Number of pregnancies
  Glucose                    Plasma glucose concentration
  BloodPressure              Diastolic blood pressure (mm Hg)
  SkinThickness              Triceps skin fold thickness (mm)
  Insulin                    2-Hour serum insulin (mu U/ml)
  BMI                        Body mass index
  DiabetesPedigreeFunction   Diabetes pedigree function
  Age                        Age in years

**Target:** Outcome (0 = No diabetes, 1 = Diabetes)

### Common ML Tasks

-   Binary classification
-   Feature scaling
-   Missing value handling
-   Model evaluation

### Typical Workflow

1.  Load dataset.
2.  Explore data.
3.  Handle missing values.
4.  Split into train/test.
5.  Scale features if required.
6.  Train model.
7.  Evaluate performance.

------------------------------------------------------------------------

# Iris Dataset

## Overview

The Iris dataset is a classic multiclass classification dataset
containing measurements of iris flowers from three species.

### Features

  Feature        Description
  -------------- -------------
  Sepal Length   cm
  Sepal Width    cm
  Petal Length   cm
  Petal Width    cm

**Target Classes** - Setosa - Versicolor - Virginica

### Common ML Tasks

-   Multiclass classification
-   Data visualization
-   Feature engineering
-   Model comparison

### Typical Workflow

1.  Load dataset.
2.  Visualize distributions.
3.  Split train/test.
4.  Standardize features if needed.
5.  Train classifier.
6.  Evaluate accuracy and confusion matrix.

## Key Differences

  -----------------------------------------------------------------------
  Aspect                  Pima                    Iris
  ----------------------- ----------------------- -----------------------
  Problem                 Binary classification   Multiclass
                                                  classification

  Samples                 768                     150

  Features                8                       4

  Target                  Diabetes outcome        Iris species

  Missing values          Often represented as    None
                          zeros                   

  Common Algorithms       Logistic Regression,    k-NN, Decision Tree,
                          Random Forest, SVM      SVM, Logistic
                                                  Regression
  -----------------------------------------------------------------------
