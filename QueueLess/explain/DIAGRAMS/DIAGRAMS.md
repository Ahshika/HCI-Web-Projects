# Diagrams — QueueLess

## 1. Ticket life cycle

```mermaid
stateDiagram-v2
    [*] --> waiting: takeNumber()
    waiting --> serving: callNext() and first in line
    serving --> done: callNext() for the next person
    waiting --> cancelled: cancelTicket()
    done --> [*]
    cancelled --> [*]
```

## 2. Taking a number

```mermaid
sequenceDiagram
    actor Student
    participant Form
    participant JS as takeNumber()
    participant Q as tickets / lastNumbers
    participant LS as LocalStorage
    Student->>Form: name + service
    Form->>JS: updateWaitPreview() shows expected wait
    Student->>Form: Get My Queue Number
    Form->>JS: submit
    JS->>JS: validate (name, service, duplicate)
    JS->>Q: lastNumbers[service]++, push ticket "S-004"
    JS->>LS: saveQueue()
    JS-->>Student: refreshAll + toast + scroll to ticket
```

## 3. Calling the next person

```mermaid
flowchart TD
    A[Call Next: service] --> B{someone serving?}
    B -- yes --> C[mark them done]
    B -- no --> D
    C --> D{anyone waiting?}
    D -- no --> E[toast: nobody waiting]
    D -- yes --> F[first waiting -> serving<br/>lastCalledId = it]
    F --> G[save + refreshAll + flash]
    G --> H{is it my ticket?}
    H -- yes --> I[toast: it's YOUR turn]
    H -- no --> J[toast: now serving ...]
```

## 4. Estimated wait

```mermaid
flowchart LR
    A[people waiting ahead] --> C[+ 1 if someone at the counter]
    C --> D[x average minutes of the service]
    D --> E[formatMinutes: No wait / ~N min / ~H h M min]
```
