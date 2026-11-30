## Why I'm learning JavaScript again

Hey everyone!

I've been working as a software engineer for a few years now, and JavaScript has become a big part of my daily work, especially when building applications with React and TypeScript.

But recently, I started asking myself a question.

Do I actually understand JavaScript, or do I just know how to use it?

I can build components, manage application state, integrate APIs, and develop full-stack applications. However, when someone asks me to explain how JavaScript executes code behind the scenes, I sometimes struggle to explain it clearly.

Knowing how to write code and understanding how that code works are two different things.

So, as part of my preparation for mid-level software engineering interviews, I've decided to revisit JavaScript from the fundamentals.

I also wanted to document my learning journey here. Not because I've mastered JavaScript, but because I want to become better at it.

This article will probably grow as I continue learning.

For now, let's start with what I've learned so far.

## Day 1 — Going back to the fundamentals

I started with some topics that might seem basic to experienced JavaScript developers.

- var, let, and const
- Execution context
- Hoisting
- Temporal Dead Zone
- ReferenceError and TypeError
- Call stack
- Lexical scope
- Scope chain
- Variable shadowing

At first glance, these topics look simple.

But when I started answering questions without running the code, I realized there were still gaps in my understanding.

Let's go through them together.

## 1. Understanding var, let, and const

If you've written JavaScript before, you've probably used all three of these keywords.

```js
var name = "Alex";
let age = 25;
const country = "Japan";
```

I already knew that `let` allows reassignment and `const` doesn't.

But there's more to it than that.

| Feature | var | let | const |
| --- | --- | --- | --- |
| Scope | Function | Block | Block |
| Redeclaration in the same scope | Yes | No | No |
| Reassignment | Yes | Yes | No |
| Hoisted | Yes | Yes | Yes |
| Initial state before declaration executes | undefined | Uninitialized | Uninitialized |

The last two rows are where things get interesting.

I used to think that understanding variables was mainly about knowing when to use `let` and `const`.

But understanding how JavaScript creates and initializes those variables is equally important.

### Does const make an object immutable?

Here's a question that caught me during practice.

```js
const user = {
  name: "Alex",
};

user.name = "John";

console.log(user.name);
```

What do you think the output will be?

The answer is:

```text
John
```

Even though we declared `user` using `const`, we can still modify its properties.

Why?

Because `const` prevents reassignment of the variable itself. It doesn't make the object immutable.

However, this won't work:

```js
const user = {
  name: "Alex",
};

user = {
  name: "John",
};
```

JavaScript throws a `TypeError`.

This was a good reminder for me that knowing the general rule isn't always enough. We also need to understand exactly what the rule applies to.

## 2. Execution context

This is where I started looking deeper into how JavaScript works.

Whenever JavaScript executes code, it creates an environment called an execution context.

You can think of it as the environment that contains the information JavaScript needs to execute a piece of code.

For now, I've been focusing on two types:

- Global Execution Context (GEC)
- Function Execution Context (FEC)

There are also other kinds of execution contexts, but these two are a useful starting point.

Let's look at a simple example.

```js
const x = 10;

function add(a, b) {
  const result = a + b;

  return result;
}

const total = add(5, x);

console.log(total);
```

When the script starts, JavaScript creates the Global Execution Context.

When we call `add(5, x)`, it creates a new Function Execution Context for that function call.

Inside that context, JavaScript can access:

- The function parameters
- Local variables
- The surrounding lexical environment

Once the function finishes executing, its active execution context is removed from the call stack.

The returned result is assigned to `total`.

The final output is:

```text
15
```

### Creation phase and execution phase

One helpful way to understand execution context is to divide it into two conceptual phases.

During the creation phase, JavaScript prepares the environment and establishes variable and function bindings.

During the execution phase, JavaScript evaluates expressions, performs assignments, and executes statements.

Here's a simplified example.

```js
var number = 10;

function greet() {
  console.log("Hello");
}

greet();
```

Before the statements execute:

- The `number` binding is initialized with `undefined`.
- The `greet` function declaration is initialized with its function object.

During execution:

- `number` receives the value `10`.
- The `greet()` function is called.

Understanding this helped me make more sense of the next topic: hoisting.

## 3. Hoisting — more than moving declarations to the top

You've probably heard that hoisting means JavaScript moves declarations to the top of their scope.

That's a common explanation, but it can be a little misleading.

JavaScript doesn't literally rearrange our source code.

Instead, declarations are processed when JavaScript prepares the execution environment.

Let's look at an example.

```js
console.log(value);

var value = 100;
```

The output is:

```text
undefined
```

Why doesn't JavaScript throw an error?

Because the `value` binding already exists and has been initialized with `undefined` before the assignment executes.

Now let's change `var` to `let`.

```js
console.log(value);

let value = 100;
```

This time, JavaScript throws a `ReferenceError`.

Does this mean `let` isn't hoisted?

Not exactly.

The binding is created before execution reaches the declaration, but it remains uninitialized until the declaration is evaluated.

That distinction was important for me to understand.

### What about function declarations?

Consider this example.

```js
sayHello();

function sayHello() {
  console.log("Hello!");
}
```

The output is:

```text
Hello!
```

A function declaration is initialized with its function object before the surrounding code executes.

That's why we can call it before its declaration appears in the source code.

But function expressions behave differently.

```js
sayHello();

var sayHello = function () {
  console.log("Hello!");
};
```

This throws a `TypeError`.

At the moment we call `sayHello()`, its value is still `undefined`.

We're essentially trying to call something that isn't a function.

I find examples like these much more useful than simply memorizing the definition of hoisting.

## 4. The Temporal Dead Zone

The Temporal Dead Zone, usually called the TDZ, sounds more complicated than it actually is.

It's the period between entering a scope and initializing a lexical binding declared with `let` or `const`.

During this period, the binding exists, but accessing it causes a `ReferenceError`.

Let's look at an example.

```js
{
  console.log(message);

  let message = "Hello";
}
```

JavaScript throws a `ReferenceError` because we're trying to access `message` before it has been initialized.

Here's another interesting example.

```js
let name = "Outside";

{
  console.log(name);

  let name = "Inside";
}
```

You might expect the output to be `"Outside"`.

But the actual result is a `ReferenceError`.

The inner `name` binding already belongs to the block, even though its declaration hasn't been evaluated yet.

JavaScript finds that inner binding first. It doesn't ignore it and continue searching for the outer variable.

This example helped me understand how the Temporal Dead Zone and lexical scope are connected.

## 5. ReferenceError vs. TypeError

Before revisiting JavaScript fundamentals, I didn't always pay much attention to the difference between these two errors.

Usually, I would read the error message, fix the problem, and continue coding.

But understanding why each error occurs is useful.

### ReferenceError

A `ReferenceError` can occur when JavaScript cannot resolve a variable reference or when we try to access an uninitialized lexical binding.

```js
console.log(username);
```

Assuming `username` hasn't been declared anywhere accessible, this throws a `ReferenceError`.

Another example:

```js
console.log(age);

let age = 25;
```

The binding exists, but we're accessing it during the Temporal Dead Zone.

### TypeError

A `TypeError` can occur when we perform an operation on a value that doesn't support that operation.

```js
const number = 10;

number();
```

Here, `number` exists and contains a value.

The problem is that a number isn't callable.

Another example:

```js
const country = "Japan";

country = "Myanmar";
```

JavaScript throws a `TypeError` because we're trying to reassign a constant binding.

Here's how I remember the difference.

| Error | A simple way to think about it |
| --- | --- |
| ReferenceError | The reference is unavailable or uninitialized |
| TypeError | The operation is invalid for the value or binding |

Of course, these are simplified explanations, but they help me understand many common JavaScript errors.

## 6. Understanding the call stack

Now let's talk about how JavaScript manages function calls.

The call stack follows a principle called LIFO.

LIFO stands for Last In, First Out.

Think about a stack of plates. The last plate you put on top is the first plate you remove.

Function calls work in a similar way.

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

Before continuing, try predicting the output yourself.

The answer is:

```text
A
C
B
```

Let's break it down.

1. JavaScript starts executing the global script.
2. `first()` is called and added to the call stack.
3. JavaScript prints `A`.
4. `second()` is called and added to the call stack.
5. JavaScript prints `C`.
6. `second()` finishes and is removed from the stack.
7. Execution continues inside `first()`.
8. JavaScript prints `B`.
9. `first()` finishes and is removed from the stack.

While `second()` is executing, the stack conceptually looks like this:

```text
+------------------+
| second()         |
+------------------+
| first()          |
+------------------+
| Global Context   |
+------------------+
```

Once `second()` finishes:

```text
+------------------+
| first()          |
+------------------+
| Global Context   |
+------------------+
```

I find visualizing the stack like this much easier than trying to memorize the output of a code snippet.

### What is a stack overflow?

Let's look at another example.

```js
function repeat() {
  repeat();
}

repeat();
```

The function keeps calling itself without a stopping condition.

Eventually, the call stack reaches the runtime's limit.

In most JavaScript engines, we get an error similar to:

```text
RangeError: Maximum call stack size exceeded
```

This is also why recursive functions generally need a proper base case.

I'm currently practicing how to explain the call stack clearly during an interview, rather than just being able to predict the output.

## 7. Lexical scope

Lexical scope is another concept that I wanted to understand more deeply.

In JavaScript, the variables a function can access depend on where that function is defined in the source code, not simply where it is called.

Let's look at an example.

```js
const message = "Global";

function outer() {
  const message = "Outer";

  function inner() {
    console.log(message);
  }

  inner();
}

outer();
```

The output is:

```text
Outer
```

The `inner()` function can access variables from its surrounding lexical environment.

Now let's try something a little different.

```js
const value = 100;

function printValue() {
  console.log(value);
}

function anotherFunction() {
  const value = 200;

  printValue();
}

anotherFunction();
```

What do you think the output will be?

```text
100
```

Not `200`.

Even though `printValue()` is called inside `anotherFunction()`, it was defined in the global lexical environment.

Therefore, it accesses the global `value`.

This is the key idea I try to remember:

> A function's lexical scope is determined by where it is defined, not where it is called.

## 8. The scope chain

Once I understood lexical scope, the scope chain started making more sense.

When JavaScript tries to resolve a variable, it first checks the current lexical environment.

If it cannot find the binding there, it continues searching the outer lexical environments.

Let's look at an example.

```js
const a = 10;

function outer() {
  const b = 20;

  function inner() {
    const c = 30;

    console.log(c);
    console.log(b);
    console.log(a);
  }

  inner();
}

outer();
```

The output is:

```text
30
20
10
```

We can visualize the relationship like this:

```text
inner scope
  c = 30
     |
     v
outer scope
  b = 20
     |
     v
global scope
  a = 10
```

When JavaScript searches for `a`:

- It checks the inner scope.
- It checks the outer scope.
- It finds `a` in the global scope.

If the variable cannot be found anywhere in the accessible scope chain, accessing it results in a `ReferenceError`.

There's one important detail, though.

JavaScript stops searching once it finds the matching binding.

Even if that binding contains `undefined`, or is still uninitialized, it doesn't continue searching for another variable with the same name.

This leads to the next topic.

## 9. Variable shadowing

Variable shadowing happens when a variable in an inner scope has the same name as a variable in an outer scope.

```js
const value = 10;

function example() {
  const value = 20;

  console.log(value);
}

example();

console.log(value);
```

The output is:

```text
20
10
```

The inner variable shadows the outer variable inside the function.

It doesn't modify the outer variable.

Let's try a slightly more interesting example.

```js
const value = 10;

function example() {
  console.log(value);

  var value = 20;
}

example();
```

What happens here?

The answer is:

```text
undefined
```

Because `var value` is function-scoped and initialized with `undefined` before the function body executes.

JavaScript finds the local binding first.

It doesn't continue searching for the global `value`, even though the global variable already contains `10`.

Now let's replace `var` with `let`.

```js
const value = 10;

function example() {
  console.log(value);

  let value = 20;
}

example();
```

This time, we get a `ReferenceError`.

The local binding exists, but it's still in the Temporal Dead Zone.

These examples bring together several topics I've been studying:

- Execution context
- Hoisting
- Temporal Dead Zone
- Scope chain
- Variable shadowing

I think this is where JavaScript starts getting really interesting.

These concepts aren't isolated topics. They're different parts of how the language works.

## How I'm practicing

Instead of only reading tutorials, I'm trying a different learning approach this time.

First, I study the concept.

Then I look at a code example and try to predict the output without running it.

After that, I explain why I think the code behaves that way.

Finally, I check my answer and revisit anything I misunderstood.

I'm also practicing mock interviews in English.

Explaining a concept out loud is quite different from understanding it while reading an article.

Sometimes I know the correct answer, but I struggle to organize my explanation clearly.

That's something I want to improve alongside my technical knowledge.

## My progress so far

I've completed several practice quizzes covering the topics above.

Here are my results so far.

| Practice | Score |
| --- | --- |
| Initial quiz | 5/5 |
| JavaScript warm-up | 4/5 |
| Lexical scope | 4/5 |
| Scope chain and shadowing | 7/7 |
| Overall | 20/22 |

I'm happy with my progress, but the quiz results don't tell the whole story.

During mock interviews, I noticed that explaining concepts such as hoisting and execution context is more challenging than choosing the correct output.

For example, I could explain the general idea of hoisting, but I initially struggled to describe the difference between creating a binding and initializing it.

I also needed to improve how I explained the Global Execution Context and Function Execution Context.

These are the kinds of gaps I want to identify through practice.

Getting an answer right is good.

Being able to explain why it's right is even better.

## What I'm learning about learning

One thing I'm starting to appreciate is the difference between familiarity and understanding.

I've used JavaScript for years, so many of these topics feel familiar.

But familiarity can sometimes make us think we understand something better than we actually do.

When I slow down and examine a small code example, I often find something worth learning.

I don't think experienced developers should feel uncomfortable revisiting basic concepts.

Frameworks change. Libraries change. Tools change.

But having a solid understanding of the language underneath those tools makes it easier to adapt.

That's one of the main reasons I'm doing this.

## What's next?

I'm currently continuing my mock interview practice, starting with the call stack.

After that, I want to explore more JavaScript concepts.

My upcoming learning topics include:

- Closures
- The `this` keyword
- Call, apply, and bind
- Prototypes and inheritance
- Higher-order functions
- Callbacks
- Promises
- Async and await
- The event loop
- Microtasks and macrotasks

Eventually, I also want to connect these concepts to React and understand how they influence the applications I build.

I'm not trying to memorize every possible interview question.

My goal is to build a mental model that helps me reason about JavaScript, even when I encounter code that I've never seen before.

## Final thoughts

This is only the beginning of my JavaScript learning journey.

I'm not starting from zero, but I'm approaching these fundamentals with a different mindset this time.

Instead of just asking, "How do I make this work?", I want to start asking, "Why does this work?"

I think that's an important step in becoming a better software engineer.

I'll continue updating this article as I learn new concepts, make mistakes, and improve my understanding.

If you're also revisiting JavaScript fundamentals, I hope we can learn together.

Thanks for reading, and see you in the next update!

---

*Last updated: December 1, 2026. This is an ongoing learning journal.*