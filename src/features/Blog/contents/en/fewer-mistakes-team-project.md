## The part that made me want to try it

Today I learned how to set up a TypeScript project so the team can catch some of the little mistakes we make while coding. I went in thinking mostly about getting everyone’s formatting to match. Then I got to the part where Git can run the checks for us, and I immediately wanted to try it on a real project.

Imagine opening a pull request for a one-line change and finding a bunch of quote and indentation changes around it. I know how easy it is to skim past that noise and miss the line that actually matters. Having one formatter for the whole team suddenly felt worth setting up.

## Seeing the tools do different jobs

This tiny example helped it click for me.

```ts
let statusMessage='Ready'
console.log(statusMessage)
```

With the right ESLint rule enabled, `prefer-const` can turn that `let` into a `const` because the variable is never reassigned. Prettier can then apply the project’s formatting rules.

```ts
const statusMessage = "Ready";
console.log(statusMessage);
```

An unused variable is another thing ESLint can flag. If I say a function returns a number and accidentally return a string, TypeScript can catch that with `tsc --noEmit`. I liked how much easier it was to understand the setup once I could point to a specific mistake each tool would catch or fix.

## Where Git comes in

The workflow I learned starts with shared ESLint and Prettier configs in the repo, so everyone runs the same rules. Then Husky connects the checks to Git.

- **Before a commit**, Husky runs lint-staged. It runs ESLint and Prettier on the matching files I’ve staged with `git add`. If a lint error is still there after the automatic fixes, I can fix it and try the commit again.
- **Before a push**, Husky runs the TypeScript check for the project. That gives me a chance to catch a type mismatch that shows up in a different file from the one I edited.

I’d still keep an `npm run check` script for running lint, formatting checks, and type checking together. It gives a teammate the same command to run locally and gives CI a command to run independently of anyone’s editor or Git hooks.

What I’m excited to try first is two small commits. I want to see Prettier clean up the formatting in the first one, then see ESLint stop the second one when I leave an unused variable in it. The payoff I’m looking forward to is opening a teammate’s pull request and spending that time on what the code actually does.
