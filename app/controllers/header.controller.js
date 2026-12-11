(function () {
  'use strict';

  angular
    .module('fistCraft.layout')
    .controller('HeaderController', HeaderController);

  HeaderController.$inject = ['$scope', '$window', '$transitions', 'NAV_ITEMS'];
  function HeaderController($scope, $window, $transitions, NAV_ITEMS) {
    var vm = this;

    vm.navItems = NAV_ITEMS;
    vm.menuOpen = false;
    vm.isScrolled = false;

    vm.toggleMenu = function () { vm.menuOpen = !vm.menuOpen; };
    vm.closeMenu = function () { vm.menuOpen = false; };

    var win = angular.element($window);
    function onScroll() {
      var scrolled = $window.pageYOffset > 20;
      if (scrolled !== vm.isScrolled) {
        $scope.$applyAsync(function () { vm.isScrolled = scrolled; });
      }
    }
    win.on('scroll', onScroll);

    var offTransition = $transitions.onSuccess({}, vm.closeMenu);

    $scope.$on('$destroy', function () {
      win.off('scroll', onScroll);
      offTransition();
    });
  }
})();
