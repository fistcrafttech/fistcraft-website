(function () {
  'use strict';

  var RING_RADIUS = 40;

  angular
    .module('fistCraftApp')
    .controller('FistModelController', FistModelController);

  FistModelController.$inject = ['steps'];
  function FistModelController(steps) {
    var vm = this;
    var circumference = 2 * Math.PI * RING_RADIUS;

    vm.steps = steps;
    vm.nodes = steps.map(toNode);
    vm.selected = steps[0];

    vm.select = function (step) { vm.selected = step; };
    vm.next = function () { move(1); };
    vm.previous = function () { move(-1); };
    vm.isLast = function () { return vm.selected === steps[steps.length - 1]; };
    vm.progressArc = function () {
      var completed = (steps.indexOf(vm.selected) + 1) / steps.length;
      return (circumference * completed).toFixed(2) + ' ' + circumference.toFixed(2);
    };

    function move(offset) {
      var index = steps.indexOf(vm.selected) + offset;
      vm.selected = steps[(index + steps.length) % steps.length];
    }

    function toNode(step, index) {
      var angle = (index / steps.length) * 2 * Math.PI - Math.PI / 2;
      return {
        step: step,
        position: {
          left: (50 + RING_RADIUS * Math.cos(angle)).toFixed(2) + '%',
          top: (50 + RING_RADIUS * Math.sin(angle)).toFixed(2) + '%'
        }
      };
    }
  }
})();
