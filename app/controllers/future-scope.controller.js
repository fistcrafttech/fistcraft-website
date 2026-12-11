(function () {
  'use strict';

  angular
    .module('fistCraftApp')
    .controller('FutureScopeController', FutureScopeController);

  FutureScopeController.$inject = ['domains'];
  function FutureScopeController(domains) {
    var vm = this;
    vm.vision = domains.vision;
    vm.domains = domains.domains;
  }
})();
