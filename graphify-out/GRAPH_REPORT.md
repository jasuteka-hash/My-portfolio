# Graph Report - My-portfolio  (2026-12-30)

## Corpus Check
- Corpus is ~992 words - fits in a single context window. You may not need a graph.

## Summary
- 23 nodes · 43 edges · 4 communities
- Extraction: 93% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 3 edges (avg confidence: 0.72)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- App / lucide-react icons
- Menu Section / 伝統と革新の調和
- Navbar / handleScroll
- Philosophy Section / Space / Reservation Section

## God Nodes (most connected - your core abstractions)
1. `Navbar` - 9 edges
2. `App` - 8 edges
3. `Philosophy Section` - 7 edges
4. `Menu Section` - 7 edges
5. `lucide-react icons` - 6 edges
6. `茶寮 翠葉` - 6 edges
7. `navLinks` - 5 edges
8. `Space / Reservation Section` - 5 edges
9. `Online Shop Section` - 4 edges
10. `SectionHeading` - 3 edges

## Surprising Connections (you probably didn't know these)
- `App` --implements--> `Menu Section`  [EXTRACTED]
  README.md → README.md  _Bridges community 0 → community 1_
- `App` --calls--> `Navbar`  [EXTRACTED]
  README.md → README.md  _Bridges community 0 → community 2_
- `App` --implements--> `Philosophy Section`  [EXTRACTED]
  README.md → README.md  _Bridges community 0 → community 3_
- `Navbar` --references--> `茶席のご予約`  [EXTRACTED]
  README.md → README.md  _Bridges community 2 → community 3_
- `Menu Section` --calls--> `SectionHeading`  [EXTRACTED]
  README.md → README.md  _Bridges community 3 → community 1_

## Import Cycles
- None detected.

## Communities (4 total, 0 thin omitted)

### Community 0 - "App / lucide-react icons"
Cohesion: 0.39
Nodes (7): App, Footer, Hero Section, lucide-react icons, navLinks, 茶寮 翠葉, Online Shop Section

### Community 1 - "Menu Section / 伝統と革新の調和"
Cohesion: 0.50
Nodes (4): 抹茶アフォガート, 極み抹茶「千代の昔」, Menu Section, 季節の主菓子セット

### Community 2 - "Navbar / handleScroll"
Cohesion: 0.50
Nodes (5): handleScroll, isMenuOpen state, isScrolled state, Navbar, React

### Community 3 - "Philosophy Section / Space / Reservation Section"
Cohesion: 0.50
Nodes (4): Philosophy Section, 茶席のご予約, SectionHeading, Space / Reservation Section

## Knowledge Gaps
- **3 isolated node(s):** `isMenuOpen state`, `React`, `季節の主菓子セット`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 3 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Navbar` connect `Navbar / handleScroll` to `App / lucide-react icons`, `Philosophy Section / Space / Reservation Section`?**
  _High betweenness centrality (0.375) - this node is a cross-community bridge._
- **What connects `isMenuOpen state`, `React`, `季節の主菓子セット` to the rest of the system?**
  _3 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Why does `Menu Section` connect `Menu Section / 伝統と革新の調和` to `App / lucide-react icons`, `Philosophy Section / Space / Reservation Section`?**
  _High betweenness centrality (0.244) - this node is a cross-community bridge._
- **Why does `App` connect `App / lucide-react icons` to `Menu Section / 伝統と革新の調和`, `Navbar / handleScroll`, `Philosophy Section / Space / Reservation Section`?**
  _High betweenness centrality (0.221) - this node is a cross-community bridge._