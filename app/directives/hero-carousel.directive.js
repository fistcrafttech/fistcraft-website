(function () {
  'use strict';

  angular
    .module('fistCraftApp')
    .directive('fcHeroCarousel', fcHeroCarousel);

  fcHeroCarousel.$inject = ['versioned'];
  function fcHeroCarousel(versioned) {
    return {
      restrict: 'E',
      scope: {
        slides: '<',
        interval: '@?'
      },
      templateUrl: versioned('app/views/hero-carousel.html'),
      controller: HeroCarouselController,
      controllerAs: 'carousel',
      bindToController: true
    };
  }

  HeroCarouselController.$inject = ['$scope', '$element', '$interval', '$window'];
  function HeroCarouselController($scope, $element, $interval, $window) {
    var vm = this;
    var timer = null;
    var touchStartX = null;
    var SWIPE_THRESHOLD = 40;
    var reduceMotion = !!($window.matchMedia && $window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    vm.current = 0;
    vm.paused = false;

    vm.$onInit = function () {
      vm.delay = parseInt(vm.interval, 10) || 6000;
      $element.on('focusin', onFocusIn);
      $element.on('focusout', onFocusOut);
      $element.on('touchstart', onTouchStart);
      $element.on('touchend', onTouchEnd);
      start();
    };

    vm.$onDestroy = function () {
      stop();
      $element.off('focusin', onFocusIn);
      $element.off('focusout', onFocusOut);
      $element.off('touchstart', onTouchStart);
      $element.off('touchend', onTouchEnd);
    };

    vm.goTo = function (index) {
      var count = vm.slides.length;
      vm.current = (index + count) % count;
      restart();
    };

    vm.next = function () { vm.goTo(vm.current + 1); };
    vm.prev = function () { vm.goTo(vm.current - 1); };

    vm.pause = function () {
      vm.paused = true;
      stop();
    };

    vm.resume = function () {
      vm.paused = false;
      start();
    };

    vm.onKeydown = function (event) {
      if (event.key === 'ArrowRight') {
        vm.next();
      } else if (event.key === 'ArrowLeft') {
        vm.prev();
      }
    };

    vm.isActive = function (index) {
      return index === vm.current;
    };

    function start() {
      if (reduceMotion || timer || !vm.slides || vm.slides.length < 2) {
        return;
      }
      timer = $interval(function () {
        vm.current = (vm.current + 1) % vm.slides.length;
      }, vm.delay);
    }

    function stop() {
      if (timer) {
        $interval.cancel(timer);
        timer = null;
      }
    }

    function restart() {
      stop();
      if (!vm.paused) {
        start();
      }
    }

    function onFocusIn(event) {
      var target = event.target;
      if (target.matches && target.matches(':focus-visible')) {
        $scope.$applyAsync(vm.pause);
      }
    }

    function onFocusOut(event) {
      if (!$element[0].contains(event.relatedTarget)) {
        $scope.$applyAsync(vm.resume);
      }
    }

    function onTouchStart(event) {
      touchStartX = event.changedTouches[0].clientX;
    }

    function onTouchEnd(event) {
      if (touchStartX === null) {
        return;
      }
      var deltaX = event.changedTouches[0].clientX - touchStartX;
      touchStartX = null;
      if (Math.abs(deltaX) > SWIPE_THRESHOLD) {
        $scope.$applyAsync(deltaX < 0 ? vm.next : vm.prev);
      }
    }
  }
})();
