## JavaScript ကို ဘာကြောင့် ပြန်လေ့လာဖြစ်တာလဲ

JavaScript ကို သုံးလာတာ နှစ်အတော်ကြာပါပြီ။ အများအားဖြင့် React နဲ့ TypeScript ကို အသုံးပြုပြီး အလုပ်လုပ်ဖြစ်ပါတယ်။ ဒါပေမဲ့ application တစ်ခု ရေးနိုင်တာနဲ့ နောက်ကွယ်မှာ ဘယ်လိုအလုပ်လုပ်နေတယ်ဆိုတာကို နားလည်တာက မတူဘူးဆိုတာ သတိထားမိလာတယ်။

ဒါကြောင့် အခြေခံတွေကို ပြန်လေ့လာရင်း သိလာတာတွေကို ဒီမှာ မှတ်စုအနေနဲ့ ရေးထားချင်ပါတယ်။ JavaScript tutorial အပြည့်အစုံတစ်ခုထက် မေ့သွားတဲ့အခါ ပြန်ဖတ်လို့ရမယ့် ကိုယ်ပိုင်မှတ်စုလေးတစ်ခု ဖြစ်စေချင်တာပါ။

### ဒီမှတ်စုထဲမှာ

- 01 — `var`, `let` နဲ့ `const`
- 02 — Execution context
- 03 — Hoisting
- 04 — Temporal Dead Zone (TDZ)
- 05 — ReferenceError နဲ့ TypeError
- 06 — Call stack
- 07 — Lexical scope
- 08 — Scope chain
- 09 — Variable shadowing

---

## Day 1 — JavaScript အခြေခံများ

### 01. `var`, `let` နှင့် `const`

နေ့စဉ် Coding ရေးတဲ့အခါ `let` နဲ့ `const` ကို အသုံးပြုနေကျဖြစ်ပေမယ့် JavaScript က ဒီ Variables တွေကို ဖန်တီးတဲ့အခါ နောက်ကွယ်မှာ ဘာတွေဖြစ်ပျက်နေလဲဆိုတာ ပိုပြီးနားလည်ချင်ခဲ့ပါတယ်။

#### `var` — အရင်က အသုံးပြုခဲ့တဲ့ နည်းလမ်း

- **Scope:** Function-scoped ဖြစ်ပါတယ်။
- **Redeclaration:** ထပ်မံကြေညာလို့ရပါတယ်။
- **Reassignment:** တန်ဖိုးပြန်ပြောင်းလို့ရပါတယ်။
- **Hoisted:** ဖြစ်ပါတယ်။
- **Initial value:** `undefined`

#### `let` — တန်ဖိုးပြောင်းလဲဖို့ လိုအပ်တဲ့အခါ

- **Scope:** Block-scoped ဖြစ်ပါတယ်။
- **Redeclaration:** တူညီတဲ့ Scope ထဲမှာ ထပ်မံကြေညာလို့မရပါဘူး။
- **Reassignment:** တန်ဖိုးပြန်ပြောင်းလို့ရပါတယ်။
- **Hoisted:** ဖြစ်ပါတယ်။
- **Initial state:** Uninitialized (TDZ)

#### `const` — ကျွန်တော် အဓိကရွေးချယ်အသုံးပြုတဲ့ နည်းလမ်း

- **Scope:** Block-scoped ဖြစ်ပါတယ်။
- **Redeclaration:** တူညီတဲ့ Scope ထဲမှာ ထပ်မံကြေညာလို့မရပါဘူး။
- **Reassignment:** တန်ဖိုးပြန်သတ်မှတ်လို့မရပါဘူး။
- **Hoisted:** ဖြစ်ပါတယ်။
- **Initial state:** Uninitialized (TDZ)

> **မှတ်ထားဖို့**
>
> `const` က reassignment ကို တားတာပါ။ Object mutation ကို တားတာမဟုတ်ပါဘူး။

```js
const user = { name: "Alex" };
user.name = "John";

console.log(user.name); // John
```

Object ရဲ့ property ကို ပြောင်းလို့ရတယ်။ ဒါပေမဲ့ binding တစ်ခုတည်းကို object အသစ်တစ်ခု ပြန်သတ်မှတ်လို့မရဘူး။

```js
const user = { name: "Alex" };
user = { name: "John" }; // TypeError
```

> **ကျွန်တော် မှတ်ထားချင်တာ**
>
> `const` သုံးထားလို့ value က immutable ဖြစ်သွားတာ မဟုတ်ဘူး။ Binding ကို ပြန်ပြီး assign လုပ်လို့မရတာပါ။

---

### 02. Execution context

Execution context ဆိုတာ JavaScript က code ကို execute လုပ်ဖို့ အသုံးပြုတဲ့ environment တစ်ခုပါ။ လောလောဆယ် အမျိုးအစားနှစ်ခုကို အဓိက လေ့လာနေတယ်။

- Global Execution Context (GEC): Global script အတွက် context ဖြစ်တယ်။
- Function Execution Context (FEC): Function တစ်ခါခေါ်တိုင်း context အသစ်တစ်ခု ဖန်တီးပေးတယ်။

```js
const x = 10;

function add(a, b) {
  const result = a + b;
  return result;
}

const total = add(5, x);
console.log(total); // 15
```

**ကျွန်တော် နားလည်ထားတဲ့ အဆင့်တွေ**

1. JavaScript က global script ကို စတင် execute လုပ်တယ်။
2. `add(5, x)` ကို ခေါ်တဲ့အခါ function execution context အသစ်တစ်ခု ဖန်တီးတယ်။
3. Function က parameters၊ local variables နဲ့ သူ့ပတ်ဝန်းကျင် lexical environment ကို access လုပ်နိုင်တယ်။
4. Function က `15` ကို return ပြန်ပြီး သူ့ရဲ့ active execution context ကို call stack ထဲက ဖယ်လိုက်တယ်။

#### Creation phase နဲ့ execution phase

Binding တွေကို ဘယ်လိုပြင်ဆင်ထားလဲ၊ statement တွေ ဘယ်လိုအလုပ်လုပ်လဲဆိုတာ နားလည်ဖို့ ဒီအဆင့်နှစ်ခုနဲ့ ခွဲပြီး မှတ်ထားတယ်။

```js
var number = 10;

function greet() {
  console.log("Hello");
}

greet();
```

| Creation phase | Execution phase |
| --- | --- |
| `number` ကို `undefined` နဲ့ initialize လုပ်တယ် | `number` ကို `10` သတ်မှတ်တယ် |
| `greet` ကို သူ့ရဲ့ function object နဲ့ initialize လုပ်တယ် | `greet()` ကို ခေါ်တယ် |

ဒီနေရာမှာ အရေးကြီးတာက binding တစ်ခုကို ဖန်တီးတာနဲ့ value တစ်ခု သတ်မှတ်ပေးတာဟာ အမြဲတမ်း တစ်ပြိုင်တည်း ဖြစ်တာမဟုတ်ဘူးဆိုတာပါ။

---

### 03. Hoisting

အရင်က hoisting ဆိုတာ JavaScript က declaration တွေကို file ရဲ့ အပေါ်ဆုံးကို ရွှေ့ပေးတာလို့ နားလည်ထားခဲ့တယ်။ မှတ်ရလွယ်တဲ့ ရှင်းပြချက်တစ်ခုဖြစ်ပေမယ့် တကယ်တော့ code တွေကို ရွှေ့လိုက်တာ မဟုတ်ပါဘူး။

JavaScript က သက်ဆိုင်ရာ execution environment ကို ပြင်ဆင်တဲ့အချိန်မှာ declaration တွေကို ကြိုတင် process လုပ်ထားတာပါ။

```js
console.log(value); // undefined
var value = 100;
```

Assignment မလုပ်ဆောင်ခင်ကတည်းက binding ရှိနေပြီး `undefined` နဲ့ initialize လုပ်ထားပြီးသား ဖြစ်တယ်။

```js
console.log(value); // ReferenceError
let value = 100;
```

`let` မှာလည်း binding ရှိနေတယ်။ ဒါပေမဲ့ declaration ကို evaluate မလုပ်မချင်း initialize မဖြစ်သေးဘူး။ `const` လည်း အတူတူပါပဲ။

#### Function declaration နဲ့ function expression

```js
sayHello(); // Hello!

function sayHello() {
  console.log("Hello!");
}
```

Function declaration တွေက ပတ်ဝန်းကျင်မှာရှိတဲ့ statement တွေ မလုပ်ဆောင်ခင်ကတည်းက function object နဲ့ initialize ဖြစ်နေပြီးသားပါ။

```js
sayHello(); // TypeError

var sayHello = function () {
  console.log("Hello!");
};
```

ဒီဥပမာမှာ `sayHello()` ကို ခေါ်တဲ့အချိန် `sayHello` ရဲ့ value က `undefined` ဖြစ်နေသေးတယ်။

> **ကိုယ့်အတွက် မှတ်စု**
>
> Hoisting ဖြစ်လား၊ မဖြစ်လားဆိုတာတစ်ခုတည်း ကြည့်လို့မရဘူး။ Binding က ဘယ်အချိန် initialize ဖြစ်လဲ၊ အဲဒီအချိန်မှာ ဘာ value ရှိနေလဲဆိုတာပါ စဉ်းစားရမယ်။

---

### 04. Temporal Dead Zone (TDZ)

TDZ ဆိုတာ scope တစ်ခုထဲ ဝင်လာတဲ့အချိန်ကနေ `let` သို့မဟုတ် `const` နဲ့ ကြေညာထားတဲ့ lexical binding ကို initialize လုပ်တဲ့အချိန်အထိ ကြားကာလကို ဆိုလိုတာပါ။

```js
{
  console.log(message); // ReferenceError
  let message = "Hello";
}
```

မှတ်ထားချင်တဲ့ နောက်ထပ်ဥပမာတစ်ခု —

```js
let name = "Outside";

{
  console.log(name); // ReferenceError
  let name = "Inside";
}
```

JavaScript က အတွင်းဘက် `name` binding ကို အရင်တွေ့တယ်။ အဲဒီ binding က initialize မဖြစ်သေးပေမယ့် ကျော်သွားပြီး အပြင်ဘက် variable ကို အသုံးမပြုဘူး။

ဒီဥပမာကို ကြည့်လိုက်တော့ TDZ၊ scope နဲ့ shadowing တို့ ဘယ်လိုဆက်စပ်နေလဲ ပိုနားလည်လာတယ်။

---

### 05. ReferenceError နဲ့ TypeError

အရင်က ဒီ error တွေ ကြုံရင် ပြင်ပြီး ဆက်ရေးဖြစ်တာများတယ်။ အခုတော့ တစ်ခုချင်းစီ ဘာကြောင့် ဖြစ်လာတာလဲဆိုတာ သိချင်တယ်။

#### ReferenceError

```js
console.log(username); // ReferenceError, if not declared
```

```js
console.log(age); // ReferenceError
let age = 25;
```

ပထမဥပမာမှာ သက်ဆိုင်ရာ reference ကို ရှာမတွေ့ဘူး။ ဒုတိယဥပမာမှာတော့ binding ရှိနေပေမယ့် TDZ ထဲမှာ ရှိနေသေးတယ်။

#### TypeError

```js
const number = 10;
number(); // TypeError
```

```js
const country = "Japan";
country = "Myanmar"; // TypeError
```

**ကွာခြားချက်ကို အလွယ်မှတ်ထားတဲ့ ပုံစံ**

| Error | အဓိပ္ပာယ် |
| --- | --- |
| `ReferenceError` | Reference ကို မတွေ့တာ သို့မဟုတ် initialize မဖြစ်သေးတာ |
| `TypeError` | Value သို့မဟုတ် binding အပေါ် မလုပ်နိုင်တဲ့ operation တစ်ခု လုပ်တာ |

ဒီရှင်းပြချက်တွေက အလွယ်မှတ်ဖို့ ရေးထားတာဖြစ်ပေမယ့် အပေါ်က ဥပမာတွေအတွက် အသုံးဝင်တယ်။

---

### 06. Call stack

Call stack က လက်ရှိအလုပ်လုပ်နေတဲ့ execution context တွေကို စီမံပေးတယ်။ LIFO (Last In, First Out) စနစ်နဲ့ အလုပ်လုပ်တယ်။ ပန်းကန်တွေ ထပ်ထားသလို နောက်ဆုံးတင်တဲ့ ပန်းကန်ကို အရင်ပြန်ယူရတဲ့ သဘောပါ။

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

**ရလဒ် (Output)**

```text
A
C
B
```

`second()` အလုပ်လုပ်နေတဲ့အချိန် —

```text
┌──────────────────┐
│ second()         │ ← top
├──────────────────┤
│ first()          │
├──────────────────┤
│ Global Context   │
└──────────────────┘
```

`second()` return ပြန်ပြီးတဲ့အခါ —

```text
┌──────────────────┐
│ first()          │ ← top
├──────────────────┤
│ Global Context   │
└──────────────────┘
```

`first()` က ရပ်ထားတဲ့နေရာကနေ ပြန်ဆက်ပြီး `B` ကို ထုတ်ပေးတယ်။

#### Stack overflow

```js
function repeat() {
  repeat();
}

repeat();
```

ရပ်တန့်မယ့် condition မရှိတော့ function က သူ့ကိုယ်သူ ဆက်တိုက်ခေါ်နေပြီး execution context တွေ stack ထဲမှာ တိုးလာတယ်။ နောက်ဆုံး runtime ရဲ့ stack limit ကို ရောက်သွားတယ်။

```text
RangeError: Maximum call stack size exceeded
```

ဒါကြောင့် recursive function တွေမှာ အများအားဖြင့် base case (ရပ်တန့်မယ့် အခြေအနေ) လိုအပ်တာပါ။

---

### 07. Lexical scope

Function တစ်ခုက ဘယ် variable တွေကို access လုပ်နိုင်လဲဆိုတာ သူ့ကို ဘယ်နေရာမှာ ခေါ်လဲဆိုတာထက် ဘယ်နေရာမှာ define လုပ်ထားလဲဆိုတာပေါ် မူတည်တယ်။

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

နောက်ထပ်ဥပမာနဲ့ ကြည့်ရင် ပိုရှင်းတယ်။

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

`printValue()` ကို `anotherFunction()` ထဲမှာ ခေါ်ထားပေမယ့် သူ့ကို define လုပ်ထားတာက global lexical environment မှာပါ။ ဒါကြောင့် `200` မဟုတ်ဘဲ `100` ကို access လုပ်တာဖြစ်တယ်။

> **မှတ်ထားဖို့**
>
> Lexical variable တွေ ရှာတဲ့အခါ function ကို ဘယ်မှာ ခေါ်လဲဆိုတာ မဟုတ်ဘဲ ဘယ်မှာ define လုပ်ထားလဲဆိုတာက အဓိကပါ။

---

### 08. Scope chain

JavaScript က variable တစ်ခုကို ရှာတဲ့အခါ လက်ရှိ lexical environment မှာ အရင်ရှာတယ်။ မတွေ့ရင် အပြင်ဘက် lexical environment တွေဆီ အဆင့်ဆင့် ဆက်ရှာတယ်။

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

Access လုပ်နိုင်တဲ့ scope chain တစ်လျှောက်မှာ reference ကို ရှာမတွေ့ရင် `ReferenceError` ဖြစ်တယ်။

> **အရေးကြီးတဲ့အချက်**
>
> ကိုက်ညီတဲ့ binding ကို ပထမဆုံး တွေ့တာနဲ့ ဆက်မရှာတော့ဘူး။ အဲဒီ binding ရဲ့ value က `undefined` ဖြစ်နေရင်ပဲဖြစ်ဖြစ်၊ initialize မဖြစ်သေးရင်ပဲဖြစ်ဖြစ် အတူတူပါပဲ။

---

### 09. Variable shadowing

အတွင်းဘက် scope မှာ အပြင်ဘက် scope က variable နဲ့ နာမည်တူတဲ့ variable တစ်ခု ကြေညာထားတဲ့အခါ shadowing ဖြစ်တယ်။

```js
const value = 10;

function example() {
  const value = 20;
  console.log(value);
}

example(); // 20
console.log(value); // 10
```

အတွင်းဘက် variable က အပြင်ဘက် variable ရဲ့ value ကို ပြောင်းလိုက်တာ မဟုတ်ဘူး။ Function ထဲမှာ အပြင်ဘက် variable ကို ဖုံးထားလိုက်တဲ့ သဘောပါ။

#### `var` နဲ့ shadowing

```js
const value = 10;

function example() {
  console.log(value); // undefined
  var value = 20;
}

example();
```

Function body ကို execute မလုပ်ခင် local `var` binding က `undefined` နဲ့ initialize ဖြစ်နေပြီးသားပါ။ JavaScript က global `value` အစား ဒီ local binding ကို အရင်တွေ့တာဖြစ်တယ်။

#### `let` နဲ့ shadowing

```js
const value = 10;

function example() {
  console.log(value); // ReferenceError
  let value = 20;
}

example();
```

ဒီမှာတော့ local binding ရှိနေပြီ။ ဒါပေမဲ့ TDZ ထဲမှာ ရှိနေသေးတယ်။

ဒီလို code အတိုလေးတွေထဲမှာ execution context၊ hoisting၊ TDZ၊ scope chain နဲ့ shadowing ဆိုတဲ့ concept အများကြီး ဆက်စပ်နေတာ တွေ့ရတယ်။

---

## ပြန်မှတ်ထားဖို့ အချက်များ

- Binding ဖန်တီးတာနဲ့ initialize လုပ်တာ မတူဘူး။
- `undefined` နဲ့ uninitialized က မတူဘူး။
- `const` က reassignment ကို တားတာ၊ mutation ကို တားတာ မဟုတ်ဘူး။
- Call stack က active execution context တွေကို စီမံပေးတယ်။
- Lexical scope က code ကို ဘယ်မှာ define လုပ်ထားလဲဆိုတာပေါ် မူတည်တယ်။
- Scope chain က အနီးဆုံး ကိုက်ညီတဲ့ binding ကို တွေ့တာနဲ့ ရပ်တယ်။

ဒီနေ့ အဓိက နားလည်လာတာက ဒီ concept တွေဟာ သီးခြားမှတ်ထားရမယ့် rule တွေ မဟုတ်ဘူးဆိုတာပါ။ JavaScript က code ကို execute လုပ်တဲ့ပုံစံရဲ့ တစ်ခုနဲ့တစ်ခု ဆက်စပ်နေတဲ့ အစိတ်အပိုင်းတွေပါ။ နောက်တစ်ခါ ဥပမာတစ်ခု ပြန်ကြည့်ရင် output ကို အလွတ်မှတ်ထားတာထက် အဆင့်ဆင့် ဘာဖြစ်သွားလဲဆိုတာ စဉ်းစားကြည့်ချင်တယ်။

---

*နောက်ဆုံး ပြင်ဆင်ထားသည့်ရက် — ၂၀၂၆ ခုနှစ်၊ ဒီဇင်ဘာ ၁ ရက်။ ဆက်လေ့လာရင်း ဒီမှတ်စုထဲမှာ ထပ်ဖြည့်သွားပါမယ်။*
