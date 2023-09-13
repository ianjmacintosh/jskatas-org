const kataEditorTemplate = document.createElement('template');
kataEditorTemplate.innerHTML = `
  <style>
    :host {
    
    }
    
    #editor {
      height: 4rem;
      line-height: 1.1rem;
      margin: 0;
      font-family: var(--font-family-main);
      font-size: var(--font-size-medium);
    }
    .editor-wrap, .result {
      padding: var(--spacing-medium);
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
    
  <section class="editor-wrap">
    <pre id="editor"></pre>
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
    this.shadowRoot.appendChild(kataEditorTemplate.content.cloneNode(true));
    const $editor = this._selectInShadowRoot('#editor');
    
    ace.require("ace/ext/language_tools");
    const editor = ace.edit($editor, {
      mode: "ace/mode/javascript",
      selectionStyle: "text",
      enableBasicAutocompletion: true,
      enableLiveAutocompletion: true,
      // Remove most of the UI stuff, so the pure editor is seen.
      showLineNumbers: false,
      showGutter: false,
      showPrintMargin: false,
    });
    editor.renderer.attachToShadowRoot();
    editor.setTheme("ace/theme/chrome");
    editor.session.setMode("ace/mode/javascript");
    editor.focus();

    const $result = this._selectInShadowRoot('.result');

    editor.session.on('change', () => updateEditorHeight(editor));
    updateEditorHeight(editor);
    editor.session.on('change', () => runTests(editor, $result));
    runTests(editor, $result);

    // Make auto-completion show up right after the "." was typed.
    editor.commands.on("afterExec", function(e) {
      if (e.command.name === "insertstring" && e.args === ".") {
        editor.execCommand("startAutocomplete");
      }
    });
    this.editor = editor;
  }
  
  setCode(kataId, kataDescription) {
    const kataUrl = `https://katas.tddbin.com/katas/${kataId}.js`;
    fetch(kataUrl)
      .then(response => response.text())
      .then(text => {
        // parse the `text` find the text `toFind` and take all lines AFTER `toFind`
        // that are indented the same depth as the first line after it is, and end when indentation is less.
        const lines = text.split(kataDescription)[1].split('\n').slice(1);
        const startIndent = lines[0].match(/^\s*/)[0];
        const endLine = lines.findIndex(line => line.match(/^\s*/)[0].length < startIndent.length);
        const code = lines.slice(0, endLine).map(s => s.trim()).join('\n');
        
        this.editor.setValue(code);
        this.editor.clearSelection();
        this.editor.selection.moveCursorTo(0, 0);
      });
  }

}

const updateEditorHeight = (editor) => {
  const lineCount = editor.session.getLength();
  const lineHeight = 1.1;
  const preventEditorBoxFromJumping = 0.1;
  editor.container.style.height = `${lineCount * lineHeight + preventEditorBoxFromJumping}rem`;
  editor.resize();
}

const runTests = (editor, $result) => {
  try {
    const f = new Function(editor.session.doc.getAllLines().join('\n'));
    f();
    $result.classList.remove('errors');
    $result.classList.add('success');
    $result.innerHTML = '🎉 All tests passed! Congrats!';
  } catch (e) {
    // print the e.message into the errors
    $result.classList.add('errors');
    $result.classList.remove('success');
    $result.innerHTML = '🚨 ' + e.message;
  }
}

customElements.define('kata-editor', KataEditor);
