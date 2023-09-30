dateCreated: 2023-09-29 21:48 CET
tags: learning, arrays, JavaScript, beginners

# Learning JavaScript Arrays

<script src="//cdnjs.cloudflare.com/ajax/libs/ace/1.24.1/ace.min.js" type="text/javascript" charset="utf-8"></script>
<script src="//cdnjs.cloudflare.com/ajax/libs/ace/1.24.1/ext-language_tools.min.js" type="text/javascript" charset="utf-8"></script>
<script src="//cdnjs.cloudflare.com/ajax/libs/ace/1.24.1/mode-javascript.min.js" type="text/javascript" charset="utf-8"></script>
<script src="/assert.js" type="text/javascript" charset="utf-8"></script> 
<script src="/components/test-editor.js" ></script>

An array is like a queue where you can have zero or many values. The first value is at index 0, and others follow. 
An empty array, like a queue with no one in it, is written in JavaScript as `[]`. The `[` and `]` are the 
start and end markers, and items inside are separated by commas. 
For example, to make an array with the numbers 0 to 3, you write [0, 1, 2, 3].

Let's take the queue and build one, using an array. But before we code anything, there are two goals this site
and also this article have. 
The first one is **learning with test first**. Why test first? Because this is a natural
thing, if we don't know what to do, if we can't describe it, we won't be able to complete and accompilsh a task.
And in programming and basic software engineering this can be done writing a test. Yes, this is not a very common 
approach and a lot of times I heard "I like to learn in a playful way", this comes next and does not exclude writing tests.
If you are up for it, you are invited to continue.
The second goal is to **use real use cases** that can be solved by using the knowledge the article wants to teach.
This article starts with a queue to teach arrays. A queue where people are waiting, where things "wait" in line to be
processed. I will try to use examples that allow to make sense of the things to learn. If there are ideas
for improving it I am all up for input.

This article has two goals. First, we'll use a test-first approach. Why? If you can't describe what you want to do, you can't achieve it. 
Writing a test helps clarify your goal. Some people say, "I like to learn playfully," but that doesn't rule out testing. 
If you're on board, keep reading. Second, we'll focus on real-world examples. We're starting with a queue to teach arrays. 
A queue where items wait their turn. I'll use examples that make the learning relevant. Suggestions for improvement are welcome.

<!-- htmlmin:ignore -->
<jskatas-test-editor>
const queue = [];
assert(Array.isArray(queue) === true);</jskatas-test-editor>
<!-- htmlmin:ignore -->

<script>
document.querySelector('jskatas-test-editor').loadCodeAndFocus();
</script>
