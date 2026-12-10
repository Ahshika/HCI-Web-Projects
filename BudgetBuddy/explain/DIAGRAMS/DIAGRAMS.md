# Diagrams — Budget Buddy

## 1. State → render

```mermaid
flowchart TD
    B[(budget)] --> RD[renderDashboard]
    E[(expenses)] --> RD
    E --> RL[renderExpenseList]
    RD --> C[cards]
    RD --> P[renderProgress: bar + warning]
    RD --> CB[renderCategoryBars]
    RL --> L[list + summary]
    B --> UB[updateBudgetForm]
```

## 2. Adding an expense

```mermaid
flowchart TD
    A[Submit expense form] --> V{All fields valid?}
    V -- no --> X[Show errors, focus first one]
    V -- yes --> O{Budget set and amount > remaining?}
    O -- no --> S[Push, save, refresh, toast]
    O -- yes --> Q{User confirms going over budget?}
    Q -- Cancel --> N[Nothing added]
    Q -- OK --> S
    S --> K[Keep date, clear the rest, focus name]
```

## 3. Warning levels

```mermaid
flowchart LR
    Z[budget = 0] --> I[👋 Set your budget]
    A[under 70 %] --> G[✅ On track - green]
    B[70 - 89 %] --> O[⚠️ Careful - orange]
    C[90 - 99 %] --> R1[🚨 Warning - red]
    D[100 % or more] --> R2[⛔ Over budget - red]
```

## 4. Money values

```mermaid
flowchart LR
    T["typed text '12.50'"] --> CHK{number > 0, ≤ 1,000,000,<br/>≤ 2 decimals?}
    CHK -- yes --> N[Number 12.5]
    N --> R[roundMoney]
    R --> S[(saved)]
    S --> SUM[sum + roundMoney]
    SUM --> F[formatMoney → '12.50 EGP']
```
