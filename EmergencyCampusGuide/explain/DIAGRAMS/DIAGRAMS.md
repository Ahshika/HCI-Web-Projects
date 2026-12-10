# Diagrams — Emergency Campus Guide

## 1. One data source, many views

```mermaid
flowchart LR
    L[(locations)] --> H[Home: important locations]
    L --> C[Locations: cards + search]
    L --> M[Map: markers]
    L --> D[Map: details panel]
    E[(emergencies)] --> G[Emergency cards + guide]
    G -- mapId --> D
    K[(contacts)] --> HC[Home: contacts with tel: links]
```

## 2. Emergency path

```mermaid
sequenceDiagram
    actor Student
    participant Header as Emergency button
    participant Page as Emergency page
    participant Guide as showGuide(id)
    participant Map as showOnMap(id)
    Student->>Header: tap (from any page)
    Header->>Page: showSection("emergency")
    Note over Page: Call 123 / 180 / 122 visible immediately
    Student->>Page: tap "Fire Emergency"
    Page->>Guide: showGuide("fire")
    Guide-->>Student: numbered steps + "Call Fire 180" + map button (focused)
    Student->>Guide: "Show Emergency Assembly Point on map"
    Guide->>Map: showOnMap("assembly")
    Map-->>Student: map with the assembly point selected
```

## 3. Campus map layout (percent coordinates)

```mermaid
flowchart TB
    subgraph Top[Top row: y 8–38 %]
      A[A · Engineering] --- B[B · Computer Science] --- C[C · Business]
    end
    R[Road: y 42 %]
    subgraph Mid[Middle row: y 50–74 %]
      D[D · Library] --- F[F · Student Services<br/>Student Affairs + Medical Unit] --- E[E · Cafeteria]
    end
    subgraph Bottom[Bottom: y 78–97 %]
      S[Main Square<br/>Assembly Point] --- G[Main Gate<br/>Security Office] --- P[Parking]
    end
    Top --- R --- Mid --- Bottom
```

## 4. `isOpenNow(location)`

```mermaid
flowchart TD
    A[location] --> B{alwaysOpen?}
    B -- yes --> O[Open now]
    B -- no --> C{today in days?}
    C -- no --> X[Closed now]
    C -- yes --> D{open ≤ current hour < close?}
    D -- yes --> O
    D -- no --> X
```
