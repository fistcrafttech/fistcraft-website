(function () {
  'use strict';

  angular
    .module('fistCraft.layout')
    .controller('FooterController', FooterController);

  FooterController.$inject = ['APP_CONFIG', 'FOOTER_LINKS'];
  function FooterController(APP_CONFIG, FOOTER_LINKS) {
    var vm = this;

    vm.year = new Date().getFullYear();
    vm.tagline = APP_CONFIG.tagline;
    vm.columns = FOOTER_LINKS;
  }
})();
