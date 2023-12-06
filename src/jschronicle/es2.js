const meta = {
  name: 'es2',
  longName: 'ECMAScript 2',
  publishedAt: ['August', 1998],
  specUrl: 'https://www.ecma-international.org/wp-content/uploads/ECMA-262_2nd_edition_august_1998.pdf',
};

const stats = {
  builtins: {
    global: {
      properties: [],
      methods: [],
      constructors: [],
      functions: []
    },

    Array: {
      staticProperties: [],
      instanceProperties: [],
      instanceMethods: [],
    },
    Boolean: {
      staticProperties: [],
      staticMethods: [],
      instanceProperties: [],
      instanceMethods: [],
    },
    Date: {
      staticProperties: [],
      staticMethods: [],
      instanceProperties: [],
      instanceMethods: [],
    },
    Function: {
      staticProperties: [],
      instanceProperties: [
        // 'arguments' seems to have been removed, it was still in ES1
      ],
      instanceMethods: [],
    },
    Math: {
      staticProperties: [],
      staticMethods: [],
      instanceProperties: [],
      instanceMethods: [],
    },
    Number: {
      staticProperties: [],
      staticMethods: [],
      instanceProperties: [],
      instanceMethods: [],
    },
    Object: {
      staticProperties: [],
      instanceProperties: [],
      instanceMethods: [],
    },
    String: {
      staticProperties: [],
      staticMethods: [],
      instanceProperties: [],
      instanceMethods: [],
    },
  },
};

export {stats, meta};
