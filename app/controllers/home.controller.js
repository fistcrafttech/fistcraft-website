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
    vm.highlights = [
      {
        code: '01',
        title: 'The Challenge',
        description: 'Limited awareness and external pressures push aspirants onto mismatched career paths, resulting in frustration and stalled growth.',
        state: 'problem',
        linkLabel: 'Read the problem statement'
      },
      {
        code: '02',
        title: 'The FIST Model',
        description: 'A structured 5-pillar framework (Explore, Plan, Learn, Connect and Act) engineered for sustainable personal and professional progress.',
        state: 'fist-model',
        linkLabel: 'Explore the 5 pillars'
      },
      {
        code: '03',
        title: 'OpenFIST & Scale',
        description: 'A free, open-access platform bringing the FIST framework to everyone, built to scale across any domain or industry.',
        state: 'openfist',
        linkLabel: 'View OpenFIST features'
      }
    ];
  }
})();
