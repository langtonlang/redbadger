# 🧭 Martian Robots (TDD in TypeScript)

This project is a solution to the **Red Badger Martian Robots Challenge**, implemented using **Test-Driven Development (TDD)** in **TypeScript** with **Jest** for testing.

---

## 🚀 Problem Summary

The surface of Mars is represented as a rectangular grid on which robots move according to instructions.  
Each robot has:
- A **position** (x, y)
- An **orientation** (N, S, E, W)
- A set of **commands**:  
  - `L` → turn left 90°  
  - `R` → turn right 90°  
  - `F` → move forward one grid point

If a robot moves off the grid, it is considered **lost**.  
A “scent” is left behind at the last safe position, preventing future robots from getting lost at the same spot.

---

## 🧩 Example Input

5 3
1 1 E
RFRFRFRF
3 2 N
FRRFLLFFRRFLL
0 3 W
LLFFFLFLFL

## Example output

1 1 E
3 3 N LOST
2 3 S

## ⚙️ Tech Stack

- **Language:** TypeScript  
- **Testing:** Jest + ts-jest  
- **Runtime:** Node.js  
- **Build Tool:** tsc (TypeScript Compiler)

### 1️⃣ Install dependencies
```bash
npm install

### Run Tests
```bash
npm test

TDD Approach

This project was developed using the Red-Green-Refactor methodology:

Red – Write a failing test for the next expected behavior.

Green – Implement just enough code to make it pass.

Refactor – Clean up and optimize without breaking existing tests.