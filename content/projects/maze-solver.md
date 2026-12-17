---
id: 4
title: "AI Search Algorithms — Maze Solver"
description: "Compare eight graph search strategies on the original coursework grid. Change the endpoints and watch the frontier advance."
techStack: ["C","Graph search","Heuristics"]
link: /projects/maze-solver
featured: true
github: https://github.com/erenhasankasap/Introduction-to-Artificial-Intelligence-Course-Project
---

## The original C project

Our Introduction to Artificial Intelligence coursework at Yıldız Technical University uses a supplied search framework. The group implemented the maze representation, transitions and Manhattan heuristic in SpecificToProblem.c. Each legal move costs one step. The browser version uses the 20 × 20 interior of the first maze.

## How the frontier changes

Breadth-First Search takes the oldest entry. Uniform-Cost Search chooses the smallest path cost g, so with unit costs they agree. Depth-First Search takes the newest entry. Depth-Limited Search bounds that descent, and Iterative Deepening Search repeats it with successively larger bounds.

Greedy Best-First Search minimizes Manhattan distance h = |Δrow| + |Δcolumn|. A* minimizes g + h. Generalized A* uses (1 − α)g + αh. At α = 0.5 the ordering matches A*. Higher values favor proximity to the goal and can sacrifice optimality.

## Interpreting the counts

The TypeScript implementation counts an expansion when it examines a cell’s neighbors. It excludes the goal and depth cutoffs, counts repeats across iterations and prunes deeper revisits in bounded searches. The course report counts generated nodes. Tie breaking and repeated-state handling can also change the search trace.
