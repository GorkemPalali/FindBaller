/**
 * Metro configuration for React Native
 * https://github.com/facebook/metro
 */

const {getDefaultConfig, mergeConfig} = require('@react-native/metro-config');

const defaultConfig = getDefaultConfig(__dirname);

// Work around Metro config validation warnings by stripping unstable watcher flags.
const sanitizedConfig = {...defaultConfig};
if (sanitizedConfig.watcher) {
  const {watcher} = sanitizedConfig;
  delete watcher.unstable_lazySha1;
  delete watcher.unstable_autoSaveCache;
  sanitizedConfig.watcher = watcher;
}

module.exports = sanitizedConfig;
