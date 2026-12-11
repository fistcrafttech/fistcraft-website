(function () {
  'use strict';

  angular
    .module('fistCraftApp')
    .controller('ContactController', ContactController);

  ContactController.$inject = ['ContactService'];
  function ContactController(ContactService) {
    var vm = this;

    vm.topics = ['General enquiry', 'FIST Model', 'OpenFIST', 'Career Nucleus', 'Partnership'];
    vm.form = emptyForm();
    vm.sending = false;
    vm.submitted = false;
    vm.error = null;

    vm.showError = function (field) {
      return field && field.$invalid && (field.$touched || vm.attempted);
    };

    vm.submit = function (form) {
      vm.attempted = true;
      vm.error = null;
      if (form.$invalid) { return; }

      vm.sending = true;
      ContactService.submit(angular.copy(vm.form))
        .then(function () {
          vm.lastName = vm.form.name.split(' ')[0];
          vm.submitted = true;
        })
        .catch(function () {
          vm.error = 'Something went wrong. Please try again in a moment.';
        })
        .finally(function () { vm.sending = false; });
    };

    vm.reset = function () {
      vm.form = emptyForm();
      vm.attempted = false;
      vm.submitted = false;
    };

    function emptyForm() {
      return { name: '', email: '', topic: null, message: '' };
    }
  }
})();
