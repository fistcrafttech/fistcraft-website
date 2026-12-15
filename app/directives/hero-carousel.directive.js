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
    var hovered = false;
    var focused = false;
    var SWIPE_THRESHOLD = 40;
    var DEFAULT_DELAY = 6000;
    var listeners = {
      pointerenter: onPointerEnter,
      pointerleave: onPointerLeave,
      focusin: onFocusIn,
      focusout: onFocusOut,
      touchstart: onTouchStart,
      touchend: onTouchEnd
    };

    vm.current = 0;
    vm.direction = 'next';
    vm.stopped = !!($window.matchMedia && $window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    vm.$onInit = function () {
      vm.delay = parseInt(vm.interval, 10) || DEFAULT_DELAY;
      angular.forEach(listeners, function (handler, name) { $element.on(name, handler); });
      sync();
    };

    vm.$onDestroy = function () {
      stop();
      angular.forEach(listeners, function (handler, name) { $element.off(name, handler); });
    };

    vm.goTo = function (index) {
      if (index !== vm.current) {
        show(index, index > vm.current ? 'next' : 'prev');
      }
    };

    vm.next = function () { show(vm.current + 1, 'next'); };
    vm.prev = function () { show(vm.current - 1, 'prev'); };

    vm.togglePlay = function () {
      vm.stopped = !vm.stopped;
      if (!vm.stopped) {
        hovered = false;
        focused = false;
      }
      sync();
    };

    vm.onKeydown = function (event) {
      if (event.key === 'ArrowRight') {
        vm.next();
      } else if (event.key === 'ArrowLeft') {
        vm.prev();
      }
    };

    vm.isActive = function (index) { return index === vm.current; };
    vm.isPlaying = function () { return timer !== null; };

    function show(index, direction) {
      var count = vm.slides.length;
      vm.direction = direction;
      vm.current = (index + count) % count;
      sync();
    }

    function sync() {
      stop();
      if (!vm.stopped && !hovered && !focused && vm.slides && vm.slides.length > 1) {
        timer = $interval(vm.next, vm.delay, 1);
      }
    }

    function stop() {
      if (timer) {
        $interval.cancel(timer);
        timer = null;
      }
    }

    function onPointerEnter(event) {
      if (event.pointerType === 'mouse') {
        hovered = true;
        $scope.$applyAsync(sync);
      }
    }

    function onPointerLeave() {
      if (hovered) {
        hovered = false;
        $scope.$applyAsync(sync);
      }
    }

    function onFocusIn(event) {
      if (!focused && event.target.matches(':focus-visible')) {
        focused = true;
        $scope.$applyAsync(sync);
      }
    }

    function onFocusOut(event) {
      if (focused && !$element[0].contains(event.relatedTarget)) {
        focused = false;
        $scope.$applyAsync(sync);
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
