/*
const chronicle = {
  builtins:{
    'AggregateError': {},
    'Array': {},
    'ArrayBuffer': {},
    'AsyncFunction': {},
    'AsyncGenerator': {},
    'AsyncGeneratorFunction': {},
    'AsyncIterator': {},
    'Atomics': {},
    'BigInt': {},
    'BigInt64Array': {},
    'BigUint64Array': {},
    'Boolean': {},
    'DataView': {},
    'Date': {},
    'decodeURI()': {},
    'decodeURIComponent()': {},
    'encodeURI()': {},
    'encodeURIComponent()': {},
    'Error': {},
    'escape()Deprecated': {},
    'eval()': {},
    'EvalError': {},
    'FinalizationRegistry': {},
    'Float32Array': {},
    'Float64Array': {},
    'Function': {},
    'Generator': {},
    'GeneratorFunction': {},
    'globalThis': {},
    'Infinity': {},
    'Int16Array': {},
    'Int32Array': {},
    'Int8Array': {},
    'InternalErrorNon-standard': {},
    'Intl': {},
    'isFinite()': {},
    'isNaN()': {},
    'Iterator': {},
    'JSON': {},
    'Map': {},
    'Math': {},
    'NaN': {},
    'Number': {},
    'Object': {},
    'parseFloat()': {},
    'parseInt()': {},
    'Promise': {},
    'Proxy': {},
    'RangeError': {},
    'ReferenceError': {},
    'Reflect': {},
    'RegExp': {},
    'Set': {},
    'SharedArrayBuffer': {},
    'String': {},
    'Symbol': {},
    'SyntaxError': {},
    'TypedArray': {},
    'TypeError': {},
    'Uint16Array': {},
    'Uint32Array': {},
    'Uint8Array': {},
    'Uint8ClampedArray': {},
    'undefined': {},
    'unescape()Deprecated': {},
    'URIError': {},
    'WeakMap': {},
    'WeakRef': {},
    'WeakSet': {},
  },
  expressions: {
    'async function': {},
    'async function*': {},
    'class expression': {},
    'function expression': {},
    'function* expression': {},
  },
  operators: {
    Addition (+): {}},
    Addition assignment (+=): {}},
    Assignment (=): {},
    await: {},
    Bitwise AND (&): {},
    Bitwise AND assignment (&=): {},
    Bitwise NOT (~): {},
    Bitwise OR (|): {},
    Bitwise OR assignment (|=): {},
    Bitwise XOR (^): {},
    Bitwise XOR assignment (^=): {},
    Comma operator (,): {},
    Conditional (ternary) operator: {},
    Decrement (--): {},
    delete: {},
    Destructuring assignment: {},
    Division (/): {},
    Division assignment (/=): {},
    Equality (==): {},
    Exponentiation (**): {},
    Exponentiation assignment (**=): {},
    Greater than (>): {},
    Greater than or equal (>=): {},
    Grouping operator ( ): {},
    import.meta: {},
    import(): {},
    in: {},
    Increment (++): {},
    Inequality (!=): {},
    instanceof: {},
    Left shift (<<): {},
    Left shift assignment (<<=): {},
    Less than (<): {},
    Less than or equal (<=): {},
    Logical AND (&&): {},
    Logical AND assignment (&&=): {},
    Logical NOT (!): {},
    Logical OR (||): {},
    Logical OR assignment (||=): {},
    Multiplication (*): {},
    Multiplication assignment (*=): {},
    new: {},
    new.target: {},
    null: {},
    Nullish coalescing assignment (??=): {},
    Nullish coalescing operator (??): {},
    Object initializer: {},
    Operator precedence: {},
    Optional chaining (?.): {},
    Property accessors: {},
    Remainder (%): {},
    Remainder assignment (%=): {},
    Right shift (>>): {},
    Right shift assignment (>>=): {},
    Spread syntax (...): {},
    Strict equality (===): {},
    Strict inequality (!==): {},
    Subtraction (-): {},
    Subtraction assignment (-=): {},
    super: {},
    this: {},
    typeof: {},
    Unary negation (-): {},
    Unary plus (+): {},
    Unsigned right shift (>>>): {},
    Unsigned right shift assignment (>>>=): {},
    void operator: {},
    yield: {},
    yield*    
  },
  statements: {},
  declarations: {},
  functions: {},
  classes: {},
  // Regular expressions
  // Errors
  // Misc
}
*/

const chronicle = {
  ES1: {
    Array: {
      methods: [
        'join', 'reverse', 'sort', 'push', 'pop', 'shift', 'unshift', 'concat', 'slice', 'splice', 'toString'
      ],
      properties: ['length'],
    },
    String: {
      methods: [
        'charAt', 'charCodeAt', 'indexOf', 'lastIndexOf', 'split',
        'substring', 'toLowerCase', 'toUpperCase', 'toString', 'valueOf'
      ],
      properties: ['length'],
    },
    Object: {
      methods: [
        'toString', 'valueOf'
      ]
    },
    Function: {
      methods: [
        'toString', 'apply', 'call'
      ]
    },
    Boolean: {
      methods: [
        'toString', 'valueOf'
      ]
    },
    Number: {
      methods: [
        'toString', 'valueOf'
      ],
      properties: [
        'MAX_VALUE', 'MIN_VALUE', 'NaN', 'NEGATIVE_INFINITY', 'POSITIVE_INFINITY'
      ]
    },
    Date: {
      staticMethods: ['parse', 'UTC'],
      methods: [
        'toString', 'toDateString', 'toTimeString', 'toLocaleString',
        'toLocaleDateString', 'toLocaleTimeString', 'valueOf', 'getTime',
        'getYear', 'getFullYear', 'getUTCFullYear', 'getMonth', 'getUTCMonth',
        'getDate', 'getUTCDate', 'getDay', 'getUTCDay', 'getHours', 'getUTCHours',
        'getMinutes', 'getUTCMinutes', 'getSeconds', 'getUTCSeconds',
        'getMilliseconds', 'getUTCMilliseconds', 'getTimezoneOffset', 'setTime',
        'setMilliseconds', 'setUTCMilliseconds', 'setSeconds', 'setUTCSeconds',
        'setMinutes', 'setUTCMinutes', 'setHours', 'setUTCHours', 'setDate',
        'setUTCDate', 'setMonth', 'setUTCMonth', 'setFullYear', 'setUTCFullYear'
      ]
    },
    Math: {
      staticMethods: ['abs', 'acos', 'asin', 'atan', 'atan2', 'ceil', 'cos', 'exp', 'floor', 'log', 'max', 'min', 'pow', 'random', 'round', 'sin', 'sqrt', 'tan'],
    },
    RegExp: {
      methods: [
        'exec', 'test', 'toString'
      ],
      properties: [
        'source', 'global', 'ignoreCase', 'multiline', 'lastIndex'
      ]
    },
    Error: {
      properties: [
        'name', 'message'
      ]
    },
  },
  ES3: {
    Array: {},
    String: {},
    Object: {},
    Function: {},
    Boolean: {},
    Number: {},
    Date: {},
    Math: {},
    RegExp: {},
    Error: {}
  },
  ES5: {
    Array: {
      methods: ['indexOf', 'lastIndexOf', 'every', 'some', 'forEach', 'map', 'filter', 'reduce', 'reduceRight']
    },
    String: {
      methods: ['trim']
    },
    Object: {
      methods: ['create', 'defineProperty', 'defineProperties', 'getPrototypeOf', 'keys', 'seal', 'freeze', 'preventExtensions', 'isSealed', 'isFrozen', 'isExtensible', 'getOwnPropertyDescriptor', 'getOwnPropertyNames']
    },
    Function: {},
    Boolean: {},
    Number: {},
    Date: {},
    Math: {},
    RegExp: {},
    Error: {}
  },
  ES6: {
    Array: {
      methods: ['find', 'findIndex', 'fill', 'copyWithin', 'entries', 'keys', 'values'],
      staticMethods: ['from', 'of']
    },
    String: {
      methods: ['startsWith', 'endsWith', 'includes', 'repeat']
    },
    Object: {
      methods: ['assign', 'is', 'setPrototypeOf']
    },
    Function: {},
    Boolean: {},
    Number: {},
    Date: {},
    Math: {},
    RegExp: {},
    Error: {},
    Map: {
      methods: ['clear', 'delete', 'entries', 'forEach', 'get', 'has', 'keys', 'set', 'values'],
      properties: ['size']
    },
    Set: {
      methods: ['add', 'clear', 'delete', 'entries', 'forEach', 'has', 'keys', 'values'],
      properties: ['size']
    },
    WeakMap: {
      methods: ['delete', 'get', 'has', 'set']
    },
    WeakSet: {
      methods: ['add', 'delete', 'has']
    },
    Symbol: {
      // Symbol is a primitive type with static methods and well-known symbols
    },
  },
  ES2016: {
    // ES2016 (ES7) features for existing objects
    Array: {
      methods: ['includes']
    },
  },
  ES2017: {
    // ES2017 (ES8) features for existing objects
    Object: {
      methods: ['values', 'entries', 'getOwnPropertyDescriptors'],
      staticMethods: ['entries', 'values', 'getOwnPropertyDescriptors']
    },
    String: {
      methods: ['padStart', 'padEnd']
    },
    Array: {
      // No significant changes to Array in ES2017
    }
  },
  ES2018: {
    // ES2018 (ES9) features for existing objects
    RegExp: {
      properties: ['dotAll'], // Added the s (dotAll) flag
      methods: ['match', 'replace', 'search', 'split'] // RegExp methods added to String prototype
    },
    Promise: {
      staticMethods: ['finally'] // Added to Promise.prototype
    },
    Object: {
      staticMethods: ['spread'] // Spread properties in Object literals
    },
    Array: {
      // No significant changes to Array in ES2018
    }
  },
  ES2019: {
    // ES2019 (ES10) features for existing objects
    Array: {
      methods: ['flat', 'flatMap']
    },
    Object: {
      staticMethods: ['fromEntries'] // Converts a list of key-value pairs into an object
    },
    String: {
      methods: ['trimStart', 'trimEnd']
    },
    Symbol: {
      staticMethods: ['description'] // Added to Symbol.prototype
    },
  },
  ES2020: {
    // ES2020 (ES11) features for existing objects
    String: {
      methods: ['matchAll'] // New method for matching strings against a regular expression
    },
    BigInt: {
      staticMethods: ['asIntN', 'asUintN'],
    },
    Promise: {
      staticMethods: ['allSettled']
    },
  },
  ES2021: {
    // ES2021 (ES12) features for existing objects
    String: {
      methods: ['replaceAll']
    },
    Promise: {
      staticMethods: ['any'] // Added to Promise
    }
  },
  ES2022: {
    // ES13
    Array: {
      methods: ['at']
    },
    String: {},
    Object: {},
    Function: {},
    Boolean: {},
    Number: {},
    Date: {},
    Math: {},
    RegExp: {},
    Error: {}
  },
  ES2023: {
    Array: {},
    String: {},
    Object: {},
    Function: {},
    Boolean: {},
    Number: {},
    Date: {},
    Math: {},
    RegExp: {},
    Error: {}
  },
};

const facts = {
  ES1: [
    'First edition of ECMAScript, standardized in 1997.',
    'Defined Array, String, Object, Function, Boolean, Number, Date, Math, RegExp, Error, and the global object.',
    'Introduced the concept of prototypes, already then.',
    'Already in this version, `eval` is a property of the global object 🤷🏻.',
  ],
  ES2: [
    'Second edition of ECMAScript, standardized in 1998.',
    'No significant changes to version 1. [Wikipedia](https://en.wikipedia.org/wiki/ECMAScript_version_history) says mainly "editorial changes to keep [...] aligned with ISO/IEC 16262".',
  ],
  ES3: [
    'Third edition of ECMAScript, standardized in 1999.',
    'Added try/catch, regular expressions, better string handling, new control statements, and more.',
    'Introduced the concept of strict mode.',
  ],
  ES4: [
    'Fourth edition of ECMAScript, standardized in 2008.',
  ],
  ES5: [
    'Fifth edition of ECMAScript, standardized in 2009.',
  ],
  ES6: [
    'Sixth edition of ECMAScript, standardized in 2015.',
    'Also known as ECMAScript 2015.',
    'Added let, const, arrow functions, classes, modules, promises, and more.',
  ],
  ES2016: [
    'Seventh edition of ECMAScript, standardized in 2016.',
    'Added the `includes` method to Array.',
  ],
  ES2017: [
    'Eighth edition of ECMAScript, standardized in 2017.',
    'Added `Object.values`, `Object.entries`, `Object.getOwnPropertyDescriptors`, `String.padStart`, `String.padEnd`, and more.',
  ],
  ES2018: [
    'Ninth edition of ECMAScript, standardized in 2018.',
    'Added `RegExp.dotAll`, `RegExp.match`, `RegExp.replace`, `RegExp.search`, `RegExp.split`, `Promise.prototype.finally`, `Object.spread`, and more.',
  ],
  ES2019: [
    'Tenth edition of ECMAScript, standardized in 2019.',
    'Added `Array.flat`, `Array.flatMap`, `Object.fromEntries`, `String.trimStart`, `String.trimEnd`, `Symbol.description`, and more.',
  ],
  ES2020: [
    'Eleventh edition of ECMAScript, standardized in 2020.',
    'Added `String.matchAll`, `BigInt.asIntN`, `BigInt.asUintN`, `Promise.allSettled`, and more.',
  ],
  ES2021: [
    'Twelfth edition of ECMAScript, standardized in 2021.',
    'Added `String.replaceAll`, `Promise.any`, and more.',
  ],
  ES2022: [
    'Thirteenth edition of ECMAScript, standardized in 2022.',
    'Added `Array.at`.',
  ],
  ES2023: [
    'Fourteenth edition of ECMAScript, standardized in 2023.',
  ],
}

export {chronicle, facts};