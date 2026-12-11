(function () {
  'use strict';

  angular
    .module('fistCraftApp')
    .controller('CareerNucleusController', CareerNucleusController);

  CareerNucleusController.$inject = [];
  function CareerNucleusController() {
    var vm = this;

    vm.intro = 'The heart of your career journey with FistCraft. Details coming soon.';
  }
})();
