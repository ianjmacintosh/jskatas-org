const edgeZoomControlTemplate = document.createElement('template');
edgeZoomControlTemplate.innerHTML = `
  <style>
    :host {
    
    }
    
    #editor {
      height: 4rem;
      line-height: 1.1rem;
      margin-bottom: 0;
    }
    .editor-wrap, .result {
      padding: var(--spacing-medium);
      margin-left: var(--spacing-big);
    }
    .editor-wrap {
      border: 1px solid var(--color-foreground-highlight-2nd);
    }
    .result.errors {
      color: red;
    }
    .result.success {
      color: green;
    }
    #editor .ace_scrollbar {
      scrollbar-width: none;
    }
    
  </style>
  
  <script src="https://cdnjs.cloudflare.com/ajax/libs/ace/1.24.1/ace.min.js" type="text/javascript" charset="utf-8"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/ace/1.24.1/ext-language_tools.min.js" type="text/javascript" charset="utf-8"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/ace/1.24.1/mode-javascript.min.js" type="text/javascript" charset="utf-8"></script>
  <script src="/assert.js" type="text/javascript" charset="utf-8"></script>
  
  <section class="editor-wrap">
    <pre id="editor" style="font-family: var(--font-family-main); font-size: var(--font-size-medium)">const theType = '???';
assert.equal(theType, typeof [].sort);</pre>
  </section>

  <p class="result"></p>
`;

class KataEditor extends HTMLElement {

  static get observedAttributes() {
    return [];
  }

  constructor() {
    super();
    this.attachShadow({mode: 'open'});
  }

  _selectInShadowRoot(selector) {
    return this.shadowRoot && this.shadowRoot.querySelector(selector);
  }

  connectedCallback() {
    this.shadowRoot.appendChild(edgeZoomControlTemplate.content.cloneNode(true));
    
    ace.require("ace/ext/language_tools");
    var editor = ace.edit("editor", {
      mode: "ace/mode/javascript",
      selectionStyle: "text",
      enableBasicAutocompletion: true,
      enableLiveAutocompletion: true,
      // Remove most of the UI stuff, so the pure editor is seen.
      showLineNumbers: false,
      showGutter: false,
      showPrintMargin: false,
    });
    editor.setTheme("ace/theme/chrome");
    editor.session.setMode("ace/mode/javascript");
    editor.focus();
    
    const $result = this._selectInShadowRoot('.result');
    
    editor.session.on('change', () => updateEditorHeight(editor));
    updateEditorHeight(editor);
    editor.session.on('change', () => runTests(editor, $result));
    runTests(editor, $result);
    
    // Make auto-completion show up right after the "." was typed.
    editor.commands.on("afterExec", function(e){
        if (e.command.name === "insertstring" && e.args === ".") {
            editor.execCommand("startAutocomplete");
        }
    });
  }

}

function updateEditorHeight(editor) {
  const lineCount = editor.session.getLength();
  const lineHeight = 1.1;
  editor.container.style.height = `${lineCount * lineHeight}rem`;
  editor.resize();
}

const runTests = (editor, $result) => {
  try {
    const f = new Function(editor.session.doc.getAllLines().join('\n'));
    f();
    $result.classList.remove('errors');
    $result.classList.add('success');
    $result.innerHTML = '🎉 All tests passed! Congrats!';
  } catch(e) {
console.log("e= ", e.stack);          
    // print the e.message into the errors
    $result.classList.add('errors');
    $result.classList.remove('success');
    $result.innerHTML = '🚨 ' + e.message;
  }
}

customElements.define('kata-editor', KataEditor);
