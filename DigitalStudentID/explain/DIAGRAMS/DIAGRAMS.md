# Diagrams — Digital Student ID

## 1. Saved profile vs. form draft

```mermaid
flowchart LR
    LS[(LocalStorage: student)] -- loadStudent --> S[student object]
    S -- renderStudent --> V[Card front/back, dashboard,<br/>details lists, photos, QR]
    S -- fillForm --> F[Form fields + formPhoto]
    F -- edit --> D{hasUnsavedChanges = true}
    F -- Save valid --> S
    S -- saveStudent --> LS
    F -- Undo --> S2[fillForm from student]
```

## 2. Card structure and flip

```mermaid
flowchart TD
    Stage[.card-stage<br/>perspective] --> Card[button.id-card]
    Card --> Inner[.id-card-inner<br/>preserve-3d]
    Inner --> Front[.id-front<br/>backface hidden]
    Inner --> Back[.id-back<br/>rotateY 180°, backface hidden]
    Click[click card / Flip button] --> Toggle[toggle class 'flipped']
    Toggle --> Rotate[.flipped .id-card-inner → rotateY 180°]
```

## 3. Saving the profile

```mermaid
sequenceDiagram
    actor Student
    participant Form
    participant JS as saveProfile()
    participant LS as LocalStorage
    Student->>Form: Save Changes
    Form->>JS: submit
    JS->>JS: validate 5 fields
    alt invalid
        JS-->>Student: errors + focus + toast
    else valid
        JS->>JS: backup = copyStudent(student); update student
        JS->>LS: saveStudent()
        alt save failed
            JS->>JS: student = backup
            JS-->>Student: "photo too large" error
        else saved
            JS-->>Student: renderStudent() + toast
        end
    end
```

## 4. QR-style pattern

```mermaid
flowchart TD
    ID[student ID digits] --> Seed[seed = seed × 31 + digit, mod 100000]
    Seed --> Loop[for each of 21 × 21 cells]
    Loop --> Q{in a corner finder square?}
    Q -- yes --> F[dark if border or 3×3 center]
    Q -- no --> M["dark if (row×17 + col×31 + seed + row×col×7) mod 11 < 5"]
```
