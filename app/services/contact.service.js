(function () {
  'use strict';

  angular
    .module('fistCraftApp')
    .factory('ContactService', ContactService);

  ContactService.$inject = ['$http', '$q', '$log', 'APP_CONFIG'];
  function ContactService($http, $q, $log, APP_CONFIG) {
    var config = APP_CONFIG.contact;

    return { submit: submit };

    function submit(form) {
      var payload = {
        name: form.name,
        email: form.email,
        message: form.message,
        _subject: config.subject,
        _template: 'table',
        _honey: form.website
      };

      return $http
        .post(config.endpoint + config.recipient, payload, { headers: { Accept: 'application/json' } })
        .then(function (response) {
          var data = response.data || {};
          if (data.success === true || data.success === 'true') {
            return data;
          }
          $log.error('ContactService: message was not accepted', data.message);
          return $q.reject(data);
        })
        .catch(function (error) {
          $log.error('ContactService: failed to send message', error);
          return $q.reject(error);
        });
    }
  }
})();
