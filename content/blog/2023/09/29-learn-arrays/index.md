dateCreated: 2023-09-29 21:48 CET
tags: learning, arrays, JavaScript, beginners

# Learning JavaScript Arrays

<script src="//cdnjs.cloudflare.com/ajax/libs/ace/1.24.1/ace.min.js" type="text/javascript" charset="utf-8"></script>
<script src="//cdnjs.cloudflare.com/ajax/libs/ace/1.24.1/ext-language_tools.min.js" type="text/javascript" charset="utf-8"></script>
<script src="//cdnjs.cloudflare.com/ajax/libs/ace/1.24.1/mode-javascript.min.js" type="text/javascript" charset="utf-8"></script>
<script src="/assert.js" type="text/javascript" charset="utf-8"></script> 
<script src="/components/test-editor.js" ></script>

An array is like a queue where you can have zero, one or many values. The first value can be found at index 0, and others follow. 
An empty array, like a queue with no one in it, is written in JavaScript as `[]`. The `[` and `]` are the 
start and end markers, and items inside are separated by commas.
For example, to make an array with the numbers 0 to 3, you write `[0, 1, 2, 3]`.

This article has two non-negotiable goals. First, it employs a **test-first** approach, 
a method often sidelined in software engineering. If you can't define your goal, you can't achieve it, 
and writing a test is the way to do that. This might feel strange because test-writing isn't common. 
If you're not willing to embrace this, this article isn't for you. Second, we **use real-world examples**, 
as you read before starting with a queue to teach arrays. 
We'll focus on practical scenarios for example, where items or people wait in line.

<span style="font-size: 2rem;" id="test-1">[0, 1, 2, 3]</span>

<!-- htmlmin:ignore -->
<jskatas-test-editor autocompletion="off">
queue = [];
assert(Array.isArray(queue) === true);</jskatas-test-editor>
<!-- htmlmin:ignore -->

<script>
{
    const output = document.querySelector('#test-1');
    const renderArray = () => {
        output.innerHTML = `[${queue.join(', ')}]`;
    };

    const editor = document.querySelector('jskatas-test-editor');
    editor.loadCodeAndFocus();
    editor.addEventListener('change', renderArray);
}
</script>

<span style="font-size: 2rem;">&#x25A2; &#x25A3; &#x25A4; &#x25A5; &#x25A6; &#x25A7; &#x25A8; &#x25A9;</span>
<br/>
<span style="font-size: 2rem;">&#x25B3; &#x25EF;</span>
<br/>
<span style="font-size: 2rem;">&#x31; &#x1bc;</span>

