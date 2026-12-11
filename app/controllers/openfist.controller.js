(function () {
  'use strict';

  angular
    .module('fistCraftApp')
    .controller('OpenFistController', OpenFistController);

  OpenFistController.$inject = ['features'];
  function OpenFistController(features) {
    var vm = this;
    vm.features = features;
  }
})();
