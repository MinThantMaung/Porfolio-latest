## Why I went back to the basics

After a few years of working with React and TypeScript, I type `const` almost out of habit. But ask me why I can still change a user's name when I declared `user` with `const`, and I have to slow down a little.

So I started writing small examples and guessing the output before running them. The interesting ones are the ones I get wrong. A single change, like swapping `var` for `let`, can turn a perfectly good log statement into a `ReferenceError`.

## Variables and scope

### `var`, `let`, and `const`

I switch to `let` when I need to assign a new value later. Both `let` and `const` stay inside the block where I declare them, and I can't declare the same name twice in that block.

`var` behaves differently. If I declare it inside an `if` block, I can still read it elsewhere in the same function. I can even declare it again with `var`.

Back to that user's name. Here's the change that works.

```js
const user = { name: "Alex" };
user.name = "John";

console.log(user.name); // John
```

Here, `user` still points to the same object. Only its `name` changed. Watch what happens when I try to replace the whole object.

```js
const user = { name: "Alex" };
user = { name: "John" }; // TypeError
```

---

### Execution context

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

### Hoisting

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

---

### Temporal Dead Zone (TDZ)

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

### ReferenceError vs. TypeError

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

---

### Call stack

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

### Lexical scope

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

---

### Scope chain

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

---

### Variable shadowing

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

---

## Closures and function behavior

### Closures

When a function returns, its call comes off the stack. So how can a counter keep counting after the function that created it has finished?

```js
function createCounter() {
  let count = 0;

  return function () {
    count++;
    return count;
  };
}

const counter = createCounter();

console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3
```

The function I get back from `createCounter()` can still read and update the same `count` each time I call it. That function and its access to the surrounding variables form a closure.

#### Independent closures

```js
const counter1 = createCounter();
const counter2 = createCounter();

console.log(counter1()); // 1
console.log(counter1()); // 2
console.log(counter2()); // 1
console.log(counter1()); // 3
```

Each call creates a separate lexical environment, so the counters don't share their state.

#### Closures in loops

```js
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}
// 3, 3, 3

for (let j = 0; j < 3; j++) {
  setTimeout(() => console.log(j), 0);
}
// 0, 1, 2
```

With `var`, callbacks share the same binding. With `let`, the loop creates a separate binding for each iteration. The callbacks execute after the synchronous loop completes.

#### Where I use closures

In React, imagine clicking a button that logs `count` a second later. If I click again before the timer fires, the first callback still sees the count from the render that created it. When I want to increment the latest count, I use `setCount(previous => previous + 1)`.

---

### The `this` keyword

For regular functions, I need to look at how the function is called, rather than where it was defined, to determine `this`.

#### Default binding

```js
"use strict";

function greet() {
  return this;
}

console.log(greet()); // undefined
```

In non-strict ordinary functions, a plain call generally uses the global object instead. ES modules and class methods are strict by default.

#### Implicit binding

```js
const user = {
  name: "Alex",
  greet() {
    return this.name;
  }
};

console.log(user.greet()); // Alex
```

The object before the dot is the receiver of this call.

```js
const greet = user.greet;
// greet(); // TypeError in strict mode
```

Assigning the method to a variable doesn't preserve the receiver. This is implicit binding loss, which can also happen when passing methods as callbacks.

#### Explicit and new binding

```js
function greet() {
  return this.name;
}

console.log(greet.call({ name: "Alex" })); // Alex

function User(name) {
  this.name = name;
}

const user1 = new User("Alex");
console.log(user1.name); // Alex
```

Explicit binding lets me supply the receiver. With an ordinary constructor invoked using `new`, `this` refers to the newly created object.

For ordinary constructor-capable functions, my binding priority shortcut is:

1. `new` binding
2. Explicit binding (`call`, `apply`, `bind`)
3. Implicit binding (`object.method()`)
4. Default binding (`fn()`)

A bound function ignores later attempts to change its bound `this` with `call` or `apply`; construction with `new` is a special case.

---

### `call`, `apply`, and `bind`

```js
function introduce(city, country) {
  return `${this.name} lives in ${city}, ${country}`;
}

const user = { name: "Alex" };

introduce.call(user, "Tokyo", "Japan");
introduce.apply(user, ["Tokyo", "Japan"]);

const introduceUser = introduce.bind(user);
introduceUser("Tokyo", "Japan");
// All three return "Alex lives in Tokyo, Japan"
```

| Method | Executes immediately? | Arguments | Returns |
| --- | --- | --- | --- |
| `call` | Yes | Individual arguments | Function result |
| `apply` | Yes | Array-like object | Function result |
| `bind` | No | Individual arguments | Bound function |

`bind` can also pre-fill arguments (partial application).

```js
function multiply(a, b) {
  return a * b;
}

const double = multiply.bind(null, 2);
console.log(double(5)); // 10
```

---

### Arrow functions and lexical `this`

Arrow functions don't create their own `this` binding. They use `this` from the surrounding lexical environment.

```js
const user = {
  name: "Alex",
  greet() {
    const inner = () => this.name;
    return inner();
  }
};

console.log(user.greet()); // Alex
```

Here, the regular method receives `user` as `this`, and the arrow function inherits that value.

```js
const user = {
  name: "Alex",
  greet: () => this.name
};
```

This arrow function does not receive `user` as `this`. An object literal doesn't create a new `this` binding. The result of calling it depends on the enclosing environment; it may throw a TypeError, for example in a module.

| Feature | Ordinary function | Arrow function |
| --- | --- | --- |
| Own `this` binding | Yes | No |
| Own `arguments` | Yes | No |
| `call` / `apply` / `bind` can change `this` | Generally yes | No |
| Can be used with `new` | If constructor-capable | No |

---

## Objects, prototypes and inheritance

### Constructor functions and instances

```js
function User(name, age) {
  this.name = name;
  this.age = age;
}

const user1 = new User("Alex", 28);
const user2 = new User("John", 25);
```

`User` is the constructor. `user1` and `user2` are separate instances, each with its own `name` and `age` properties.

#### What `new` does

For an ordinary constructor function, my mental model is:

1. Create a new object.
2. Link its internal prototype to the constructor's `prototype` (when it is an object).
3. Execute the constructor with `this` set to that object.
4. Return the new object unless the constructor explicitly returns another object or function.

A simplified implementation:

```js
function myNew(Constructor, ...args) {
  const obj = Object.create(Constructor.prototype);
  const result = Constructor.apply(obj, args);

  if (result !== null &&
      (typeof result === "object" || typeof result === "function")) {
    return result;
  }

  return obj;
}
```

This is a learning example for ordinary constructor functions, not a complete replacement for `new`. It does not handle classes, `new.target`, or all prototype fallback rules.

---

### Prototypes and shared methods

The part that made prototypes click for me was comparing instance methods created inside a constructor with methods stored on its prototype.

```js
function User(name) {
  this.name = name;
  this.greet = function () {
    return `Hello, ${this.name}`;
  };
}

const a = new User("Alex");
const b = new User("John");
console.log(a.greet === b.greet); // false
```

Each instance receives a separate function object. Instead, I can put the method on the shared prototype.

```js
function User(name) {
  this.name = name;
}

User.prototype.greet = function () {
  return `Hello, ${this.name}`;
};

const a = new User("Alex");
const b = new User("John");

console.log(a.greet()); // Hello, Alex
console.log(b.greet()); // Hello, John
console.log(a.greet === b.greet); // true
```

```text
 a { name: "Alex" }      b { name: "John" }
          |                        |
          +------ User.prototype -+
                    greet()
                       |
                Object.prototype
                       |
                      null
```

#### `.prototype` vs. `[[Prototype]]` vs. `__proto__`

| Term | Meaning |
| --- | --- |
| `User.prototype` | Object used as the prototype of ordinary instances created with `new User()` |
| `[[Prototype]]` | Internal link from an object to its prototype |
| `__proto__` | Legacy accessor for the internal prototype |
| `Object.getPrototypeOf(obj)` | Recommended way to read an object's prototype |

```js
Object.getPrototypeOf(a) === User.prototype; // true
```

---

### Prototype chain and property lookup

```js
const parent = {
  name: "Parent",
  greet() {
    return this.name;
  }
};

const child = Object.create(parent);
child.name = "Child";

console.log(child.greet()); // Child
```

I initially found this example confusing. `greet` belongs to `parent`, but why does it return `Child`?

1. JavaScript searches for `greet` on `child`.
2. It doesn't find it, so it follows the prototype link to `parent`.
3. It finds the method and invokes it with `child` as the receiver.
4. `this.name` reads the child's own property.

`Object.create(parent)` creates a new object whose prototype is `parent`. It doesn't copy the parent properties.

```text
child -> parent -> Object.prototype -> null
```

#### Own properties vs. inherited properties

```js
Object.hasOwn(child, "name"); // true
Object.hasOwn(child, "greet"); // false
"greet" in child; // true
```

`Object.hasOwn()` checks only the object itself; `in` also checks its prototype chain.

#### Property shadowing

```js
console.log(child.name); // Child
console.log(parent.name); // Parent

delete child.name;
console.log(child.name); // Parent
```

The child's own property hides the inherited property without changing it. Deleting the own property allows lookup to continue along the chain.

#### Built-in prototypes

```js
const numbers = [1, 2, 3];

Object.getPrototypeOf(numbers) === Array.prototype; // true
Object.getPrototypeOf(Array.prototype) === Object.prototype; // true
```

This is why arrays can use methods like `map`, `filter`, and `reduce` even though those methods are not own properties of each array.

| Scope chain | Prototype chain |
| --- | --- |
| Resolves lexical identifiers | Resolves object properties |
| `console.log(name)` | `console.log(user.name)` |
| Follows enclosing lexical environments | Follows internal prototype links |
| Missing binding normally causes `ReferenceError` | Missing property returns `undefined` |

---

### Classes and inheritance

```js
class User {
  constructor(name) {
    this.name = name;
  }

  greet() {
    return `Hello, ${this.name}`;
  }
}

class Admin extends User {
  constructor(name) {
    super(name);
    this.role = "ADMIN";
  }

  greet() {
    return `${super.greet()}, you are an admin`;
  }
}

const admin = new Admin("Alex");
console.log(admin.greet()); // Hello, Alex, you are an admin
```

`extends` establishes inheritance. `super(name)` invokes the parent constructor and initializes `this` in the derived constructor. `super.greet()` invokes the parent method with the current receiver.

```text
admin -> Admin.prototype -> User.prototype -> Object.prototype -> null
```

Ordinary class methods are stored on the prototype. Classes use JavaScript's existing prototype-based inheritance, but also introduce specific rules such as strict mode, private fields and requiring `new` for construction.

```js
admin instanceof Admin; // true
admin instanceof User; // true
admin instanceof Object; // true
admin instanceof Array; // false
```

Normally, `instanceof` checks whether the constructor's `prototype` is in the object's prototype chain. Its behavior can also be customized with `Symbol.hasInstance`.

---

## Higher-order functions and array methods

### First-class functions, callbacks and higher-order functions

Functions are values in JavaScript. I can assign them to variables, pass them as arguments and return them from other functions.

```js
function add(a, b) {
  return a + b;
}

const operation = add; // Function reference
const result = add(10, 5); // Number: 15
```

A callback is a function passed to another function to be invoked by that function. A higher-order function accepts a function, returns a function, or both.

```js
function calculate(a, b, operation) {
  return operation(a, b);
}

console.log(calculate(10, 5, add)); // 15
console.log(calculate(10, 5, (a, b) => a * b)); // 50
```

The important distinction for me is that `calculate` decides when the callback runs, while the callback decides what operation to perform. A callback is not necessarily asynchronous.

---

### Implementing array methods from scratch

I use `map` all the time to render lists in React. Writing it myself took a little more thought. Which part of the loop belongs to `map`, and which part should I leave to the caller?

All examples below are simplified learning implementations for ordinary dense arrays, not specification-complete polyfills. Native methods have additional rules for sparse arrays, callback validation, array length changes and other edge cases.

#### `map` — transform every element

```js
const numbers = [10, 20, 30, 40];
const result = [];

for (let i = 0; i < numbers.length; i++) {
  result.push(numbers[i] * 2);
}
```

Replace `numbers[i] * 2` with a callback so the caller can decide the transformation.

```js
function myMap(array, callback) {
  const result = [];

  for (let i = 0; i < array.length; i++) {
    const currentValue = array[i];
    result.push(callback(currentValue, i, array));
  }

  return result;
}

myMap([10, 20, 30, 40], num => num * 2);
// [20, 40, 60, 80]
```

`map` collects the callback's return value, not necessarily the original element.

#### `filter` — keep matching elements

```js
function myFilter(array, callback) {
  const result = [];

  for (let i = 0; i < array.length; i++) {
    const currentValue = array[i];

    if (callback(currentValue, i, array)) {
      result.push(currentValue);
    }
  }

  return result;
}

myFilter([10, 20, 30, 40], num => num > 20);
// [30, 40]
```

`filter` uses the callback as a condition. When it returns a truthy value, the original element is added to the result.

```js
[1, 2, 3].map(num => num > 1); // [false, true, true]
[1, 2, 3].filter(num => num > 1); // [2, 3]
```

#### `reduce` — accumulate a result

This was the method I struggled with most when implementing it myself. The names `accumulator` and `currentValue` sounded more complicated than the actual logic.

```js
const numbers = [10, 20, 30, 40];
let total = 0;

for (let i = 0; i < numbers.length; i++) {
  total = total + numbers[i];
}
```

`total` is the accumulator; `numbers[i]` is the current value. Instead of hardcoding addition, I can let the caller supply the operation.

```js
function myReduce(array, callback, initialValue) {
  let accumulator = initialValue;

  for (let i = 0; i < array.length; i++) {
    const currentValue = array[i];
    accumulator = callback(accumulator, currentValue, i, array);
  }

  return accumulator;
}

myReduce([10, 20, 30, 40], (acc, current) => acc + current, 0);
// 100
```

| Iteration | Accumulator before | Current value | Callback return |
| --- | ---: | ---: | ---: |
| 1 | 0 | 10 | 10 |
| 2 | 10 | 20 | 30 |
| 3 | 30 | 30 | 60 |
| 4 | 60 | 40 | 100 |

The callback's return value becomes the next accumulator. The initial value is where accumulation starts.

An accumulator doesn't have to be a number. For example, counting users by role:

```js
const users = [
  { name: "Alex", role: "ADMIN" },
  { name: "John", role: "MANAGER" },
  { name: "Sam", role: "ADMIN" }
];

const counts = users.reduce((acc, user) => {
  acc[user.role] = (acc[user.role] ?? 0) + 1;
  return acc;
}, {});

console.log(counts); // { ADMIN: 2, MANAGER: 1 }
```

For native `reduce`, omitting the initial value uses the first present element and starts at the next present element. Reducing an empty array without an initial value throws a TypeError.

```js
[10, 20, 30].reduce((acc, n) => acc + n); // 60
[].reduce((acc, n) => acc + n, 0); // 0
// [].reduce((acc, n) => acc + n); // TypeError
```

My simplified `myReduce` requires an initial value; it does not implement that omission behavior.

#### `find` — return the first matching element

```js
function myFind(array, callback) {
  for (let i = 0; i < array.length; i++) {
    const currentValue = array[i];
    if (callback(currentValue, i, array)) {
      return currentValue;
    }
  }
  return undefined;
}

myFind([10, 20, 30, 40], num => num > 20); // 30
```

Unlike `filter`, `find` stops at the first match. It returns `undefined` if no match exists.

#### `some` — check whether at least one element matches

```js
function mySome(array, callback) {
  for (let i = 0; i < array.length; i++) {
    if (callback(array[i], i, array)) {
      return true;
    }
  }
  return false;
}

mySome([10, 20, 30], num => num > 20); // true
```

The pattern is similar to `find`, except I return a boolean rather than the element.

#### `every` — check whether all elements match

```js
function myEvery(array, callback) {
  for (let i = 0; i < array.length; i++) {
    if (!callback(array[i], i, array)) {
      return false;
    }
  }
  return true;
}

myEvery([10, 20, 30], num => num > 0); // true
```

`some` stops at the first success, while `every` stops at the first failure. This is short-circuiting.

```js
[].some(() => true); // false
[].every(() => false); // true
```

An empty array has no successful element for `some` and no failing element for `every`. The latter is called vacuous truth.

#### Comparing the methods

| Method | Return value | What happens to the callback result? | Early exit? |
| --- | --- | --- | --- |
| `map` | Array | Collect it | No |
| `filter` | Array | Use it to decide whether to keep the original item | No |
| `reduce` | Any value | Use it as the next accumulator | No |
| `find` | Element or `undefined` | Return first matching item | Yes |
| `some` | Boolean | Stop at first truthy result | Yes |
| `every` | Boolean | Stop at first falsy result | Yes |

All six have O(n) worst-case time complexity assuming constant-time callbacks. The short-circuiting methods can finish in O(1) in the best case. `map` and `filter` may allocate O(n) output space; `reduce` depends on what it accumulates.

---

### Implementing `map` and `filter` with `reduce`

Since `reduce` can build an array, I can express both operations using it.

```js
function mapWithReduce(array, callback) {
  return array.reduce((acc, current, index) => {
    acc.push(callback(current, index, array));
    return acc;
  }, []);
}

function filterWithReduce(array, callback) {
  return array.reduce((acc, current, index) => {
    if (callback(current, index, array)) {
      acc.push(current);
    }
    return acc;
  }, []);
}

mapWithReduce([1, 2, 3], n => n * 2); // [2, 4, 6]
filterWithReduce([1, 2, 3], n => n > 1); // [2, 3]
```

These demonstrate the shared pattern for dense arrays. `mapWithReduce` does not preserve holes in sparse arrays as native `map` does.

The line I keep coming back to is the one with `push`. When I double the numbers, I push the answer. When I filter them, I push the original number if it passes the test. That’s the difference I want to remember when I’m staring at a chain of array methods in a React component.

Next I want to try mixing promises and `setTimeout` and see which callback runs first.
