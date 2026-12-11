(function () {
  'use strict';

  angular
    .module('fistCraftApp')
    .controller('AboutController', AboutController);

  AboutController.$inject = ['about'];
  function AboutController(about) {
    var vm = this;
    vm.about = about;
  }
})();
