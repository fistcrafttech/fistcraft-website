(function () {
  'use strict';

  angular
    .module('fistCraft.layout')
    .constant('NAV_ITEMS', [
      { label: 'Home', state: 'home' },
      { label: 'FIST Model', state: 'fist-model' },
      { label: 'Career Nucleus', state: 'career-nucleus' },
      { label: 'About', state: 'about' },
      { label: 'Contact', state: 'contact', /*isCta: true*/ }
    ])
    .constant('FOOTER_LINKS', [
      {
        heading: 'Platform',
        links: [
          { label: 'Overview', state: 'home' },
          { label: 'The Challenge', state: 'problem' },
          { label: 'The 5-Step FIST Model', state: 'fist-model' },
          { label: 'OpenFIST Platform', state: 'openfist' },
          { label: 'Future Scope', state: 'future-scope' }
        ]
      },
      {
        heading: 'Company',
        links: [
          { label: 'About FistCraft', state: 'about' },
          { label: 'Career Nucleus', state: 'career-nucleus' },
          { label: 'Contact Us', state: 'contact' }
        ]
      }
    ]);
})();
