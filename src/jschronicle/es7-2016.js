const stats = {
  builtins: {
    global: {
      properties: [],
      methods: [],
      constructors: [],
      functions: []
    },
    Reflect: {
      staticProperties: [],
      staticMethods: [
        // 'enumerate' has been removed
      ],
      instanceProperties: [],
      instanceMethods: [],
    },
    Array: {
      staticProperties: [],
      staticMethods: [],
      instanceProperties: [],
      instanceMethods: [
        'includes',
      ],
    },
  },
};
export {stats};
