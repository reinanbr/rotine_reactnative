// Metro config - pode ser estendido para monorepo futuramente
const { getDefaultConfig } = require('expo/metro-config');
const config = getDefaultConfig(__dirname);
module.exports = config;
