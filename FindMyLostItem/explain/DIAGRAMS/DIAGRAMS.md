# Diagrams — Find My Lost Item

## 1. Components

```mermaid
flowchart LR
    subgraph Page[index.html]
      Home[Home] --- Browse[Browse]
      Lost[Report Lost] --- Found[Report Found]
      Dialog[Details dialog]
    end
    JS[script.js] --> Page
    JS <--> LS[(LocalStorage: items)]
    CSS[style.css] --> Page
```

## 2. Reporting an item

```mermaid
sequenceDiagram
    actor Student
    participant Form
    participant JS as submitReport(type)
    participant Img as handleImage(type)
    participant LS as LocalStorage
    Student->>Form: chooses a photo (optional)
    Form->>Img: change event
    Img->>Img: check type and size, resize to 600 px
    Img-->>Form: preview
    Student->>Form: Submit
    Form->>JS: submit (preventDefault)
    JS->>JS: validate 6 fields
    alt errors
        JS-->>Student: red messages + focus + toast
    else valid
        JS->>JS: items.push(newItem)
        JS->>LS: saveItems()
        alt storage full
            JS->>JS: items.pop()
            JS-->>Student: "Storage is full" error
        else saved
            JS-->>Student: Browse page + toast
        end
    end
```

## 3. Item status

```mermaid
stateDiagram-v2
    [*] --> Lost: reported as lost
    [*] --> Found: reported as found
    Lost --> Found
    Found --> Lost
    Lost --> Returned
    Found --> Returned
    Returned --> Lost
    Returned --> Found
```

## 4. Filtering logic (`matchesFilters`)

```mermaid
flowchart TD
    A[item] --> B{search empty or name contains search?}
    B -- no --> X[hide]
    B -- yes --> C{status filter all or equal?}
    C -- no --> X
    C -- yes --> D{category filter all or equal?}
    D -- no --> X
    D -- yes --> E{location filter all or equal?}
    E -- no --> X
    E -- yes --> S[show card]
```
