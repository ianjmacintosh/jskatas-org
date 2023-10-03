dateCreated: 2023-09-29 21:48 CET
tags: learning, arrays, JavaScript, beginners

# Learning JavaScript Arrays

<script src="//cdnjs.cloudflare.com/ajax/libs/ace/1.24.1/ace.min.js" type="text/javascript" charset="utf-8"></script>
<script src="//cdnjs.cloudflare.com/ajax/libs/ace/1.24.1/ext-language_tools.min.js" type="text/javascript" charset="utf-8"></script>
<script src="//cdnjs.cloudflare.com/ajax/libs/ace/1.24.1/mode-javascript.min.js" type="text/javascript" charset="utf-8"></script>
<script src="/assert.js" type="text/javascript" charset="utf-8"></script> 
<script src="/components/test-editor.js" ></script>

<style>
  jskatas-test-editor ~ * { /* seems the web-component ignores style, should be fixed, imho */
    margin-top: var(--spacing-medium);
  }
</style>

An array is like a queue where you can have zero, one or many values. The first value can be found at index 0, and others follow. 
An empty array, like a queue with no one in it, is written in JavaScript as `[]`. The `[` and `]` are the 
start and end markers, and items inside are separated by commas.
For example, to make an array with the numbers 0 to 3, you write `[0, 1, 2, 3]`.

Let's start to build a queue in JavaScript, using an array. But before we get started, let me set the stage.

## How do we work?

This article has one non-negotiable goal. 

### Test-First

**Test-first** is an approach often sidelined in software engineering. 
If you can't define your goal, you can't achieve it, and writing a test is a way to do that. 
This might feel strange because test-writing isn't common enough, especially when learning programming.
But it's a skill that's worth learning, it will when practiced make you not just a better programmer, but also a better thinker and engineer,
because it forces you to do the right thing right.
If you're not willing to embrace this, this article isn't for you.

### First Test

Let's get to work. Below is a small JavaScript code editor. 
The `assert(...)` function takes any expression — simply put, some code — in place of the `...`, and tells us if the expression is valid.
For example, `assert(1)` will turn the editor green (try it), while `assert(false)` will cause the editor to complain and the test is red 
(an expression commonly used whe working with tests).  

Let's try. The instructions are given in a given-when-then style, to understand what is to be achieved.

**GIVEN** an `assert` function call with `...` as parameter  
**WHEN** you pass a truthy parameter (for example `true` or `1`)    
**THEN** the test will be green.  
ℹ️ Try other values that makes the test green, maybe `0`, `1`, `""` or something else instead of the `...`.  
ℹ️ Try out if an empty array (`[]`) will be ok!

<!-- htmlmin:ignore -->
<jskatas-test-editor autocompletion="off" class="learn-assert">
assert(...)</jskatas-test-editor>
<!-- htmlmin:ignore -->
<script>
{
    const editor = document.querySelector('jskatas-test-editor.learn-assert');
    editor.loadCodeAndFocus();
}
</script>

## Creating an Array

There are many ways to create an array, let's explore the most used one and some exotic ones.

### The Literal - `[]`

In programming languages there are many [literals](https://en.wikipedia.org/wiki/Literal_(computer_programming)), 
which shall make using certain programming constructs easier or less code to write, but 
they also come with a learning curve. One simply has to learn that `[` starts an array and `]` ends
it.  
⚠️ This is not the only use of the brackets (that's what they are called) in JavaScript 
(and many other programming languages), but let's ignore the other uses here.

**GIVEN** a variable `emptyArray`  
**WHEN** you assign an empty array to it  
**THEN** the test will be green.  
ℹ️ The lines starting with `assert` are testing if you fulfill this task, so please do not change them!

<!-- htmlmin:ignore -->
<div><!-- the <div> is known by markdown (<jskatas-test-editor> NOT), so all enclosed in this div is not parsed by markdown -->
<jskatas-test-editor autocompletion="off" class="empty-array">const emptyArray = 0;
// Don't change the lines below, just edit code above this line.
assert(Array.isArray(emptyArray), '`emptyArray` is no array (yet)');
assert(emptyArray.length === 0, `\`emptyArray\` seems to have ${emptyArray.length} items, not 0 as expected`);</jskatas-test-editor>
</div>
<script>
{
    const editor = document.querySelector('jskatas-test-editor.empty-array');
    editor.loadCodeAndFocus();
}
</script>
<!-- htmlmin:ignore -->

### The Array Constructor and Function

`Array()` vs. `new Array()`

### Other ways

`'abc'.split('')`
`Array.from('')`

## Accessing Items

Above has been quite technical, so let's become a bit more practical.
We still have a queue with some people. The queue we are using (the array) only has the ages of the people.
For example: `[10, 17, 18, 22, 33]`. The first person in the queue is 10 years old, the second 18, and so on.
As touched on above, the first person in the queue is at index 0 and the second at index 1.

Let's try accessing the first person's age.

**GIVEN** an array (a queue) with the ages of people, here we use `[10, 17, 18, 22, 33]`  
**WHEN** we want to read the first person's age  
**THEN** we add the prefix `[0]` to the array's name, like `peoplesAges[0]`  
ℹ️ Remember to not change the line(s) with the `assert` on it!

<!-- htmlmin:ignore -->
<div>
<jskatas-test-editor autocompletion="off" class="ages-array">const peoplesAges = [10, 17, 18, 22, 33];
const firstPersonsAge = peoplesAges[____];
// Don't change the lines below, just edit code above this line.
assert.equal(firstPersonsAge, 10);</jskatas-test-editor>
</div>
<script>
{
    const editor = document.querySelector('jskatas-test-editor.ages-array');
    editor.loadCodeAndFocus();
}
</script>
<!-- htmlmin:ignore -->

Feels like we got the hang of it, accessing an array's item is done using a numerical index, starting with 0.
If that was too easy, try adding all the ages of all the people.

**GIVEN** an array (a queue) with the ages of people, like above  
**WHEN** we want to sum up all the ages  
**THEN** we read each age by adding the according prefixes, like `[0]`, `[1]`, `[2]`, ... and sum those up    
ℹ️ Remember to not change the line(s) with the `assert` on it!

<!-- htmlmin:ignore -->
<div>
<jskatas-test-editor autocompletion="off" class="sum-of-ages">const peoplesAges = [10, 17, 18, 22, 33];
const sumOfAges = peoplesAges[0] + peoplesAges[1] + peoplesAges[5];
// Don't change the lines below, just edit code above this line.
assert.equal(sumOfAges, 100);</jskatas-test-editor>
</div>
<script>
{
    const editor = document.querySelector('jskatas-test-editor.sum-of-ages');
    editor.loadCodeAndFocus();
}
</script>
<!-- htmlmin:ignore -->

Indexing the elements via `[0]`, `[1]`, `[2]`, ... is a bit cumbersome, so let's try to make it easier.
And a bit more generic by letting a `counter` just look up one after another, for that we use the `counter++`
notation, which means "increase the counter by one" and we use this new value for reading the item in our queue/array.

**GIVEN** again, an array of ages, like above  
**WHEN** we want to sum up all ages  
**THEN** we can add up `peoplesAges[index++]` as often until `index` has increased to the length of the array    
ℹ️ What does `index++` do? It increases `index` in place, and we can also use it as index for the array.  
ℹ️ Remember to not change the line(s) with the `assert` on it!

<!-- htmlmin:ignore -->
<div>
<jskatas-test-editor autocompletion="off" class="sum-of-ages1">const peoplesAges = [10, 17, 18, 22, 33];
let counter = 0;
const sumOfAges = peoplesAges[counter++] + peoplesAges[counter++] + peoplesAges[counter++];
// Don't change the lines below, just edit code above this line.
assert.equal(sumOfAges, 100);</jskatas-test-editor>
</div>
<script>
{
    const editor = document.querySelector('jskatas-test-editor.sum-of-ages1');
    editor.loadCodeAndFocus();
}
</script>
<!-- htmlmin:ignore -->

### Using the `*.at()` Function

Accessing items in an array using the brackets (`[` and `]`) is the standard and most often used way.
Since 2019 there is a new function `array.at()` to access items in an array.
It is a bit more flexible, but let's use it instead of the brackets first.  
First let's touch on one aspect of arrays that we didn't cover yet, array items can be of various
types, they can be any type of value, even other arrays. We will use strings, as the 
names of people in our queue, like so `['Fatima', 'Raj', ...]`.

**GIVEN** an array (a queue) with the names of people  
**WHEN** we want to read the first person's name  
**THEN** we use the `names.at(0)` function.  
ℹ️ Try to play with the parameter, for example `0`, `null` or even `"some string"`. 

<!-- htmlmin:ignore -->
<div>
<jskatas-test-editor autocompletion="off" class="names-array">const names = ['Fatima', 'Raj', 'Amina', 'Carlos', 'Mei'];
const firstPersonsName = names.at(' 42 ');
// Don't change the lines below, just edit code above this line.
assert.equal(firstPersonsName, 'Fatima');</jskatas-test-editor>
</div>
<script>
{
    const editor = document.querySelector('jskatas-test-editor.names-array');
    editor.loadCodeAndFocus();
}
</script>
<!-- htmlmin:ignore -->

One feature of the `at()` function over the brackets is that it can also be used to access items from the end of the array.
For example `names.at(-1)` will return the last item in the array, `names.at(-2)` the second last, and so on.
Let's try this.

**GIVEN** an array (a queue) with the names of people, as above  
**WHEN** we want to read the person's names in reverse order  
**THEN** we call `names.at(-1)`, `names.at(-2)`, ... functions.  

<!-- htmlmin:ignore -->
<div>
<jskatas-test-editor autocompletion="off" class="names-array-reverse">const names = ['Fatima', 'Raj', 'Amina', 'Carlos', 'Mei'];
const reverseNames = [names.at(1), names.at(2), names.at(3)];
// Don't change the lines below, just edit code above this line.
assert.deepStrictEqual(reverseNames, ['Mei', 'Carlos', 'Amina', 'Raj', 'Fatima'], `Was   ${JSON.stringify(reverseNames)} but should be ['Mei', 'Carlos', 'Amina', 'Raj', 'Fatima'].`);</jskatas-test-editor>
</div>
<script>
{
    const editor = document.querySelector('jskatas-test-editor.names-array-reverse');
    editor.loadCodeAndFocus();
}
</script>
<!-- htmlmin:ignore -->






## Filling an Array

## Cloning vs. Referencing

## Filter+Map+Reduce

## Iterating

## Sorting

## Searching

## Removing Items

## Adding Items

## Merging Arrays

## Splitting Arrays

## Joining Arrays












<span style="font-size: 2rem;" id="test-1">[0, 1, 2, 3]</span>

<!-- htmlmin:ignore -->
<jskatas-test-editor autocompletion="off">
queue = [];
assert(Array.isArray(queue) === true);</jskatas-test-editor>
<!-- htmlmin:ignore -->

<script>
{
    // const output = document.querySelector('#test-1');
    // const renderArray = () => {
    //     output.innerHTML = JSON.stringify(queue);
    // };

    // const editor = document.querySelector('jskatas-test-editor');
    // editor.loadCodeAndFocus();
    // editor.addEventListener('change', renderArray);
}
</script>

<span style="font-size: 2rem;">&#x25A2; &#x25A3; &#x25A4; &#x25A5; &#x25A6; &#x25A7; &#x25A8; &#x25A9;</span>
<br/>
<span style="font-size: 2rem;">&#x25B3; &#x25EF;</span>
<br/>
<span style="font-size: 2rem;">&#x31; &#x1bc;</span>

