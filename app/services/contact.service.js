(function () {
  'use strict';

  angular
    .module('fistCraftApp')
    .factory('ContactService', ContactService);

  ContactService.$inject = ['$q', '$timeout', '$log'];
  function ContactService($q, $timeout, $log) {
    return { submit: submit };

    function submit(payload) {
      $log.info('ContactService (stub): would submit', payload);
      return $timeout(function () { return { ok: true }; }, 600);
    }
  }
})();
