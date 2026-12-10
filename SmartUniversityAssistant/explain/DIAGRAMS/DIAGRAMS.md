# Diagrams — Smart University Assistant

(Mermaid diagrams; GitHub and VS Code's Markdown preview draw them.)

## 1. Data model

```mermaid
erDiagram
    SUBJECT ||--o{ LECTURE : "has"
    SUBJECT ||--o{ EXAM : "has"
    SUBJECT ||--o{ ASSIGNMENT : "has"
    SUBJECT { number id string name string instructor string info }
    LECTURE { number id number subjectId string day string start string end string location }
    EXAM { number id number subjectId string date string location }
    ASSIGNMENT { number id string title number subjectId string deadline boolean completed }
    PROFILE { string name string semester }
```

## 2. State → render

```mermaid
flowchart TD
    U[User action] --> F[Logic function<br/>saveSubject / addLecture / addExam<br/>addAssignment / delete... / toggleAssignment]
    F --> D[(subjects, lectures,<br/>exams, assignments, profile)]
    D --> S[saveData] --> LS[(LocalStorage)]
    D --> R[refreshAll]
    R --> R1[updateSubjectSelects]
    R --> R2[renderSubjects]
    R --> R3[renderSchedule]
    R --> R4[renderExams]
    R --> R5[renderAssignments]
    R --> R6[updateDashboard]
```

## 3. Adding a lecture (validation order)

```mermaid
flowchart TD
    A[Submit lecture form] --> B{Any subjects?}
    B -- no --> X1[Toast: add a subject first]
    B -- yes --> C{Start and end filled?}
    C -- no --> X2[Error under the empty time]
    C -- yes --> D{End after start?}
    D -- no --> X3[Error: end must be after start]
    D -- yes --> E{Location filled?}
    E -- no --> X4[Error: enter the location]
    E -- yes --> F{Overlaps another lecture that day?}
    F -- yes --> X5[Error naming the other lecture]
    F -- no --> G[Save, refreshAll, toast]
```

## 4. Deleting a subject (cascade)

```mermaid
sequenceDiagram
    actor User
    participant JS as deleteSubject()
    participant Data
    User->>JS: click Delete on a subject card
    JS->>Data: count linked lectures, exams, assignments
    JS->>User: confirm("... 3 item(s) will also be deleted")
    alt OK
        JS->>Data: remove subject + linked items
        JS->>Data: saveData()
        JS->>User: refreshAll + toast
    else Cancel
        JS-->>User: nothing changes
    end
```

## 5. Subject form modes

```mermaid
stateDiagram-v2
    [*] --> AddMode
    AddMode --> EditMode: click Edit on a card
    EditMode --> AddMode: Save Changes (valid)
    EditMode --> AddMode: Cancel Editing
    EditMode --> AddMode: the edited subject is deleted
```
