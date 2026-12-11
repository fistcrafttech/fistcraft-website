(function () {
  'use strict';

  var VERSION = '1.0.2';

  function versioned(path) {
    return path + '?v=' + VERSION;
  }

  angular.module('fistCraft.layout', []);

  angular
    .module('fistCraftApp', ['ui.router', 'oc.lazyLoad'])
    .constant('APP_CONFIG', {
      name: 'FistCraft',
      version: VERSION,
      tagline: 'EXPLORE • PLAN • LEARN • CONNECT • ACT',
      titleSuffix: ' | FistCraft',
      dataPath: 'data/'
    })
    .constant('versioned', versioned)
    .config(configureApp)
    .config(configureLazyModules);

  configureApp.$inject = ['$locationProvider', '$compileProvider'];
  function configureApp($locationProvider, $compileProvider) {
    $locationProvider.hashPrefix('!');
    $compileProvider.debugInfoEnabled(false);
  }

  configureLazyModules.$inject = ['$ocLazyLoadProvider'];
  function configureLazyModules($ocLazyLoadProvider) {
    $ocLazyLoadProvider.config({
      debug: false,
      events: false,
      modules: [
        {
          name: 'fistCraft.layout',
          serie: true,
          files: [
            'app/constants/navigation.constants.js',
            'app/controllers/header.controller.js',
            'app/controllers/footer.controller.js',
            'assets/css/header.css',
            'assets/css/footer.css'
          ].map(versioned)
        }
      ]
    });
  }
})();
