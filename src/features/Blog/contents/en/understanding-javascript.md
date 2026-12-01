## Why I'm revisiting JavaScript

I've been using JavaScript for a few years, mostly with React and TypeScript. Recently, I realized that being able to build something doesn't necessarily mean I understand how it works underneath.

I'm going back to the fundamentals and keeping my notes here as I learn. I want this to be something I can revisit whenever I forget a concept, rather than a complete JavaScript tutorial.

### In this journal

- 01 — `var`, `let`, and `const`
- 02 — Execution context
- 03 — Hoisting
- 04 — Temporal Dead Zone (TDZ)
- 05 — ReferenceError vs. TypeError
- 06 — Call stack
- 07 — Lexical scope
- 08 — Scope chain
- 09 — Variable shadowing

---

## Day 1 — JavaScript fundamentals

### 01. `var`, `let`, and `const`

I already use `let` and `const` in my daily work, but I wanted to understand what actually happens when JavaScript creates these variables.

#### `var` — The old way

- **Scope:** Function-scoped
- **Redeclaration:** Allowed
- **Reassignment:** Allowed
- **Hoisted:** Yes
- **Initial value:** `undefined`

#### `let` — When values need to change

- **Scope:** Block-scoped
- **Redeclaration:** Not allowed in the same scope
- **Reassignment:** Allowed
- **Hoisted:** Yes
- **Initial state:** Uninitialized (TDZ)

#### `const` — My default choice

- **Scope:** Block-scoped
- **Redeclaration:** Not allowed in the same scope
- **Reassignment:** Not allowed
- **Hoisted:** Yes
- **Initial state:** Uninitialized (TDZ)

> **Remember**
>
> `const` prevents reassignment, not object mutation.

```js
const user = { name: "Alex" };
user.name = "John";

console.log(user.name); // John
```

Changing a property is fine. Assigning a completely new object to the same binding is not.

```js
const user = { name: "Alex" };
user = { name: "John" }; // TypeError
```

> **My takeaway**
>
> `const` doesn't mean the value is immutable. It means I cannot reassign the binding.

---

### 02. Execution context

An execution context is the environment JavaScript uses to execute code. For now, I'm focusing on two types:

- Global Execution Context (GEC): the context for the global script.
- Function Execution Context (FEC): a new context created for each function call.

```js
const x = 10;

function add(a, b) {
  const result = a + b;
  return result;
}

const total = add(5, x);
console.log(total); // 15
```

**My mental model**

1. JavaScript starts executing the global script.
2. Calling `add(5, x)` creates a function execution context.
3. The function can access its parameters, local variables and surrounding lexical environment.
4. The function returns `15`, and its active context is removed from the call stack.

#### Creation phase vs. execution phase

I'm using these two conceptual phases to understand how bindings are prepared and how statements execute.

```js
var number = 10;

function greet() {
  console.log("Hello");
}

greet();
```

| Creation phase | Execution phase |
| --- | --- |
| `number` is initialized with `undefined` | `number` receives `10` |
| `greet` is initialized with its function object | `greet()` is called |

The important distinction for me is that creating a binding and assigning a value to it are not necessarily the same thing.

---

### 03. Hoisting

I used to think of hoisting as JavaScript moving declarations to the top of the file. That's a useful shortcut, but it isn't what literally happens.

Declarations are processed when JavaScript prepares the relevant execution environment.

```js
console.log(value); // undefined
var value = 100;
```

The binding already exists and is initialized with `undefined` before the assignment executes.

```js
console.log(value); // ReferenceError
let value = 100;
```

With `let`, the binding also exists, but it remains uninitialized until the declaration is evaluated. The same applies to `const`.

#### Function declarations vs. function expressions

```js
sayHello(); // Hello!

function sayHello() {
  console.log("Hello!");
}
```

Function declarations are initialized with their function objects before the surrounding statements execute.

```js
sayHello(); // TypeError

var sayHello = function () {
  console.log("Hello!");
};
```

Here, `sayHello` is still `undefined` when I try to call it.

> **Note to myself**
>
> the difference is not simply whether something is hoisted. I need to consider when its binding is initialized and what value it holds.

---

### 04. Temporal Dead Zone (TDZ)

The TDZ is the period between entering a scope and initializing a lexical binding declared with `let` or `const`.

```js
{
  console.log(message); // ReferenceError
  let message = "Hello";
}
```

An example I want to remember:

```js
let name = "Outside";

{
  console.log(name); // ReferenceError
  let name = "Inside";
}
```

JavaScript finds the inner `name` binding first. Even though it is uninitialized, JavaScript doesn't skip it and use the outer variable.

This is where TDZ, scope and shadowing start to connect for me.

---

### 05. ReferenceError vs. TypeError

I usually fix these errors when I encounter them, but I want to understand the reason behind each one.

#### ReferenceError

```js
console.log(username); // ReferenceError, if not declared
```

```js
console.log(age); // ReferenceError
let age = 25;
```

In the first example, the reference cannot be resolved. In the second, the binding exists but is still in the TDZ.

#### TypeError

```js
const number = 10;
number(); // TypeError
```

```js
const country = "Japan";
country = "Myanmar"; // TypeError
```

**My shortcut for remembering the difference**

| Error | Meaning |
| --- | --- |
| `ReferenceError` | Reference is unavailable or uninitialized |
| `TypeError` | Operation is invalid for the value or binding |

These are simplified explanations, but useful for the examples above.

---

### 06. Call stack

The call stack manages active execution contexts. It follows LIFO (Last In, First Out), like a stack of plates.

```js
function first() {
  console.log("A");
  second();
  console.log("B");
}

function second() {
  console.log("C");
}

first();
```

**Output**

```text
A
C
B
```

While `second()` is running:

```text
┌──────────────────┐
│ second()         │ ← top
├──────────────────┤
│ first()          │
├──────────────────┤
│ Global Context   │
└──────────────────┘
```

After `second()` returns:

```text
┌──────────────────┐
│ first()          │ ← top
├──────────────────┤
│ Global Context   │
└──────────────────┘
```

`first()` resumes from where it stopped and prints `B`.

#### Stack overflow

```js
function repeat() {
  repeat();
}

repeat();
```

Without a stopping condition, the function keeps adding execution contexts until the runtime's stack limit is reached.

```text
RangeError: Maximum call stack size exceeded
```

This is why recursive functions generally need a base case.

---

### 07. Lexical scope

A function's accessible variables depend on where it is defined, not where it is called.

```js
const message = "Global";

function outer() {
  const message = "Outer";

  function inner() {
    console.log(message);
  }

  inner();
}

outer(); // Outer
```

Another example makes the distinction clearer:

```js
const value = 100;

function printValue() {
  console.log(value);
}

function anotherFunction() {
  const value = 200;
  printValue();
}

anotherFunction(); // 100
```

`printValue()` is called inside `anotherFunction()`, but it was defined in the global lexical environment. That's why it accesses `100`, not `200`.

> **Remember**
>
> Where a function is defined matters more than where it is called when resolving lexical variables.

---

### 08. Scope chain

JavaScript searches for a variable in the current lexical environment first, then moves outward through the surrounding environments.

```js
const a = 10;

function outer() {
  const b = 20;

  function inner() {
    const c = 30;
    console.log(c, b, a);
  }

  inner();
}

outer(); // 30 20 10
```

```text
Inner scope (c = 30)
       ↓
Outer scope (b = 20)
       ↓
Global scope (a = 10)
```

If JavaScript cannot find the reference anywhere in the accessible scope chain, it throws a `ReferenceError`.

> **Important**
>
> searching stops at the first matching binding, even if its value is `undefined` or it is still uninitialized.

---

### 09. Variable shadowing

Shadowing happens when an inner scope declares a variable with the same name as a variable in an outer scope.

```js
const value = 10;

function example() {
  const value = 20;
  console.log(value);
}

example(); // 20
console.log(value); // 10
```

The inner variable doesn't modify the outer one. It only shadows it within the function.

#### Shadowing with `var`

```js
const value = 10;

function example() {
  console.log(value); // undefined
  var value = 20;
}

example();
```

The local `var` binding is initialized with `undefined` before the function body executes. JavaScript finds that binding instead of the global `value`.

#### Shadowing with `let`

```js
const value = 10;

function example() {
  console.log(value); // ReferenceError
  let value = 20;
}

example();
```

The local binding exists but is still in the TDZ.

These examples are useful because they combine execution context, hoisting, TDZ, scope chain and shadowing in just a few lines of code.

---

## Notes to remember

- Creating a binding is different from initializing it.
- `undefined` and uninitialized are not the same thing.
- `const` prevents reassignment, not mutation.
- The call stack tracks active execution contexts.
- Lexical scope depends on where code is defined.
- The scope chain stops at the nearest matching binding.

My biggest takeaway today is that these concepts aren't separate rules to memorize. They're connected parts of how JavaScript executes code. When I revisit an example, I want to trace what happens rather than just remember the output.

---

*Last updated: December 1, 2026. I'll keep adding to these notes as I learn.*
