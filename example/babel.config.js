const path = require('path');
const pkg = require('../package.json');

const sourceDirectory =
  path.resolve(__dirname, '..', pkg['react-native-builder-bob'].source) +
  path.sep;

module.exports = {
  presets: ['babel-preset-expo'],
  overrides: [
    {
      // Metro also loads this config without a filename to calculate its cache key.
      include: (filename) => filename?.startsWith(sourceDirectory) ?? false,
      presets: [
        [
          'module:react-native-builder-bob/babel-preset',
          { supportsStaticESM: true },
        ],
      ],
    },
  ],
};
