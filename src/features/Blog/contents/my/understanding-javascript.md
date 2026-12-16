## JavaScript အခြေခံတွေ ပြန်ဖတ်ဖြစ်တဲ့အကြောင်း

React နဲ့ TypeScript သုံးပြီး အလုပ်လုပ်လာတာ နှစ်အတော်ကြာပြီ။ Variable တစ်ခု ကြေညာဖို့ဆို လက်က `const` လို့ အရင်ရိုက်ပြီးသားပဲ။ ဒါပေမဲ့ `const` နဲ့ ရေးထားတဲ့ `user` ရဲ့ နာမည်ကို ဘာလို့ ပြောင်းလို့ရသေးတာလဲလို့ မေးရင် ခဏတော့ စဉ်းစားရတယ်။

အဲဒီလို သုံးနေကျပေမယ့် ပြန်ရှင်းပြဖို့ ခက်တဲ့အပိုင်းတွေကို code အတိုလေးတွေ ရေးပြီး စမ်းကြည့်ဖြစ်တယ်။ မ run ခင် ဘာထွက်မလဲ အရင်ခန့်မှန်းကြည့်တယ်။ ခန့်မှန်းတာနဲ့ လွဲတဲ့အခါ ဘယ်နားမှာ နားလည်မှုလွဲနေလဲ ပိုမြင်ရတယ်။

## Variable တွေနဲ့ scope

### `var`, `let` နဲ့ `const`

နောက်မှ တန်ဖိုးအသစ် ပြန်ထည့်ဖို့ လိုလာရင် `let` ပြောင်းသုံးတယ်။ `let` နဲ့ `const` နှစ်ခုလုံးက ကြေညာထားတဲ့ block ထဲမှာပဲ သုံးလို့ရပြီး အဲဒီ block ထဲမှာ နာမည်တူ ထပ်ကြေညာလို့ မရဘူး။

`var` ကတော့ `if` block ထဲမှာ ကြေညာရင်တောင် အဲဒီ block ရဲ့ အပြင်ဘက်၊ function တစ်ခုတည်းထဲမှာ ဆက်သုံးလို့ရတယ်။ `var` နဲ့ပဲ နာမည်တူ ထပ်ကြေညာလို့လည်း ရတယ်။

ခုနက `user` ဥပမာကို ကြည့်ရအောင်။

```js
const user = { name: "Alex" };
user.name = "John";

console.log(user.name); // John
```

ဒီမှာ `user` က အရင် object ကိုပဲ ညွှန်းနေတုန်းပါ။ နာမည်ပဲ ပြောင်းသွားတာ။ အောက်ကလို object အသစ်တစ်ခု ပြန်ထည့်ကြည့်ရင်တော့ error တက်တယ်။

```js
const user = { name: "Alex" };
user = { name: "John" }; // TypeError
```

---

### Execution context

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

### Hoisting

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

---

### Temporal Dead Zone (TDZ)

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

### ReferenceError နဲ့ TypeError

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

---

### Call stack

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

### Lexical scope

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

---

### Scope chain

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

---

### Variable shadowing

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

---

## Closure နဲ့ `this`

### Closures

Function တစ်ခုက return ပြန်ပြီးရင် call stack ထဲကနေ ထွက်သွားတယ်။ ဒါဆို အဲဒီ function ထဲမှာ ကြေညာထားတဲ့ `count` ကို နောက်တစ်ခါ ဘယ်လိုလုပ်ပြီး ဆက်သုံးလို့ရနေတာလဲ။

အဲဒါကို နားလည်ဖို့ counter လေးတစ်ခု ရေးကြည့်တယ်။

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

`createCounter()` က return ပြန်ပေးလိုက်တဲ့ function ဟာ သူ့ကို ရေးခဲ့တဲ့နေရာက `count` ကို ဆက်သုံးလို့ရတယ်။ ဒီလို ကိုယ့်ပတ်ဝန်းကျင်က variable တွေကို ဆက်သုံးနိုင်တဲ့ function နဲ့ အဲဒီပတ်ဝန်းကျင်ကို တွဲပြီး closure လို့ ခေါ်တယ်။ ခေါ်လိုက်တိုင်း အဲဒီ `count` ကိုပဲ တစ်တိုးသွားတာပါ။

#### Counter နှစ်ခု ခွဲရေးကြည့်ရင်

```js
const counter1 = createCounter();
const counter2 = createCounter();

console.log(counter1()); // 1
console.log(counter1()); // 2
console.log(counter2()); // 1
console.log(counter1()); // 3
```

`createCounter()` ကို တစ်ခါခေါ်တိုင်း `count` အသစ်တစ်ခု ရတယ်။ ဒါကြောင့် ပထမ counter ကို ဘယ်နှခါပဲ ခေါ်ထားပါစေ ဒုတိယတစ်ခုက သီးသန့် စလို့ရတယ်။

#### Loop ထဲက closure တွေ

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

ဒီမှာတော့ callback တွေ အလုပ်လုပ်တဲ့အချိန်မှာ loop က ပြီးနေပြီ။ `var` နဲ့ဆို အားလုံးက variable တစ်ခုတည်းရဲ့ နောက်ဆုံးတန်ဖိုးကို ဖတ်ကြတယ်။ `let` နဲ့ဆို တစ်ပတ်စီအတွက် variable သီးသန့် ရတယ်။

#### React မှာ ကြုံရတဲ့ ဥပမာ

React မှာ ခလုတ်နှိပ်ပြီး ခဏကြာမှ `count` ကို ထုတ်ကြည့်ရင် မျက်နှာပြင်ပေါ်က ဂဏန်းနဲ့ လွဲနေနိုင်တယ်။ Callback က သူ့ကို ဖန်တီးခဲ့တဲ့ render တုန်းက `count` ကို ဖတ်နေလို့ပါ။ လက်ရှိတန်ဖိုးကို တစ်တိုးချင်ရင်တော့ `setCount(previous => previous + 1)` လို့ ရေးလို့ရတယ်။

---

### `this` က ဘယ်သူ့ကို ရည်ညွှန်းတာလဲ

ရိုးရိုး function တစ်ခုမှာ `this` က ဘာလဲ သိချင်ရင် အဲဒီ function ကို ခေါ်ထားတဲ့ စာကြောင်းကို အရင်ကြည့်တယ်။

#### Default binding

```js
"use strict";

function greet() {
  return this;
}

console.log(greet()); // undefined
```

Strict mode မှာ ရိုးရိုးခေါ်လိုက်ရင် `this` က `undefined` ဖြစ်တယ်။ Strict mode အပြင်မှာတော့ ပုံမှန်အားဖြင့် global object ကို ရတယ်။ ES module နဲ့ class method တွေမှာ strict mode သုံးပြီးသားပါ။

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

ဒီလိုခေါ်ရင် အစက်ရဲ့ ဘယ်ဘက်က object ကို `this` အဖြစ် ရတယ်။

```js
const greet = user.greet;
// greet(); // TypeError in strict mode
```

Method ကို variable ထဲ ထည့်ပြီး သီးသန့်ခေါ်လိုက်ရင် မူလ object နဲ့ အဆက်ပြတ်သွားတယ်။ Callback အဖြစ် လက်ဆင့်ကမ်းတဲ့အခါလည်း ဒီလိုဖြစ်တတ်တယ်။

#### `this` ကို ကိုယ်တိုင် သတ်မှတ်ချင်ရင်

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

`call` နဲ့ `apply` သုံးရင် `this` နေရာမှာ ဘာသုံးမလဲ ကိုယ်တိုင်ရွေးလို့ရတယ်။ Constructor ကို `new` နဲ့ ခေါ်ရင်တော့ အသစ်ရတဲ့ object ကို သုံးတယ်။

ခေါ်တဲ့ပုံစံတွေ ရောနေရင် ဒီအစဉ်အတိုင်း ကြည့်တယ်။

1. `new` binding
2. Explicit binding (`call`, `apply`, `bind`)
3. Implicit binding (`object.method()`)
4. Default binding (`fn()`)

`bind` နဲ့ သတ်မှတ်ပြီးသား `this` ကို `call` ဒါမှမဟုတ် `apply` နဲ့ ပြန်ပြောင်းလို့မရဘူး။ Constructor ကို `new` နဲ့ ခေါ်တဲ့အခါတော့ ချွင်းချက်ပါ။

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

`bind` သုံးရင် argument တချို့ကိုပါ ကြိုထည့်ထားလို့ရတယ်။

```js
function multiply(a, b) {
  return a * b;
}

const double = multiply.bind(null, 2);
console.log(double(5)); // 10
```

---

### Arrow function ထဲက `this`

Arrow function မှာ ကိုယ်ပိုင် `this` မရှိဘူး။ အပြင်မှာရှိတဲ့ `this` ကိုပဲ ယူသုံးတယ်။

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

ဒီမှာ method ကို ခေါ်တဲ့အခါ `this` က `user` ဖြစ်တယ်။ သူ့အထဲက arrow function လည်း အဲဒီ `user` ကိုပဲ ရတယ်။

```js
const user = {
  name: "Alex",
  greet: () => this.name
};
```

ဒါဆို method ကိုယ်တိုင်ကို arrow function နဲ့ ရေးရင်ရော။ Object literal က `this` အသစ် မဖန်တီးပေးလို့ အပြင်က `this` ကိုပဲ ရမယ်။ ES module ထဲမှာဆို `this` က `undefined` ဖြစ်လို့ property ကို ဖတ်တဲ့အခါ `TypeError` တက်မယ်။

| Feature | Ordinary function | Arrow function |
| --- | --- | --- |
| Own `this` binding | Yes | No |
| Own `arguments` | Yes | No |
| `call` / `apply` / `bind` can change `this` | Generally yes | No |
| Can be used with `new` | If constructor-capable | No |

---

## Object တွေက method တွေကို ဘယ်လိုမျှသုံးကြလဲ

### Constructor နဲ့ instance

```js
function User(name, age) {
  this.name = name;
  this.age = age;
}

const user1 = new User("Alex", 28);
const user2 = new User("John", 25);
```

`User` က constructor ပါ။ `user1` နဲ့ `user2` က သူ့ဆီကနေ ရလာတဲ့ instance နှစ်ခု။ တစ်ခုစီမှာ ကိုယ်ပိုင် `name` နဲ့ `age` ရှိတယ်။

#### `new` နဲ့ ခေါ်လိုက်တဲ့အခါ

ရိုးရိုး constructor function တစ်ခုအတွက် အဆင့်လိုက် ခွဲကြည့်ရင် ဒီလိုပါ။

1. Object အသစ်တစ်ခု ဆောက်တယ်။
2. Constructor ရဲ့ `prototype` က object ဖြစ်ရင် အဲဒီ object ကို အသစ်ဆောက်ထားတဲ့ object ရဲ့ prototype အဖြစ် သတ်မှတ်တယ်။
3. အသစ်ဆောက်ထားတဲ့ object ကို `this` အဖြစ်ပေးပြီး constructor ကို ခေါ်တယ်။
4. Constructor က တခြား object ဒါမှမဟုတ် function တစ်ခု ပြန်ပေးရင် အဲဒါကို ယူတယ်။ ကျန်တဲ့အခါ မူလဆောက်ထားတဲ့ object ကိုပဲ ရတယ်။

ဒီအဆင့်တွေကို ကိုယ်တိုင် ရေးကြည့်တယ်။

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

ဒီဥပမာမှာ class တွေ၊ `new.target` နဲ့ `prototype` က object မဖြစ်တဲ့အခါ ဘာသုံးမလဲဆိုတာတွေ ချန်ထားတယ်။

---

### Prototype ပေါ်က method တွေ

နာမည်နဲ့ အသက်က တစ်ယောက်နဲ့တစ်ယောက် ကွာလို့ရတယ်။ ဒါပေမဲ့ နှုတ်ဆက်တဲ့ function ကိုရော တစ်ယောက်စီအတွက် အသစ်ဆောက်ဖို့ လိုလား။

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

Constructor ထဲမှာ ဒီလိုရေးရင် တစ်ခါခေါ်တိုင်း function အသစ်တစ်ခု ရတယ်။ အဲဒီ method ကို prototype ပေါ် တင်ကြည့်မယ်။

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

### Prototype chain ထဲမှာ property ရှာပုံ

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

ဒီဥပမာမှာ ကျွန်တော် နည်းနည်းရှုပ်သွားတယ်။ `greet` က `parent` ဆီမှာ ရှိတာ။ ဒါနဲ့ ဘာလို့ `Child` လို့ ထွက်လာတာလဲ။

`child` မှာ `greet` မရှိလို့ prototype ဖြစ်တဲ့ `parent` ဆီမှာ ဆက်ရှာတယ်။ Method ကို တွေ့တဲ့နေရာက `parent` ဖြစ်ပေမယ့် ခေါ်ထားတာက `child.greet()` ဆိုတော့ `this.name` က `child` ရဲ့ နာမည်ကို ဖတ်တာပါ။

`Object.create(parent)` က `parent` ကို prototype အဖြစ် ချိတ်ပေးတယ်။ Property တွေကို ကူးထည့်ထားတာ မရှိဘူး။

```text
child -> parent -> Object.prototype -> null
```

#### ကိုယ်ပိုင် property ဟုတ်မဟုတ် စစ်ကြည့်မယ်

```js
Object.hasOwn(child, "name"); // true
Object.hasOwn(child, "greet"); // false
"greet" in child; // true
```

`Object.hasOwn()` က အဲဒီ object တစ်ခုထဲမှာပဲ စစ်တယ်။ `in` က prototype chain တစ်လျှောက်ပါ လိုက်စစ်တယ်။

#### Property shadowing

```js
console.log(child.name); // Child
console.log(parent.name); // Parent

delete child.name;
console.log(child.name); // Parent
```

`child` မှာ နာမည်တူ property တစ်ခု ထည့်လိုက်ရင် အဲဒါကို အရင်တွေ့မယ်။ ပြန်ဖျက်လိုက်တဲ့အခါ `parent` ဆီက တန်ဖိုးကို ပြန်မြင်ရတယ်။

#### Built-in prototypes

```js
const numbers = [1, 2, 3];

Object.getPrototypeOf(numbers) === Array.prototype; // true
Object.getPrototypeOf(Array.prototype) === Object.prototype; // true
```

Array တစ်ခုစီမှာ `map` တို့ `filter` တို့ ထည့်ရေးမထားဘဲ သုံးလို့ရတာလည်း ဒီသဘောပါပဲ။

| Scope chain | Prototype chain |
| --- | --- |
| Resolves lexical identifiers | Resolves object properties |
| `console.log(name)` | `console.log(user.name)` |
| Follows enclosing lexical environments | Follows internal prototype links |
| Missing binding normally causes `ReferenceError` | Missing property returns `undefined` |

---

### Class နဲ့ inheritance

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

`extends` နဲ့ parent class ဆီက အမွေဆက်ခံတယ်။ `super(name)` က parent constructor ကို ခေါ်ပြီး `this` ကို စသုံးလို့ရအောင် လုပ်ပေးတယ်။ `super.greet()` ကတော့ လက်ရှိ `this` နဲ့ပဲ parent ရဲ့ method ကို ခေါ်တယ်။

```text
admin -> Admin.prototype -> User.prototype -> Object.prototype -> null
```

ပုံမှန် instance method တွေက prototype ပေါ်မှာပဲ ရှိတယ်။ Class နဲ့ ရေးရင် strict mode ဖြစ်ပြီး instance ဆောက်ဖို့ `new` သုံးရတယ်။

```js
admin instanceof Admin; // true
admin instanceof User; // true
admin instanceof Object; // true
admin instanceof Array; // false
```

ပုံမှန်ဆို `instanceof` က object ရဲ့ prototype chain ထဲမှာ constructor ရဲ့ `prototype` ပါလား စစ်တာပါ။ `Symbol.hasInstance` နဲ့လည်း စစ်ပုံကို ပြောင်းလို့ရတယ်။

---

## Array method တွေကို ကိုယ်တိုင် ရေးကြည့်ခြင်း

### Callback နဲ့ higher-order function

JavaScript မှာ function တစ်ခုကို variable ထဲ ထည့်ထားလို့ရတယ်။ တခြား function ဆီ ပေးလို့ရသလို function ထဲကနေလည်း ပြန်ပေးလို့ရတယ်။

```js
function add(a, b) {
  return a + b;
}

const operation = add; // Function reference
const result = add(10, 5); // Number: 15
```

တခြား function တစ်ခုက ခေါ်သုံးဖို့ ပေးလိုက်တဲ့ function ကို callback လို့ ခေါ်တယ်။ Function ကို လက်ခံတာဖြစ်ဖြစ်၊ ပြန်ပေးတာဖြစ်ဖြစ် လုပ်တဲ့ function ကတော့ higher-order function ပါ။

```js
function calculate(a, b, operation) {
  return operation(a, b);
}

console.log(calculate(10, 5, add)); // 15
console.log(calculate(10, 5, (a, b) => a * b)); // 50
```

ဒီမှာ ဘယ်အချိန် ခေါ်မလဲဆိုတာ `calculate` က ဆုံးဖြတ်တယ်။ ဘာတွက်မလဲဆိုတာကတော့ ပေးလိုက်တဲ့ callback ပေါ် မူတည်တယ်။ ဒီ callback က ချက်ချင်း အလုပ်လုပ်တယ်။

---

### `for` loop တစ်ခုကနေ စကြည့်မယ်

React မှာ စာရင်းတစ်ခု ပြချင်ရင် `map` ကို အမြဲလိုလို သုံးဖြစ်တယ်။ အဲဒီ `map` ကို ကိုယ်တိုင် ရေးကြည့်တော့ ဘယ်အပိုင်းကို callback ထဲ ထည့်ရမလဲဆိုတာ ခဏ စဉ်းစားရတယ်။

ဒီဥပမာတွေမှာ ကြားထဲ အကွက်လွတ်မရှိတဲ့ array တွေကိုပဲ သုံးထားတယ်။ Loop ပတ်ရင်း array အရွယ်အစား ပြောင်းသွားတာမျိုး ထည့်မတွက်ထားဘူး။

#### `map` နဲ့ တန်ဖိုးတွေ ပြောင်းကြည့်မယ်

```js
const numbers = [10, 20, 30, 40];
const result = [];

for (let i = 0; i < numbers.length; i++) {
  result.push(numbers[i] * 2);
}
```

`numbers[i] * 2` နေရာမှာ callback ကို ခေါ်လိုက်ရင် နှစ်ဆလုပ်မလား၊ တခြားတစ်ခုခု လုပ်မလား အပြင်ကနေ ရွေးလို့ရပြီ။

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

`map` က callback ပြန်ပေးတဲ့ တန်ဖိုးတွေကို စုထားတယ်။

#### `filter` နဲ့ လိုတာပဲ ရွေးမယ်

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

`filter` မှာတော့ callback ရဲ့ အဖြေကို ကြည့်ပြီး သိမ်းမလား ဆုံးဖြတ်တယ်။ အဖြေက truthy ဖြစ်ရင် မူလ element ကို သိမ်းတယ်။

```js
[1, 2, 3].map(num => num > 1); // [false, true, true]
[1, 2, 3].filter(num => num > 1); // [2, 3]
```

#### `reduce` နဲ့ စုတွက်မယ်

ကျွန်တော် အချိန်အယူရဆုံးက `reduce` ပါ။ `accumulator` ဆိုတဲ့ နာမည်ကြီးနဲ့ စဉ်းစားနေတုန်းက ရှုပ်နေတာ။ ဂဏန်းတွေ ပေါင်းတဲ့ loop တစ်ခု ရေးကြည့်တော့မှ ရှင်းသွားတယ်။

```js
const numbers = [10, 20, 30, 40];
let total = 0;

for (let i = 0; i < numbers.length; i++) {
  total = total + numbers[i];
}
```

အခုအထိ ပေါင်းထားတဲ့ `total` က accumulator ပါ။ `numbers[i]` က ဒီတစ်ပတ်မှာ ပေါင်းမယ့် ဂဏန်း။ ပေါင်းတဲ့အပိုင်းကို callback နဲ့ အစားထိုးကြည့်မယ်။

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

ပထမတစ်ပတ်မှာ ပေးထားတဲ့ initial value နဲ့ စတယ်။ နောက်တစ်ပတ်ကျရင် အရင်တစ်ပတ်က callback ပြန်ပေးခဲ့တဲ့ အဖြေနဲ့ ဆက်တွက်တယ်။

Role အလိုက် လူဘယ်နှယောက်ရှိလဲ ရေတွက်ချင်ရင်တော့ object တစ်ခုနဲ့ စလို့ရတယ်။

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

မူလ `reduce` မှာ initial value မပေးရင် ပထမဆုံးရှိတဲ့ element ကို ယူပြီး နောက်တစ်ခုကနေ စတွက်တယ်။ Array အလွတ်ကို အဲဒီလိုခေါ်ရင် `TypeError` တက်မယ်။

```js
[10, 20, 30].reduce((acc, n) => acc + n); // 60
[].reduce((acc, n) => acc + n, 0); // 0
// [].reduce((acc, n) => acc + n); // TypeError
```

ဒီမှာ ရေးထားတဲ့ `myReduce` ကို သုံးရင်တော့ initial value ထည့်ပေးရမယ်။

#### `find` နဲ့ ပထမဆုံး ကိုက်ညီတာကို ရှာမယ်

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

`find` က တစ်ခုတွေ့တာနဲ့ ရပ်တယ်။ လုံးဝမတွေ့ရင် `undefined` ပြန်ပေးတယ်။

#### `some` နဲ့ အနည်းဆုံးတစ်ခု ကိုက်ညီလား စစ်မယ်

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

ဒီမှာတော့ တွေ့လား၊ မတွေ့ဘူးလားပဲ သိချင်လို့ boolean ပြန်ပေးတယ်။

#### `every` နဲ့ အားလုံး ကိုက်ညီလား စစ်မယ်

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

`some` က တစ်ခုကိုက်ရင် ရပ်တယ်။ `every` က တစ်ခုမကိုက်ရင် ရပ်တယ်။ အဖြေသိတာနဲ့ ဆက်မစစ်တော့တာကို short-circuiting လို့ ခေါ်တယ်။

```js
[].some(() => true); // false
[].every(() => false); // true
```

Array အလွတ်ဆိုရင်ရော။ ကိုက်ညီတာ တစ်ခုမှ မရှိလို့ `some` က `false` ပြန်ပေးတယ်။ မကိုက်ညီတာလည်း တစ်ခုမှ မရှိလို့ `every` က `true` ပြန်ပေးတယ်။

#### တစ်ခုနဲ့တစ်ခု ဘာကွာလဲ

| Method | Return value | What happens to the callback result? | Early exit? |
| --- | --- | --- | --- |
| `map` | Array | Collect it | No |
| `filter` | Array | Use it to decide whether to keep the original item | No |
| `reduce` | Any value | Use it as the next accumulator | No |
| `find` | Element or `undefined` | Return first matching item | Yes |
| `some` | Boolean | Stop at first truthy result | Yes |
| `every` | Boolean | Stop at first falsy result | Yes |

Callback တစ်ခါခေါ်တိုင်း အချိန်တူတူပဲ ကြာမယ်ဆိုရင် ခြောက်ခုလုံး အဆိုးဆုံးမှာ O(n) ကြာတယ်။ အဖြေသိတာနဲ့ ရပ်လို့ရတဲ့ သုံးခုက ပထမတစ်ခုနဲ့တင် အဖြေရရင် O(1) ပဲ ကြာတယ်။

---

### `reduce` နဲ့ `map` ရော `filter` ပါ ရေးကြည့်မယ်

Accumulator နေရာမှာ array အလွတ်တစ်ခု ထည့်လိုက်ရင် ဘာတွေ စုချင်လဲပဲ ဆုံးဖြတ်ဖို့ ကျန်တော့တယ်။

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

ကြားထဲ အကွက်လွတ်တွေ ပါလာရင်တော့ ဒီ `mapWithReduce` က အဲဒီအကွက်တွေကို ကျော်သွားမယ်။ မူလ `map` က အကွက်လွတ်အတိုင်း ထားပေးတယ်။

ဒီနှစ်ခုကို ဘေးချင်းယှဉ်ကြည့်တော့ `push` ထဲ ဘာထည့်ထားလဲဆိုတာ အရင်ကြည့်ဖြစ်တယ်။ `map` မှာ တွက်လို့ရတဲ့ အဖြေကို ထည့်တယ်။ `filter` မှာတော့ စစ်လို့အောင်တဲ့ မူလတန်ဖိုးကို ထည့်တယ်။ နောက်တစ်ခါ နှစ်ခုလုံး သုံးရတဲ့အခါ ဒီတစ်ချက်ကိုပဲ ပြန်စဉ်းစားမိမယ်ထင်တယ်။

နောက်တစ်ခု စမ်းကြည့်ချင်တာက Promise နဲ့ `setTimeout` ကို တွဲသုံးရင် ဘယ် callback က အရင် အလုပ်လုပ်မလဲဆိုတာပါ။
