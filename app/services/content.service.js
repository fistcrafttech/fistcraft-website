(function () {
  'use strict';

  angular
    .module('fistCraftApp')
    .factory('ContentService', ContentService);

  ContentService.$inject = ['$http', '$q', '$log', 'APP_CONFIG', 'versioned'];
  function ContentService($http, $q, $log, APP_CONFIG, versioned) {
    return {
      getHomeSlides: function () { return get('home-slides'); },
      getFistSteps: function () { return get('fist-steps'); },
      getPainPoints: function () { return get('pain-points'); },
      getOpenFistFeatures: function () { return get('openfist-features'); },
      getFutureDomains: function () { return get('future-domains'); },
      getAbout: function () { return get('about'); }
    };

    function get(resource) {
      return $http
        .get(versioned(APP_CONFIG.dataPath + resource + '.json'), { cache: true })
        .then(function (response) { return response.data; })
        .catch(function (error) {
          $log.error('ContentService: failed to load "' + resource + '"', error);
          return $q.reject(error);
        });
    }
  }
})();
