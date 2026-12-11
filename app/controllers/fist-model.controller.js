(function () {
  'use strict';

  angular
    .module('fistCraftApp')
    .controller('FistModelController', FistModelController);

  FistModelController.$inject = ['steps'];
  function FistModelController(steps) {
    var vm = this;

    vm.steps = steps;
    vm.pyramidOrder = steps.slice().reverse();
    vm.selected = steps[0];

    vm.select = function (step) { vm.selected = step; };
    vm.next = function () { move(1); };
    vm.previous = function () { move(-1); };

    function move(offset) {
      var index = steps.indexOf(vm.selected) + offset;
      if (index >= 0 && index < steps.length) {
        vm.selected = steps[index];
      }
    }
  }
})();
