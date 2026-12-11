(function () {
  'use strict';

  angular
    .module('fistCraftApp')
    .controller('ProblemController', ProblemController);

  ProblemController.$inject = ['painPoints'];
  function ProblemController(painPoints) {
    var vm = this;
    vm.statement = painPoints.statement;
    vm.points = painPoints.points;
  }
})();
