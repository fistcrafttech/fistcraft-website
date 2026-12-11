(function (angular) {
  'use strict';

  var fistCraftApp = angular.module('fistCraftApp');

  fistCraftApp.config(['$stateProvider', '$urlRouterProvider', 'versioned', function ($stateProvider, $urlRouterProvider, versioned) {
    $urlRouterProvider.otherwise('/404');

    $stateProvider
      .state('home', {
        url: '/',
        templateUrl: versioned('app/views/home.html'),
        controller: 'HomeController',
        controllerAs: 'vm',
        data: { title: 'Craft Your Future' },
        resolve: {
          loadMyCtrl: ['$ocLazyLoad', function ($ocLazyLoad) {
            return $ocLazyLoad.load({
              name: 'fistCraftApp',
              serie: true,
              files: [
                'assets/css/home.css',
                'app/services/content.service.js',
                'app/directives/hero-carousel.directive.js',
                'app/controllers/home.controller.js'
              ].map(versioned)
            });
          }],
          slides: ['loadMyCtrl', '$injector', function (loadMyCtrl, $injector) {
            return $injector.get('ContentService').getHomeSlides();
          }],
          steps: ['loadMyCtrl', '$injector', function (loadMyCtrl, $injector) {
            return $injector.get('ContentService').getFistSteps();
          }]
        }
      })
      .state('fist-model', {
        url: '/fist-model',
        templateUrl: versioned('app/views/fist-model.html'),
        controller: 'FistModelController',
        controllerAs: 'vm',
        data: { title: 'The FIST Model' },
        resolve: {
          loadMyCtrl: ['$ocLazyLoad', function ($ocLazyLoad) {
            return $ocLazyLoad.load({
              name: 'fistCraftApp',
              serie: true,
              files: [
                'assets/css/fist-model.css',
                'app/services/content.service.js',
                'app/controllers/fist-model.controller.js'
              ].map(versioned)
            });
          }],
          steps: ['loadMyCtrl', '$injector', function (loadMyCtrl, $injector) {
            return $injector.get('ContentService').getFistSteps();
          }]
        }
      })
      .state('career-nucleus', {
        url: '/career-nucleus',
        templateUrl: versioned('app/views/career-nucleus.html'),
        controller: 'CareerNucleusController',
        controllerAs: 'vm',
        data: { title: 'Career Nucleus' },
        resolve: {
          loadMyCtrl: ['$ocLazyLoad', function ($ocLazyLoad) {
            return $ocLazyLoad.load({
              name: 'fistCraftApp',
              serie: true,
              files: [
                'assets/css/career-nucleus.css',
                'app/controllers/career-nucleus.controller.js'
              ].map(versioned)
            });
          }]
        }
      })
      .state('about', {
        url: '/about',
        templateUrl: versioned('app/views/about.html'),
        controller: 'AboutController',
        controllerAs: 'vm',
        data: { title: 'About Us' },
        resolve: {
          loadMyCtrl: ['$ocLazyLoad', function ($ocLazyLoad) {
            return $ocLazyLoad.load({
              name: 'fistCraftApp',
              serie: true,
              files: [
                'assets/css/about.css',
                'app/services/content.service.js',
                'app/controllers/about.controller.js'
              ].map(versioned)
            });
          }],
          about: ['loadMyCtrl', '$injector', function (loadMyCtrl, $injector) {
            return $injector.get('ContentService').getAbout();
          }]
        }
      })
      .state('problem', {
        url: '/problem',
        templateUrl: versioned('app/views/problem.html'),
        controller: 'ProblemController',
        controllerAs: 'vm',
        data: { title: 'The Challenge' },
        resolve: {
          loadMyCtrl: ['$ocLazyLoad', function ($ocLazyLoad) {
            return $ocLazyLoad.load({
              name: 'fistCraftApp',
              serie: true,
              files: [
                'assets/css/problem.css',
                'app/services/content.service.js',
                'app/controllers/problem.controller.js'
              ].map(versioned)
            });
          }],
          painPoints: ['loadMyCtrl', '$injector', function (loadMyCtrl, $injector) {
            return $injector.get('ContentService').getPainPoints();
          }]
        }
      })
      .state('openfist', {
        url: '/openfist',
        templateUrl: versioned('app/views/openfist.html'),
        controller: 'OpenFistController',
        controllerAs: 'vm',
        data: { title: 'OpenFIST Platform' },
        resolve: {
          loadMyCtrl: ['$ocLazyLoad', function ($ocLazyLoad) {
            return $ocLazyLoad.load({
              name: 'fistCraftApp',
              serie: true,
              files: [
                'assets/css/openfist.css',
                'app/services/content.service.js',
                'app/controllers/openfist.controller.js'
              ].map(versioned)
            });
          }],
          features: ['loadMyCtrl', '$injector', function (loadMyCtrl, $injector) {
            return $injector.get('ContentService').getOpenFistFeatures();
          }]
        }
      })
      .state('future-scope', {
        url: '/future-scope',
        templateUrl: versioned('app/views/future-scope.html'),
        controller: 'FutureScopeController',
        controllerAs: 'vm',
        data: { title: 'Future Scope' },
        resolve: {
          loadMyCtrl: ['$ocLazyLoad', function ($ocLazyLoad) {
            return $ocLazyLoad.load({
              name: 'fistCraftApp',
              serie: true,
              files: [
                'assets/css/future-scope.css',
                'app/services/content.service.js',
                'app/controllers/future-scope.controller.js'
              ].map(versioned)
            });
          }],
          domains: ['loadMyCtrl', '$injector', function (loadMyCtrl, $injector) {
            return $injector.get('ContentService').getFutureDomains();
          }]
        }
      })
      .state('contact', {
        url: '/contact',
        templateUrl: versioned('app/views/contact.html'),
        controller: 'ContactController',
        controllerAs: 'vm',
        data: { title: 'Contact Us' },
        resolve: {
          loadMyCtrl: ['$ocLazyLoad', function ($ocLazyLoad) {
            return $ocLazyLoad.load({
              name: 'fistCraftApp',
              serie: true,
              files: [
                'assets/css/contact.css',
                'app/services/contact.service.js',
                'app/controllers/contact.controller.js'
              ].map(versioned)
            });
          }]
        }
      })
      .state('not-found', {
        url: '/404',
        templateUrl: versioned('app/views/not-found.html'),
        controller: 'NotFoundController',
        controllerAs: 'vm',
        data: { title: 'Page Not Found' },
        resolve: {
          loadMyCtrl: ['$ocLazyLoad', function ($ocLazyLoad) {
            return $ocLazyLoad.load({
              name: 'fistCraftApp',
              serie: true,
              files: [
                'assets/css/not-found.css',
                'app/controllers/not-found.controller.js'
              ].map(versioned)
            });
          }]
        }
      });
  }]);

  fistCraftApp.run(['$rootScope', '$state', '$stateParams', '$transitions', '$window', '$log', 'APP_CONFIG', 'versioned',
    function ($rootScope, $state, $stateParams, $transitions, $window, $log, APP_CONFIG, versioned) {
      $rootScope.$state = $state;
      $rootScope.$stateParams = $stateParams;
      $rootScope.pageTitle = APP_CONFIG.name + ' | ' + APP_CONFIG.tagline;
      $rootScope.routeLoading = false;
      $rootScope.layoutViews = {
        header: versioned('app/views/header.html'),
        footer: versioned('app/views/footer.html')
      };

      $transitions.onStart({}, function () {
        $rootScope.routeLoading = true;
      });

      $transitions.onSuccess({}, function (transition) {
        var data = transition.to().data;
        $rootScope.routeLoading = false;
        if (data && data.title) {
          $rootScope.pageTitle = data.title + APP_CONFIG.titleSuffix;
        }
        $window.scrollTo(0, 0);
      });

      $transitions.onError({}, function (transition) {
        var error = transition.error();
        if (error && error.type !== 2) {
          $rootScope.routeLoading = false;
        }
        if (error && error.type === 6 && transition.to().name !== 'not-found') {
          $log.error('State failed to load:', transition.to().name, error.detail);
          $state.go('not-found', null, { location: 'replace' });
        }
      });

      $state.defaultErrorHandler(angular.noop);
    }
  ]);
})(window.angular);
