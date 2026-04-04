module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      [
        'babel-preset-expo',
        {
          // Иначе пресет сам подставит worklets или reanimated — совпадёт с плагином ниже.
          reanimated: false,
          worklets: false,
        },
      ],
    ],
    // В Reanimated 4 этот путь — алиас на react-native-worklets/plugin (один и тот же код).
    // Второй раз worklets подключать нельзя.
    plugins: ['react-native-reanimated/plugin'],
  };
};
