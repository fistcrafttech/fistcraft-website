(function () {
  'use strict';

  angular
    .module('fistCraftApp')
    .controller('HomeController', HomeController);

  HomeController.$inject = ['steps', 'slides'];
  function HomeController(steps, slides) {
    var vm = this;

    vm.slides = slides;
    vm.steps = steps;
  }
})();
