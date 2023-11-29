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

export {stats};
