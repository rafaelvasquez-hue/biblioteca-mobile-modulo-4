// Pruebas unitarias del reducer real de la app, en el navegador del equipo de desarrollo.
module.exports = function(config) {
  config.set({
    basePath: '',
    frameworks: ['jasmine'],
    files: ['tests/**/*.spec.ts'],
    preprocessors: { 'tests/**/*.spec.ts': ['esbuild'] },
    esbuild: { target: 'es2022', sourcemap: 'inline' },
    reporters: ['progress', 'junit'],
    junitReporter: { outputDir: 'reports', outputFile: 'junit.xml', useBrowserName: false, suite: 'Modulo 4 Redux' },
    browsers: ['jsdom'], hostname: '127.0.0.1',
    singleRun: true,
    autoWatch: false,
    browserNoActivityTimeout: 60000
  });
};
