# Diagrams — Habit Tracker

## 1. Stored facts → calculated views

```mermaid
flowchart LR
    H[(habits:<br/>frequency, createdOn,<br/>completions)] --> S[isScheduled / isDone]
    S --> ST[getStreak]
    S --> D[Today: done / remaining / %]
    S --> W[7-day chart + weekly %]
    S --> DOT[7 dots per card]
    ST --> C[streak on cards + best streak]
```

## 2. Streak algorithm

```mermaid
flowchart TD
    A[n = 0 today] --> B{date before createdOn?}
    B -- yes --> END[stop]
    B -- no --> C{scheduled that day?}
    C -- no --> NEXT[n + 1]
    C -- yes --> D{done?}
    D -- yes --> INC[streak + 1] --> NEXT
    D -- no --> E{n = 0 today?}
    E -- yes --> NEXT
    E -- no --> END
    NEXT --> F{n < 366?}
    F -- yes --> B
    F -- no --> END
```

## 3. Marking today

```mermaid
sequenceDiagram
    actor User
    participant Btn as Mark as done
    participant JS as toggleToday(id)
    participant LS as LocalStorage
    User->>Btn: tap
    Btn->>JS: click
    JS->>JS: scheduled today? (else stop)
    alt already done
        JS->>JS: remove today from completions
    else not done
        JS->>JS: add today to completions
    end
    JS->>LS: saveHabits()
    JS->>JS: refreshAll()
    JS-->>User: focus same button, pop animation, toast
```

## 4. Dot for one day

```mermaid
flowchart TD
    A[day] --> B{before createdOn?}
    B -- yes --> N[dotted empty: not tracked]
    B -- no --> C{scheduled?}
    C -- no --> R["– gray: rest day"]
    C -- yes --> D{done?}
    D -- yes --> OK["✓ green: done"]
    D -- no --> T{today?}
    T -- yes --> P["• dashed: not done yet"]
    T -- no --> M["✕ red: missed"]
```
