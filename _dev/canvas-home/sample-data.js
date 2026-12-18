// Frozen Fall 2026 course examples. Skill names, counts and weekly pacing are illustrative.
const lessons = [
  {
    "block": "1.1",
    "nav": "Categorical",
    "title": "Cross-Sectional (Categorical) Data",
    "description": "Use bar charts to show frequencies of categorical variables. Use pie charts sparingly and generally only for binary variables.",
    "episode": {
      "name": "Categorical Variables",
      "description": "Summarizing categorical variables with bar charts and pie charts",
      "video": "MWAYjws77Hg",
      "links": [
        {
          "label": "Slides",
          "file": "parts/part-1-1/concept_1_1.pdf"
        },
        {
          "label": "Interactive",
          "file": "parts/part-1-1/concept_1_1.html"
        },
        {
          "label": "Notes",
          "file": "parts/part-1-1/Notes_1_1_Categorical.pdf"
        }
      ]
    },
    "steps": [
      {
        "name": "Exercise 1.1",
        "kind": "exercise",
        "sub": "Coffee Shop Locations",
        "video": "fWk7LBDcfY8",
        "links": [
          {
            "label": "Notebook",
            "file": "https://colab.research.google.com/github/tayweid/econ0150/blob/main/parts/part-1-1/Exercise_1_1.ipynb"
          },
          {
            "label": "Coffee Shops",
            "file": "data/Coffee_Shops.csv"
          }
        ]
      },
      {
        "name": "Homework 1.1",
        "kind": "homework",
        "due": "Friday, Sept. 4 at 5PM",
        "date": "2026-09-04",
        "links": [
          {
            "label": "Homework",
            "file": "parts/part-1-1/HW_1_1.pdf"
          },
          {
            "label": "Notebook",
            "file": "https://colab.research.google.com/github/tayweid/econ0150/blob/main/parts/part-1-1/Homework_1_1.ipynb"
          },
          {
            "label": "Survey Data",
            "file": "data/Survey_26F.csv"
          }
        ]
      }
    ]
  },
  {
    "block": "1.2",
    "nav": "Numerical",
    "title": "Cross-Sectional (Numerical) Data",
    "description": "Use histograms to show distributions. Use boxplots with stripplots to show quartiles and individual values.",
    "episode": {
      "name": "Numerical Variables",
      "description": "Summarizing numerical variables with histograms and boxplots",
      "video": "iAadf_4Qlio",
      "links": [
        {
          "label": "Slides",
          "file": "parts/part-1-2/concept_1_2.pdf"
        },
        {
          "label": "Interactive",
          "file": "parts/part-1-2/concept_1_2.html"
        },
        {
          "label": "Notes",
          "file": "parts/part-1-2/Notes_1_2_Numerical.pdf"
        }
      ]
    },
    "steps": [
      {
        "name": "Exercise 1.2",
        "kind": "exercise",
        "sub": "Customer Profiles",
        "links": [
          {
            "label": "Notebook",
            "file": "https://colab.research.google.com/github/tayweid/econ0150/blob/main/parts/part-1-2/Exercise_1_2.ipynb"
          },
          {
            "label": "Profiles",
            "file": "data/Starbucks_Customer_Profiles_40k.csv"
          }
        ],
        "video": "9lcLcB6k4dk"
      },
      {
        "name": "Homework 1.2",
        "kind": "homework",
        "due": "Friday, Sept. 4 at 5PM",
        "date": "2026-09-04",
        "links": [
          {
            "label": "Homework",
            "file": "parts/part-1-2/HW_1_2.pdf"
          },
          {
            "label": "Notebook",
            "file": "https://colab.research.google.com/github/tayweid/econ0150/blob/main/parts/part-1-2/Homework_1_2.ipynb"
          },
          {
            "label": "Survey Data",
            "file": "data/Survey_26F.csv"
          }
        ]
      }
    ]
  },
  {
    "block": "1.3",
    "nav": "Timeseries",
    "title": "Timeseries Data",
    "description": "Use line plots to show how a variable changes over time. Identify trends and seasonality. Apply transformations like log, inflation adjustment, per capita, and differencing.",
    "episode": {
      "name": "Time Series",
      "description": "Visualizing variables over time with line plots",
      "video": "Sls5Oqi2cJ8",
      "links": [
        {
          "label": "Slides",
          "file": "parts/part-1-3/concept_1_3.pdf"
        },
        {
          "label": "Interactive",
          "file": "parts/part-1-3/concept_1_3.html"
        },
        {
          "label": "Notes",
          "file": "parts/part-1-3/Notes_1_3_Timeseries.pdf"
        }
      ]
    },
    "steps": [
      {
        "name": "Livestream 1.3",
        "kind": "livestream",
        "video": "iDWtRhNFyIQ"
      },
      {
        "name": "Exercise 1.3",
        "kind": "exercise",
        "sub": "Coffee Prices Over Time",
        "links": [
          {
            "label": "Notebook",
            "file": "https://colab.research.google.com/github/tayweid/econ0150/blob/main/parts/part-1-3/Exercise_1_3.ipynb"
          },
          {
            "label": "Monthly Prices",
            "file": "data/Monthly_Coffee_Prices_dated.csv"
          },
          {
            "label": "Prices with CPI",
            "file": "data/Coffee_Prices_CPI.csv"
          }
        ],
        "video": "VYKmhv_yTQc"
      },
      {
        "name": "Homework 1.3",
        "kind": "homework",
        "due": "Sunday, Sept. 20",
        "date": "2026-09-20",
        "links": [
          {
            "label": "Homework",
            "file": "parts/part-1-3/HW_1_3.pdf"
          },
          {
            "label": "Notebook",
            "file": "https://colab.research.google.com/github/tayweid/econ0150/blob/main/parts/part-1-3/Homework_1_3.ipynb"
          },
          {
            "label": "US Real GDP",
            "file": "data/us_real_gdp.csv"
          },
          {
            "label": "Monthly Prices",
            "file": "data/Monthly_Coffee_Prices_dated.csv"
          }
        ],
        "video": "C3QyJ6ORnoo"
      }
    ]
  },
  {
    "block": "1.4",
    "nav": "Panel (Long)",
    "title": "Panel Data (Long Format)",
    "description": "Work with long format panel data where each row is an observation. Use groupby to create summary tables. Visualize with multi-line plots and facets.",
    "episode": {
      "name": "Panel Data (Long Format)",
      "description": "Groupby, multi-line plots, and faceting",
      "video": "pwMA8IGxNOk",
      "links": [
        {
          "label": "Slides",
          "file": "parts/part-1-4/concept_1_4.pdf"
        },
        {
          "label": "Interactive",
          "file": "parts/part-1-4/concept_1_4.html"
        },
        {
          "label": "Notes",
          "file": "parts/part-1-4/Notes_1_4_Panel.pdf"
        }
      ]
    },
    "steps": [
      {
        "name": "Livestream 1.4b",
        "kind": "livestream",
        "video": "6G4sEGTKemI"
      },
      {
        "name": "Livestream 1.4a",
        "kind": "livestream",
        "video": "YGuY3f2PJS8"
      },
      {
        "name": "Exercise 1.4",
        "kind": "exercise",
        "sub": "Coffee Shop Transactions",
        "links": [
          {
            "label": "Notebook",
            "file": "https://colab.research.google.com/github/tayweid/econ0150/blob/main/parts/part-1-4/Exercise_1_4.ipynb"
          },
          {
            "label": "Transactions",
            "file": "data/Coffee_Sales_Reciepts.csv"
          }
        ],
        "video": "EXJ4KGV3xnA"
      },
      {
        "name": "Homework 1.4",
        "kind": "homework",
        "due": "Sunday, Sept. 20",
        "date": "2026-09-20",
        "links": [
          {
            "label": "Homework",
            "file": "parts/part-1-4/HW_1_4.pdf"
          },
          {
            "label": "Notebook",
            "file": "https://colab.research.google.com/github/tayweid/econ0150/blob/main/parts/part-1-4/Homework_1_4.ipynb"
          },
          {
            "label": "Working Hours",
            "file": "data/working_north_america.csv"
          },
          {
            "label": "Coffee Production",
            "file": "data/selected_coffee_prod_in_years.csv"
          }
        ]
      }
    ]
  },
  {
    "block": "1.5",
    "nav": "Panel (Wide)",
    "title": "Panel Data (Wide Format)",
    "description": "Work with wide format panel data where each time period is a column. Use multi-boxplots to compare distributions across years. Use scatterplots with 45° lines to track individual changes. Reshape between formats with melt() and pivot().",
    "episode": {
      "name": "Panel Data (Wide Format)",
      "description": "Multi-boxplots, scatterplots with 45° lines, and reshaping",
      "video": "Ego0_HTatt0",
      "links": [
        {
          "label": "Slides",
          "file": "parts/part-1-5/concept_1_5.pdf"
        },
        {
          "label": "Interactive",
          "file": "parts/part-1-5/concept_1_5.html"
        },
        {
          "label": "Notes",
          "file": "parts/part-1-5/Notes_1_5_Wide.pdf"
        }
      ]
    },
    "steps": [
      {
        "name": "Livestream 1.5",
        "kind": "livestream",
        "video": "gdWP38Ij6Iw"
      },
      {
        "name": "Exercise 1.5",
        "kind": "exercise",
        "sub": "Coffee Consumption Per Capita",
        "links": [
          {
            "label": "Notebook",
            "file": "https://colab.research.google.com/github/tayweid/econ0150/blob/main/parts/part-1-5/Exercise_1_5.ipynb"
          },
          {
            "label": "Per Capita Consumption",
            "file": "data/Coffee_Per_Cap.csv"
          },
          {
            "label": "Optional Reshaping",
            "file": "https://colab.research.google.com/github/tayweid/econ0150/blob/main/parts/part-1-5/Exercise_1_5_optional.ipynb"
          }
        ],
        "video": "ummv01FLpmk"
      },
      {
        "name": "Homework 1.5",
        "kind": "homework",
        "due": "Tuesday, Sept. 29",
        "date": "2026-09-29",
        "links": [
          {
            "label": "Homework",
            "file": "parts/part-1-5/HW_1_5.pdf"
          },
          {
            "label": "Notebook",
            "file": "https://colab.research.google.com/github/tayweid/econ0150/blob/main/parts/part-1-5/Homework_1_5.ipynb"
          },
          {
            "label": "Marriage Rates",
            "file": "data/marriage_rates.csv"
          },
          {
            "label": "Optional Question",
            "file": "parts/part-1-5/HW_1_5_optional.pdf"
          },
          {
            "label": "Optional Notebook",
            "file": "https://colab.research.google.com/github/tayweid/econ0150/blob/main/parts/part-1-5/Homework_1_5_optional.ipynb"
          },
          {
            "label": "Coffee Production",
            "file": "data/coffee_prod_in_years.csv"
          }
        ]
      }
    ]
  },
  {
    "block": "2.1",
    "nav": "N × N",
    "title": "Numerical × Numerical",
    "description": "Visualize relationships between numerical variables. Anscombe's Quartet shows why we visualize. Scatterplots for two variables; bubble charts and color encoding for three or more.",
    "episode": {
      "name": "Bivariate Data",
      "description": "Anscombe's Quartet; scatterplots; size and shape encoding with bubble charts.",
      "video": "7hOEr4YTcQg",
      "links": [
        {
          "label": "Slides",
          "file": "parts/part-2-1/concept_2_1.pdf"
        },
        {
          "label": "Interactive",
          "file": "parts/part-2-1/concept_2_1.html"
        },
        {
          "label": "Notes",
          "file": "parts/part-2-1/Notes_2_1_Bivariate.pdf"
        }
      ]
    },
    "steps": [
      {
        "name": "Livestream 2.1",
        "kind": "livestream",
        "video": "7hOEr4YTcQg"
      },
      {
        "name": "Exercise 2.1",
        "kind": "exercise",
        "sub": "Bivariate Relationships",
        "links": [
          {
            "label": "Notebook",
            "file": "https://colab.research.google.com/github/tayweid/econ0150/blob/main/parts/part-2-1/Exercise_2_1.ipynb"
          }
        ]
      },
      {
        "name": "Homework 2.1",
        "kind": "homework",
        "due": "Friday, Oct. 2 at 5PM",
        "date": "2026-10-02",
        "links": [
          {
            "label": "Homework",
            "file": "parts/part-2-1/HW_2_1.pdf"
          },
          {
            "label": "Notebook",
            "file": "https://colab.research.google.com/github/tayweid/econ0150/blob/main/parts/part-2-1/Homework_2_1.ipynb"
          },
          {
            "label": "Coffee & Agriculture",
            "file": "data/coffee_prod_agr.csv"
          }
        ]
      }
    ]
  },
  {
    "block": "2.2",
    "nav": "N × C",
    "title": "Numerical × Categorical",
    "description": "Compare a numerical variable across categories. Grouped boxplots show how distributions differ by group.",
    "episode": {
      "name": "Grouping Data",
      "description": "Compare distributions across categories with grouped visualizations.",
      "video": "k45kuBs_Y2M",
      "links": [
        {
          "label": "Slides",
          "file": "parts/part-2-2/concept_2_2.pdf"
        },
        {
          "label": "Interactive",
          "file": "parts/part-2-2/concept_2_2.html"
        },
        {
          "label": "Notes",
          "file": "parts/part-2-grouping/Notes_2_2_Grouping.pdf"
        }
      ]
    },
    "steps": [
      {
        "name": "Livestream 2.2",
        "kind": "livestream",
        "video": "k45kuBs_Y2M"
      },
      {
        "name": "Exercise 2.2",
        "kind": "exercise",
        "sub": "Grouped Comparisons",
        "links": [
          {
            "label": "Notebook",
            "file": "https://colab.research.google.com/github/tayweid/econ0150/blob/main/parts/part-2-2/Exercise_2_2.ipynb"
          }
        ]
      },
      {
        "name": "Homework 2.2",
        "kind": "homework",
        "due": "Friday, Oct. 9 at 5PM",
        "date": "2026-10-09",
        "links": [
          {
            "label": "Homework",
            "file": "parts/part-2-2/HW_2_2.pdf"
          },
          {
            "label": "Notebook",
            "file": "https://colab.research.google.com/github/tayweid/econ0150/blob/main/parts/part-2-2/Homework_2_2.ipynb"
          },
          {
            "label": "Amazon Books",
            "file": "data/amazon_book_sales.csv"
          },
          {
            "label": "Marriage Rates",
            "file": "data/marriage_rates_by_continent.csv"
          }
        ]
      }
    ]
  },
  {
    "block": "2.3",
    "nav": "N × N × C",
    "title": "Numerical × Numerical × Categorical",
    "description": "Does a relationship differ across groups? Use color and faceting to compare scatterplots by category. Filter data to focus on specific subgroups.",
    "episode": {
      "name": "Conditional Relationships",
      "description": "Scatterplots by category.",
      "video": "h1PPonR9VEw",
      "links": [
        {
          "label": "Slides",
          "file": "parts/part-2-3/concept_2_3.pdf"
        },
        {
          "label": "Interactive",
          "file": "parts/part-2-3/concept_2_3.html"
        },
        {
          "label": "Notes",
          "file": "parts/part-2-3/Notes_2_3.pdf"
        }
      ]
    },
    "steps": [
      {
        "name": "Livestream 2.3",
        "kind": "livestream",
        "video": "h1PPonR9VEw"
      },
      {
        "name": "Exercise 2.3",
        "kind": "exercise",
        "sub": "Conditional Analysis",
        "links": [
          {
            "label": "Notebook",
            "file": "https://colab.research.google.com/github/tayweid/econ0150/blob/main/parts/part-2-3/Exercise_2_3.ipynb"
          }
        ]
      },
      {
        "name": "Homework 2.3",
        "kind": "homework",
        "due": "Friday, Oct. 9 at 5PM",
        "date": "2026-10-09",
        "links": [
          {
            "label": "Homework",
            "file": "parts/part-2-3/HW_2_3.pdf"
          },
          {
            "label": "Notebook",
            "file": "https://colab.research.google.com/github/tayweid/econ0150/blob/main/parts/part-2-3/Homework_2_3.ipynb"
          },
          {
            "label": "Amazon Books",
            "file": "data/amazon_book_sales.csv"
          }
        ]
      }
    ]
  },
  {
    "block": "3.1",
    "nav": "Random Variables",
    "title": "Random Variables",
    "description": "Data is a sample drawn from an unobservable population. We can summarize the sample, but our questions are about the population.",
    "episode": {
      "name": "Random Variables",
      "description": "Data is the realization of repeated draws from the population random variable.",
      "video": "d9y9ddemcH0",
      "links": [
        {
          "label": "Slides",
          "file": "parts/part-3-1/concept_3_1.pdf"
        },
        {
          "label": "Interactive",
          "file": "parts/part-3-1/concept_3_1.html"
        }
      ]
    },
    "steps": [
      {
        "name": "Exercise 3.1",
        "kind": "exercise",
        "sub": "Random Variables",
        "links": [
          {
            "label": "Notebook",
            "file": "https://colab.research.google.com/github/tayweid/econ0150/blob/main/parts/part-3-1/Exercise_3_1.ipynb"
          }
        ]
      },
      {
        "name": "Homework 3.1",
        "kind": "homework",
        "due": "Friday, Oct. 23 at 5PM",
        "date": "2026-10-23",
        "links": [
          {
            "label": "Homework",
            "file": "parts/part-3-1/HW_3_1.pdf"
          },
          {
            "label": "Notebook",
            "file": "https://colab.research.google.com/github/tayweid/econ0150/blob/main/parts/part-3-1/Homework_3_1.ipynb"
          }
        ]
      }
    ]
  },
  {
    "block": "3.2",
    "nav": "Sampling & CLT",
    "title": "Sampling and Central Limit Theorem",
    "description": "The Central Limit Theorem tells us the distribution of the sample mean despite not knowing the population distribution.",
    "episode": {
      "name": "Central Limit Theorem",
      "description": "One of the most powerful ideas in science",
      "video": "B8rhaPebYyg",
      "links": [
        {
          "label": "Slides",
          "file": "parts/part-3-2/concept_3_2.pdf"
        },
        {
          "label": "Interactive",
          "file": "parts/part-3-2/concept_3_2.html"
        }
      ]
    },
    "steps": [
      {
        "name": "Exercise 3.2",
        "kind": "exercise",
        "sub": "CLT Demonstration",
        "links": [
          {
            "label": "Notebook",
            "file": "https://colab.research.google.com/github/tayweid/econ0150/blob/main/parts/part-3-2/Exercise_3_2.ipynb"
          }
        ]
      },
      {
        "name": "Homework 3.2",
        "kind": "homework",
        "due": "Friday, Oct. 23 at 5PM",
        "date": "2026-10-23",
        "links": [
          {
            "label": "Homework",
            "file": "parts/part-3-2/HW_3_2.pdf"
          },
          {
            "label": "Notebook",
            "file": "https://colab.research.google.com/github/tayweid/econ0150/blob/main/parts/part-3-2/Homework_3_2.ipynb"
          }
        ]
      }
    ]
  },
  {
    "block": "3.3",
    "nav": "Uncertainty",
    "title": "Quantifying Uncertainty",
    "description": "Build confidence intervals, test hypotheses, and interpret p-values using the t-distribution.",
    "episode": {
      "name": "Quantifying Uncertainty",
      "description": "Confidence intervals, hypothesis testing, and p-values",
      "video": "FAgILciCNGQ",
      "links": [
        {
          "label": "Slides",
          "file": "parts/part-3-3/concept_3_3.pdf"
        },
        {
          "label": "Interactive",
          "file": "parts/part-3-3/concept_3_3.html"
        }
      ]
    },
    "steps": [
      {
        "name": "Exercise 3.3",
        "kind": "exercise",
        "sub": "Interactive Confidence Intervals",
        "links": [
          {
            "label": "Notebook",
            "file": "https://colab.research.google.com/github/tayweid/econ0150/blob/main/parts/part-3-3/Exercise_3_3.ipynb"
          }
        ]
      },
      {
        "name": "Homework 3.3",
        "kind": "homework",
        "due": "Friday, Oct. 30 at 5PM",
        "date": "2026-10-30",
        "links": [
          {
            "label": "Homework",
            "file": "parts/part-3-3/HW_3_3.pdf"
          },
          {
            "label": "Notebook",
            "file": "https://colab.research.google.com/github/tayweid/econ0150/blob/main/parts/part-3-3/Homework_3_3.ipynb"
          }
        ]
      }
    ]
  },
  {
    "block": "3.4",
    "nav": "Simplest GLM",
    "title": "The Simplest Linear Model",
    "description": "Express the sample mean as a model parameter. Connect the t-test to the general linear model framework.",
    "episode": {
      "name": "The Simplest Linear Model",
      "description": "The intercept-only model and the general linear model framework",
      "video": "AujZxBVjQkU",
      "links": [
        {
          "label": "Slides",
          "file": "parts/part-3-4/concept_3_4.pdf"
        },
        {
          "label": "Interactive",
          "file": "parts/part-3-4/concept_3_4.html"
        }
      ]
    },
    "steps": [
      {
        "name": "Exercise 3.4",
        "kind": "exercise",
        "sub": "The Simplest GLM",
        "links": [
          {
            "label": "Notebook",
            "file": "https://colab.research.google.com/github/tayweid/econ0150/blob/main/parts/part-3-4/Exercise_3_4.ipynb"
          }
        ]
      },
      {
        "name": "Homework 3.4",
        "kind": "homework",
        "due": "Friday, Oct. 30 at 5PM",
        "date": "2026-10-30",
        "links": [
          {
            "label": "Homework",
            "file": "parts/part-3-4/HW_3_4.pdf"
          },
          {
            "label": "Notebook",
            "file": "https://colab.research.google.com/github/tayweid/econ0150/blob/main/parts/part-3-4/Homework_3_4.ipynb"
          }
        ]
      }
    ]
  },
  {
    "block": "4.1",
    "nav": "Numerical",
    "title": "Numerical Predictors",
    "description": "Finding relationships between numerical variables.",
    "episode": {
      "name": "Numerical Predictors",
      "description": "The slope parameters follow a normal distribution.",
      "video": "d16_GOJBxTE",
      "links": [
        {
          "label": "Slides",
          "file": "parts/part-4-1/concept_4_1.pdf"
        },
        {
          "label": "Interactive",
          "file": "parts/part-4-1/concept_4_1.html"
        }
      ]
    },
    "steps": [
      {
        "name": "Livestream 4.1",
        "kind": "livestream",
        "video": "yZPUiFxOSko"
      },
      {
        "name": "Exercise 4.1",
        "kind": "exercise",
        "sub": "Numerical Predictors",
        "links": [
          {
            "label": "Notebook",
            "file": "https://colab.research.google.com/github/tayweid/econ0150/blob/main/parts/part-4-1/Exercise_4_1.ipynb"
          }
        ]
      },
      {
        "name": "Homework 4.1",
        "kind": "homework",
        "due": "Friday, Nov. 13 at 5PM",
        "date": "2026-11-13",
        "links": [
          {
            "label": "Homework",
            "file": "parts/part-4-1/HW_4_1.pdf"
          },
          {
            "label": "Notebook",
            "file": "https://colab.research.google.com/github/tayweid/econ0150/blob/main/parts/part-4-1/Homework_4_1.ipynb"
          },
          {
            "label": "Solutions",
            "file": "https://colab.research.google.com/github/tayweid/econ0150/blob/main/parts/part-4-1/Homework_4_1_sols.ipynb"
          }
        ]
      }
    ]
  },
  {
    "block": "4.2",
    "nav": "Categorical",
    "title": "Categorical Predictors",
    "description": "Comparing group means using binary indicator variables (two-sample t-test).",
    "episode": {
      "name": "Categorical Predictors",
      "description": "Binary predictors turn group comparisons into regression.",
      "video": "oDgC5RwZjME",
      "links": [
        {
          "label": "Slides",
          "file": "parts/part-4-2/concept_4_2.pdf"
        },
        {
          "label": "Interactive",
          "file": "parts/part-4-2/concept_4_2.html"
        }
      ]
    },
    "steps": [
      {
        "name": "Exercise 4.2",
        "kind": "exercise",
        "sub": "Categorical Predictors",
        "links": [
          {
            "label": "Notebook",
            "file": "https://colab.research.google.com/github/tayweid/econ0150/blob/main/parts/part-4-2/Exercise_4_2.ipynb"
          }
        ]
      },
      {
        "name": "Homework 4.2",
        "kind": "homework",
        "due": "Friday, Nov. 13 at 5PM",
        "date": "2026-11-13",
        "links": [
          {
            "label": "Homework",
            "file": "parts/part-4-2/HW_4_2.pdf"
          },
          {
            "label": "Notebook",
            "file": "https://colab.research.google.com/github/tayweid/econ0150/blob/main/parts/part-4-2/Homework_4_2.ipynb"
          },
          {
            "label": "Solutions",
            "file": "https://colab.research.google.com/github/tayweid/econ0150/blob/main/parts/part-4-2/Homework_4_2_sols.ipynb"
          }
        ]
      }
    ]
  },
  {
    "block": "4.3",
    "nav": "Diagnostics",
    "title": "Model Diagnostics",
    "description": "Checking whether our model's assumptions hold and what to do when they don't.",
    "episode": {
      "name": "Model Assumptions",
      "description": "Residual plots check linearity, homoskedasticity, independence, and normality.",
      "video": "pvi_ovxsdSg",
      "links": [
        {
          "label": "Slides",
          "file": "parts/part-4-3/concept_4_3.pdf"
        },
        {
          "label": "Interactive",
          "file": "parts/part-4-3/concept_4_3.html"
        }
      ]
    },
    "steps": [
      {
        "name": "Exercise 4.3",
        "kind": "exercise",
        "sub": "Model Assumptions",
        "links": [
          {
            "label": "Notebook",
            "file": "https://colab.research.google.com/github/tayweid/econ0150/blob/main/parts/part-4-3/Exercise_4_3.ipynb"
          }
        ]
      },
      {
        "name": "Homework 4.3",
        "kind": "homework",
        "due": "Friday, Nov. 20 at 5PM. Solutions are posted as a study guide.",
        "date": "2026-11-20",
        "links": [
          {
            "label": "Homework",
            "file": "parts/part-4-3/HW_4_3.pdf"
          },
          {
            "label": "Notebook",
            "file": "https://colab.research.google.com/github/tayweid/econ0150/blob/main/parts/part-4-3/Homework_4_3.ipynb"
          },
          {
            "label": "Solutions",
            "file": "https://colab.research.google.com/github/tayweid/econ0150/blob/main/parts/part-4-3/Homework_4_3_sols.ipynb"
          }
        ]
      }
    ]
  },
  {
    "block": "4.4",
    "nav": "Timeseries",
    "title": "The Problem of Timeseries",
    "description": "Autocorrelation violates independence. Differencing and growth rates can mitigate the problem.",
    "episode": {
      "name": "The Problem of Timeseries",
      "description": "Levels, first differences, and growth rates for time series data.",
      "video": "wP6KMAV8XkA",
      "links": [
        {
          "label": "Slides",
          "file": "parts/part-4-4/concept_4_4.pdf"
        },
        {
          "label": "Interactive",
          "file": "parts/part-4-4/concept_4_4.html"
        }
      ]
    },
    "steps": [
      {
        "name": "Exercise 4.4",
        "kind": "exercise",
        "sub": "The Problem of Timeseries",
        "links": [
          {
            "label": "Notebook",
            "file": "https://colab.research.google.com/github/tayweid/econ0150/blob/main/parts/part-4-4/Exercise_4_4.ipynb"
          }
        ]
      },
      {
        "name": "Homework 4.4",
        "kind": "homework",
        "due": "Friday, Nov. 20 at 5PM. Solutions are posted as a study guide.",
        "date": "2026-11-20",
        "links": [
          {
            "label": "Homework",
            "file": "parts/part-4-4/HW_4_4.pdf"
          },
          {
            "label": "Notebook",
            "file": "https://colab.research.google.com/github/tayweid/econ0150/blob/main/parts/part-4-4/Homework_4_4.ipynb"
          },
          {
            "label": "Solutions",
            "file": "https://colab.research.google.com/github/tayweid/econ0150/blob/main/parts/part-4-4/Homework_4_4_sols.ipynb"
          }
        ]
      }
    ]
  },
  {
    "block": "5.1",
    "nav": "Categorical",
    "title": "Categorical/Numerical",
    "description": "Use fixed effects to control for unobserved group differences. Interpret coefficients in models with multiple categorical predictors.",
    "episode": {
      "name": "Categorical/Numerical",
      "description": "Models of multiple intercepts",
      "video": "WgY80uUILoI",
      "links": [
        {
          "label": "Slides",
          "file": "parts/part-5-1/concept_5_1.pdf"
        },
        {
          "label": "Interactive",
          "file": "parts/part-5-1/concept_5_1.html"
        }
      ]
    },
    "steps": [
      {
        "name": "Livestream 5.1",
        "kind": "livestream",
        "video": "U6u0cIP2dRM"
      },
      {
        "name": "Exercise 5.1",
        "kind": "exercise",
        "sub": "Gender Wage Gap",
        "links": [
          {
            "label": "Notebook",
            "file": "https://colab.research.google.com/github/tayweid/econ0150/blob/main/parts/part-5-1/Exercise_5_1.ipynb"
          }
        ]
      },
      {
        "name": "Homework 5.1",
        "kind": "homework",
        "due": "Tuesday, Dec. 8 at 5PM",
        "date": "2026-12-08",
        "links": [
          {
            "label": "Homework",
            "file": "parts/part-5-1/HW_5_1.pdf"
          },
          {
            "label": "Notebook",
            "file": "https://colab.research.google.com/github/tayweid/econ0150/blob/main/parts/part-5-1/Homework_5_1.ipynb"
          }
        ]
      }
    ]
  },
  {
    "block": "5.2",
    "nav": "Interactions",
    "title": "Interactions",
    "description": "Test whether the relationship between variables varies by group.",
    "episode": {
      "name": "Interactions",
      "description": "Models of multiple slopes",
      "video": "DyuY2koYoGY",
      "links": [
        {
          "label": "Slides",
          "file": "parts/part-5-2/concept_5_2.pdf"
        },
        {
          "label": "Interactive",
          "file": "parts/part-5-2/concept_5_2.html"
        }
      ]
    },
    "steps": [
      {
        "name": "Exercise 5.2",
        "kind": "exercise",
        "sub": "Gender Wage Gap",
        "links": [
          {
            "label": "Notebook",
            "file": "https://colab.research.google.com/github/tayweid/econ0150/blob/main/parts/part-5-2/Exercise_5_2.ipynb"
          }
        ]
      },
      {
        "name": "Homework 5.2",
        "kind": "homework",
        "due": "Tuesday, Dec. 8 at 5PM",
        "date": "2026-12-08",
        "links": [
          {
            "label": "Homework",
            "file": "parts/part-5-2/HW_5_2.pdf"
          },
          {
            "label": "Notebook",
            "file": "https://colab.research.google.com/github/tayweid/econ0150/blob/main/parts/part-5-2/Homework_5_2.ipynb"
          }
        ]
      }
    ]
  },
  {
    "block": "5.3",
    "nav": "Numerical",
    "title": "Numerical Controls",
    "description": "Control for related variables.",
    "episode": {
      "name": "Numerical Controls",
      "description": "Adding numerical control variables",
      "video": "pW8vBVp2Q4I",
      "links": [
        {
          "label": "Interactive",
          "file": "parts/part-5-3/concept_5_3.html"
        }
      ]
    },
    "steps": [
      {
        "name": "Livestream 5.3",
        "kind": "livestream",
        "video": "w49fKn_3yLU"
      },
      {
        "name": "Exercise 5.3",
        "kind": "exercise",
        "sub": "Pittsburgh Housing Prices"
      },
      {
        "name": "Homework 5.3",
        "kind": "homework",
        "due": "Tuesday, Dec. 8 at 5PM",
        "date": "2026-12-08",
        "links": [
          {
            "label": "Homework",
            "file": "parts/part-5-3/HW_5_3.pdf"
          },
          {
            "label": "Notebook",
            "file": "https://colab.research.google.com/github/tayweid/econ0150/blob/main/parts/part-5-3/Homework_5_3.ipynb"
          }
        ]
      }
    ]
  },
  {
    "block": "5.4",
    "nav": "Causation",
    "title": "Causation, Controls, and Model Selection",
    "description": "Why controls matter, how to compare models, and how to choose the right one.",
    "episode": {
      "name": "Causation, Controls, and Model Selection",
      "description": "Causation vs. correlation, R² and F-tests, choosing the right model",
      "links": [
        {
          "label": "Slides",
          "file": "parts/part-5-4/concept_5_4.pdf"
        },
        {
          "label": "Interactive",
          "file": "parts/part-5-4/concept_5_4.html"
        }
      ]
    },
    "steps": [
      {
        "name": "Exercise 5.4",
        "kind": "exercise",
        "sub": "Model Comparison with the F-Test"
      },
      {
        "name": "Homework 5.4",
        "kind": "homework"
      }
    ]
  },
  {
    "block": "6.1",
    "nav": "Workflow",
    "title": "Economic Data Analysis",
    "description": "Design a complete analysis workflow from data import to final results.",
    "episode": {
      "name": "Analysis Pipeline",
      "description": "Comprehensive overview of data analysis workflow"
    },
    "steps": [
      {
        "name": "Exercise 6.1",
        "kind": "exercise"
      },
      {
        "name": "Homework 6.1",
        "kind": "homework"
      }
    ]
  },
  {
    "block": "6.2",
    "nav": "Communication",
    "title": "Communicating With Data",
    "description": "Communicate data analysis to an audience.",
    "episode": {
      "name": "Communication Methods",
      "description": "Best practices for communicating data with slides",
      "video": "2wjP1uoUSmU",
      "links": [
        {
          "label": "Slides",
          "file": "parts/part-6-2/concept_6_2.pdf",
          "icon": "fa-file-powerpoint-o"
        },
        {
          "label": "Example 1",
          "file": "parts/part-6-2/Examples_FALL_2024/03_Olga.pdf"
        },
        {
          "label": "Example 2",
          "file": "parts/part-6-2/Examples_FALL_2024/07_Caitlyn.pdf"
        },
        {
          "label": "Example 3",
          "file": "parts/part-6-2/Examples_FALL_2024/10_Devon.pdf"
        },
        {
          "label": "Example 4",
          "file": "parts/part-6-2/Examples_FALL_2024/23_Tony.pdf"
        }
      ]
    },
    "steps": [
      {
        "name": "Exercise 6.2",
        "kind": "exercise"
      },
      {
        "name": "Homework 6.2",
        "kind": "homework"
      }
    ]
  }
]

const skills = [
  [
    "Choose a bar chart",
    "Read category frequencies"
  ],
  [
    "Interpret a histogram",
    "Compare boxplots",
    "Describe variation"
  ],
  [
    "Plot change over time",
    "Compare trends"
  ],
  [
    "Identify the observation",
    "Summarize repeated observations"
  ],
  [
    "Reshape a panel",
    "Compare units across years"
  ],
  [
    "Read a scatterplot",
    "Describe a relationship"
  ],
  [
    "Compare group centers",
    "Compare group spread",
    "Interpret overlap"
  ],
  [
    "Compare slopes by group",
    "Explain a conditional relationship"
  ],
  [
    "Describe a distribution",
    "Calculate an expectation"
  ],
  [
    "Describe sampling variation",
    "Apply the central limit theorem"
  ],
  [
    "Construct an interval",
    "Interpret an interval"
  ],
  [
    "Estimate a mean",
    "Test a hypothesis"
  ],
  [
    "Interpret a slope",
    "Make a prediction"
  ],
  [
    "Identify the reference group",
    "Compare group means"
  ],
  [
    "Read a residual plot",
    "Check assumptions"
  ],
  [
    "Identify a trend",
    "Describe serial dependence"
  ],
  [
    "Read a group coefficient",
    "Compare fitted values"
  ],
  [
    "Estimate group slopes",
    "Interpret an interaction"
  ],
  [
    "Hold other factors fixed",
    "Compare estimates"
  ],
  [
    "Choose controls",
    "Evaluate a causal claim"
  ],
  [
    "Frame a question",
    "Choose a method"
  ],
  [
    "Design a figure",
    "Present a finding",
    "Explain a limitation"
  ]
]

const dates=[
 {d:'Sep 30',now:5,part:2,day:8},
 {d:'Oct 7',now:6,part:2,day:15},
 {d:'Oct 14',now:8,part:3,day:1},
 {d:'Oct 21',now:9,part:3,day:8},
 {d:'Oct 28',now:10,part:3,day:15}
]
const meetings=['','Sep 22','Oct 13','Nov 5','Nov 19']
const longDate=['','Tue, Sep 22','Tue, Oct 13','Thu, Nov 5','Thu, Nov 19']
const homework={
 2:[{date:'Oct 2',day:10,ids:[5]},{date:'Oct 9',day:17,ids:[6,7]}],
 3:[{date:'Oct 23',day:10,ids:[8,9]},{date:'Oct 30',day:17,ids:[10,11]}]
}
