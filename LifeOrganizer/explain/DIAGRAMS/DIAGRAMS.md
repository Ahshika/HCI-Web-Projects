# Diagrams — Life Organizer

The diagrams use **Mermaid**, which GitHub and VS Code (with a Markdown preview extension) draw automatically.

## 1. File relationships

```mermaid
flowchart LR
    HTML[index.html<br/>structure] -->|link| CSS[style.css<br/>appearance]
    HTML -->|script| JS[script.js<br/>behavior]
    JS -->|reads / changes elements| HTML
    JS -->|adds CSS classes| CSS
    JS <-->|JSON text| LS[(LocalStorage<br/>tasks, goals)]
```

## 2. Architecture: state → render

```mermaid
flowchart TD
    U[User action] --> L[Logic function<br/>addTask / toggleTask / deleteTask<br/>addGoal / toggleGoal / deleteGoal]
    L --> A[(tasks / goals arrays)]
    A --> S[saveData]
    S --> LS[(LocalStorage)]
    A --> R[Render functions<br/>renderTasks / renderGoals / updateDashboard]
    R --> P[Page updated]
    L --> T[showMessage toast]
```

## 3. Adding a task

```mermaid
sequenceDiagram
    actor User
    participant Form as Task form
    participant JS as addTask()
    participant Data as tasks array
    participant LS as LocalStorage
    participant Page
    User->>Form: types and presses "Add Task"
    Form->>JS: submit event (preventDefault)
    JS->>JS: trim and validate title and date
    alt invalid
        JS->>Page: red errors + focus first wrong field + error toast
    else valid
        JS->>Data: push new task (createId)
        JS->>LS: saveData()
        JS->>Page: renderTasks() + updateDashboard()
        JS->>Page: toast "Task added"
    end
```

## 4. Start-up

```mermaid
flowchart TD
    A[Browser loads index.html] --> B[style.css applied]
    B --> C[script.js runs]
    C --> D[loadData tasks and goals]
    D --> E[attach event listeners]
    E --> F[showWelcome]
    F --> G[renderTasks]
    G --> H[renderGoals]
    H --> I[updateDashboard]
    I --> J[wait for user]
```

## 5. Task life cycle

```mermaid
stateDiagram-v2
    [*] --> Pending: addTask
    Pending --> Completed: Complete
    Completed --> Pending: Undo
    Pending --> [*]: Delete (confirmed)
    Completed --> [*]: Delete (confirmed)
```
