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
      ]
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
      // Math is a static object; it doesn't have instance methods/properties.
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
    // Global functions like parseInt, parseFloat, etc.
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
    Error: {}
  },
  ES2016: {
    Array: {
      methods: ['includes']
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
  ES2017: {
    Array: {},
    String: {
      methods: ['padStart', 'padEnd']
    },
    Object: {
      methods: ['values', 'entries', 'getOwnPropertyDescriptors']
    },
    Function: {},
    Boolean: {},
    Number: {},
    Date: {},
    Math: {},
    RegExp: {},
    Error: {}
  },
  ES2018: {
    Array: {
      methods: ['flat', 'flatMap']
    },
    String: {},
    Object: {
      additionalFeatures: ['Rest/Spread Properties']
    },
    Function: {},
    Boolean: {},
    Number: {},
    Date: {},
    Math: {},
    RegExp: {},
    Error: {}
  },
  ES2019: {
    Array: {},
    String: {
      methods: ['trimStart', 'trimEnd', 'trimLeft', 'trimRight']
    },
    Object: {},
    Function: {},
    Boolean: {},
    Number: {},
    Date: {},
    Math: {},
    RegExp: {},
    Error: {}
  },
  ES2020: {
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
  ES2021: {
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
  ES2022: {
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

export {chronicle};