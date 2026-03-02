/******/ (function(modules) { // webpackBootstrap
/******/ 	// The module cache
/******/ 	var installedModules = {};
/******/
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/
/******/ 		// Check if module is in cache
/******/ 		if(installedModules[moduleId]) {
/******/ 			return installedModules[moduleId].exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = installedModules[moduleId] = {
/******/ 			i: moduleId,
/******/ 			l: false,
/******/ 			exports: {}
/******/ 		};
/******/
/******/ 		// Execute the module function
/******/ 		modules[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/
/******/ 		// Flag the module as loaded
/******/ 		module.l = true;
/******/
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/
/******/
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = modules;
/******/
/******/ 	// expose the module cache
/******/ 	__webpack_require__.c = installedModules;
/******/
/******/ 	// define getter function for harmony exports
/******/ 	__webpack_require__.d = function(exports, name, getter) {
/******/ 		if(!__webpack_require__.o(exports, name)) {
/******/ 			Object.defineProperty(exports, name, { enumerable: true, get: getter });
/******/ 		}
/******/ 	};
/******/
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = function(exports) {
/******/ 		if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 			Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 		}
/******/ 		Object.defineProperty(exports, '__esModule', { value: true });
/******/ 	};
/******/
/******/ 	// create a fake namespace object
/******/ 	// mode & 1: value is a module id, require it
/******/ 	// mode & 2: merge all properties of value into the ns
/******/ 	// mode & 4: return value when already ns object
/******/ 	// mode & 8|1: behave like require
/******/ 	__webpack_require__.t = function(value, mode) {
/******/ 		if(mode & 1) value = __webpack_require__(value);
/******/ 		if(mode & 8) return value;
/******/ 		if((mode & 4) && typeof value === 'object' && value && value.__esModule) return value;
/******/ 		var ns = Object.create(null);
/******/ 		__webpack_require__.r(ns);
/******/ 		Object.defineProperty(ns, 'default', { enumerable: true, value: value });
/******/ 		if(mode & 2 && typeof value != 'string') for(var key in value) __webpack_require__.d(ns, key, function(key) { return value[key]; }.bind(null, key));
/******/ 		return ns;
/******/ 	};
/******/
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = function(module) {
/******/ 		var getter = module && module.__esModule ?
/******/ 			function getDefault() { return module['default']; } :
/******/ 			function getModuleExports() { return module; };
/******/ 		__webpack_require__.d(getter, 'a', getter);
/******/ 		return getter;
/******/ 	};
/******/
/******/ 	// Object.prototype.hasOwnProperty.call
/******/ 	__webpack_require__.o = function(object, property) { return Object.prototype.hasOwnProperty.call(object, property); };
/******/
/******/ 	// __webpack_public_path__
/******/ 	__webpack_require__.p = "";
/******/
/******/
/******/ 	// Load entry module and return exports
/******/ 	return __webpack_require__(__webpack_require__.s = 0);
/******/ })
/************************************************************************/
/******/ ({

/***/ "./src/js/bundle.js":
/*!**************************!*\
  !*** ./src/js/bundle.js ***!
  \**************************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _components_base_components_navigation__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./components/base-components/navigation */ "./src/js/components/base-components/navigation.js");
/* harmony import */ var _components_common_components_imageSwapper__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./components/common-components/imageSwapper */ "./src/js/components/common-components/imageSwapper.js");
/* harmony import */ var _components_common_components_gallery__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./components/common-components/gallery */ "./src/js/components/common-components/gallery.js");
/* harmony import */ var _components_common_components_elementReveal__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./components/common-components/elementReveal */ "./src/js/components/common-components/elementReveal.js");




Object(_components_base_components_navigation__WEBPACK_IMPORTED_MODULE_0__["default"])();
Object(_components_common_components_imageSwapper__WEBPACK_IMPORTED_MODULE_1__["default"])();
Object(_components_common_components_gallery__WEBPACK_IMPORTED_MODULE_2__["default"])();
if ($('.children-reveal')[0]) {
  Object(_components_common_components_elementReveal__WEBPACK_IMPORTED_MODULE_3__["childrenReveal"])();
}
if ($('.single-reveal')[0]) {
  Object(_components_common_components_elementReveal__WEBPACK_IMPORTED_MODULE_3__["singleReveal"])();
}
if ($('.fade-reveal')[0]) {
  Object(_components_common_components_elementReveal__WEBPACK_IMPORTED_MODULE_3__["fadeReveal"])();
}
if ($('.parallax-mirror')) {
  Object(_components_common_components_elementReveal__WEBPACK_IMPORTED_MODULE_3__["parallaxReveal"])();
}

// helper for checking page
function pageChecker(pageClass) {
  return $('#content').hasClass(pageClass);
}

// make img tag svgs targetable by css
$("img.svg").each(function () {
  var $img = jQuery(this);
  var attributes = $img.prop("attributes");
  var imgURL = $img.attr("src");
  $.get(imgURL, function (data) {
    var $svg = $(data).find('svg');
    $svg = $svg.removeAttr('xmlns:a');
    $.each(attributes, function () {
      $svg.attr(this.name, this.value);
    });
    $img.replaceWith($svg);
  });
});
if (!$('a').hasClass('external')) {
  // Add smooth scrolling to all links
  var offset;
  $('a').on('click', function (event) {
    if ($(window))
      // Make sure this.hash has a value before overriding default behavior
      if (this.hash !== "") {
        // Prevent default anchor click behavior
        event.preventDefault();

        // Store hash
        var hash = this.hash;

        // Using jQuery's animate() method to add smooth page scroll
        // The optional number (800) specifies the number of milliseconds it takes to scroll to the specified area
        $('html, body').animate({
          scrollTop: $(hash).offset().top + 10,
          easing: "easeInOutQuart"
        }, 500, function () {
          // Add hash (#) to URL when done scrolling (default click behavior)
          window.location.hash = hash;
        });
      } // End if
  });
}

/***/ }),

/***/ "./src/js/components/base-components/debounce.js":
/*!*******************************************************!*\
  !*** ./src/js/components/base-components/debounce.js ***!
  \*******************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
var debounce = function debounce(func, wait, immediate) {
  var timeout;
  return function executedFunction() {
    var context = this;
    var args = arguments;
    var later = function later() {
      timeout = null;
      if (!immediate) func.apply(context, args);
    };
    var callNow = immediate && !timeout;
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
    if (callNow) func.apply(context, args);
  };
};
/* harmony default export */ __webpack_exports__["default"] = (debounce);

// use like this
// $(window).on('resize', debounce(function () {
//     // do stuff here
// }, 250));

/***/ }),

/***/ "./src/js/components/base-components/navigation.js":
/*!*********************************************************!*\
  !*** ./src/js/components/base-components/navigation.js ***!
  \*********************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _common_components_bodyLock__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../common-components/bodyLock */ "./src/js/components/common-components/bodyLock.js");

var navigation = function navigation() {
  //alert('nav');

  var menuTrigger = '.menu-trigger';
  $(menuTrigger).on('click', function () {
    $('.site-menu').fadeToggle('fast').css('display', 'flex');
    Object(_common_components_bodyLock__WEBPACK_IMPORTED_MODULE_0__["default"])();
  });
};
/* harmony default export */ __webpack_exports__["default"] = (navigation);

/***/ }),

/***/ "./src/js/components/common-components/bodyLock.js":
/*!*********************************************************!*\
  !*** ./src/js/components/common-components/bodyLock.js ***!
  \*********************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
var bodyLock = function bodyLock() {
  $('body').toggleClass('body-lock');
};
/* harmony default export */ __webpack_exports__["default"] = (bodyLock);

/***/ }),

/***/ "./src/js/components/common-components/elementReveal.js":
/*!**************************************************************!*\
  !*** ./src/js/components/common-components/elementReveal.js ***!
  \**************************************************************/
/*! exports provided: childrenReveal, singleReveal, fadeReveal, parallaxReveal */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "childrenReveal", function() { return childrenReveal; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "singleReveal", function() { return singleReveal; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "fadeReveal", function() { return fadeReveal; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "parallaxReveal", function() { return parallaxReveal; });
var controller = new ScrollMagic.Controller();
var childrenReveal = function childrenReveal() {
  var childrenRevealWrapper = '.children-reveal';
  var childrenRevealChild = '.children-reveal-child';
  $(childrenRevealWrapper).each(function () {
    var self = this;
    var childrenRevealWrapperScene = new ScrollMagic.Scene({
      triggerElement: self,
      triggerHook: .75,
      offset: 0,
      duration: 0,
      reverse: false
    }).addTo(controller);
    childrenRevealWrapperScene.on('start', function () {
      TweenMax.staggerFromTo($(self).find(childrenRevealChild), 2, {
        y: 75,
        opacity: 0
      }, {
        y: 0,
        opacity: 1,
        ease: Expo.easeOut
      }, .1);
    });
  });
};
var singleReveal = function singleReveal() {
  var singleReveal = '.single-reveal';
  $(singleReveal).each(function () {
    var self = this;
    var singleRevealScene = new ScrollMagic.Scene({
      triggerElement: self,
      triggerHook: .75,
      offset: 0,
      duration: 0,
      reverse: false
    }).addTo(controller);
    singleRevealScene.on('start', function () {
      TweenMax.fromTo($(self), 2, {
        y: 75,
        opacity: 0
      }, {
        y: 0,
        opacity: 1,
        ease: Expo.easeOut
      });
    });
  });
};
var fadeReveal = function fadeReveal() {
  var fadeReveal = '.fade-reveal';
  $(fadeReveal).each(function () {
    var self = this;
    var fadeRevealScene = new ScrollMagic.Scene({
      triggerElement: self,
      triggerHook: .75,
      offset: 0,
      duration: 0,
      reverse: false
    }).addTo(controller);
    fadeRevealScene.on('start', function () {
      TweenMax.fromTo($(self), 2, {
        opacity: 0
      }, {
        opacity: 1,
        ease: Expo.easeOut
      });
    });
  });
};
var parallaxReveal = function parallaxReveal() {
  var parallaxReveal = '.parallax-mirror';
  $(parallaxReveal).each(function () {
    var self = this;
    var parallaxRevealScene = new ScrollMagic.Scene({
      triggerElement: self,
      triggerHook: .75,
      offset: 0,
      duration: 0,
      reverse: false
    }).addTo(controller);
    parallaxRevealScene.on('start', function () {
      TweenMax.fromTo($(self), 2, {
        opacity: 0
      }, {
        opacity: 1,
        ease: Expo.easeOut
      });
    });
  });
};


/***/ }),

/***/ "./src/js/components/common-components/gallery.js":
/*!********************************************************!*\
  !*** ./src/js/components/common-components/gallery.js ***!
  \********************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _base_components_debounce__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../base-components/debounce */ "./src/js/components/base-components/debounce.js");
/* harmony import */ var _common_components_bodyLock__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../common-components/bodyLock */ "./src/js/components/common-components/bodyLock.js");

var controller = new ScrollMagic.Controller();

var gallery = function gallery() {
  var galleryItem = '.gallery-item';
  var galleryItemModal = '.gallery-item-modal';
  var galleryNextButton = '.gallery-next';
  var galleryPrevButton = '.gallery-prev';
  var gallerymodalClose = '.gallery-modal-close';
  $(document).ready(function () {
    var itemId = 1;
    var modalId = 1;
    var numItems = $(galleryItem).length;
    var currentItemId;
    var incriment = 1;
    //alert(numItems);

    $(galleryItem).each(function () {
      var id = itemId;
      $(this).attr('id', id);
      ++itemId;
    });
    $(galleryItemModal).each(function () {
      var id = 'modal-' + modalId;
      $(this).attr('id', id);
      ++modalId;
    });
    $(galleryItem).click(function () {
      var itemId = $(this).attr('id');
      var modalId = '#modal-' + itemId;
      currentItemId = itemId;
      $(modalId).fadeIn();
      //bodyLock();
    });

    $(gallerymodalClose).on('click', function () {
      //bodyLock();
      $(galleryItemModal).fadeOut();
      $(galleryItemModal).removeClass("active");
    });
    function nextGalleryItem() {
      var nextItemId = parseInt(currentItemId, 10) + parseInt(incriment, 10);
      if (nextItemId > numItems) {
        //there is no next loop back
        $('#modal-' + currentItemId).fadeOut();
        $('#modal-1').fadeIn();
        currentItemId = 1;
      } else {
        $('#modal-' + currentItemId).fadeOut();
        $('#modal-' + nextItemId).fadeIn();
        ++currentItemId;
      }
      ;
    }
    ;
    function prevGalleryItem() {
      var prevItemId = parseInt(currentItemId, 10) - parseInt(incriment, 10);
      if (prevItemId < 1) {
        //there is no next loop back
        $('#modal-' + currentItemId).fadeOut();
        $('#modal-' + numItems).fadeIn();
        currentItemId = numItems;
      } else {
        $('#modal-' + currentItemId).fadeOut();
        $('#modal-' + prevItemId).fadeIn();
        --currentItemId;
      }
      ;
    }
    ;
    $("body").keydown(function (e) {
      // left arrow
      if ((e.keyCode || e.which) == 37) {
        // do something
        console.log('left');
        prevGalleryItem();
      }
      // right arrow
      if ((e.keyCode || e.which) == 39) {
        // do something
        console.log('right');
        nextGalleryItem();
      }
    });
    $(galleryNextButton).click(nextGalleryItem);
    $(galleryPrevButton).click(prevGalleryItem);
  });
};
/* harmony default export */ __webpack_exports__["default"] = (gallery);

/***/ }),

/***/ "./src/js/components/common-components/imageSwapper.js":
/*!*************************************************************!*\
  !*** ./src/js/components/common-components/imageSwapper.js ***!
  \*************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _base_components_debounce__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../base-components/debounce */ "./src/js/components/base-components/debounce.js");

var controller = new ScrollMagic.Controller();

// swap image urls for devices
var imageSwapper = function imageSwapper() {
  var image = '.image';
  $(window).on('resize load', Object(_base_components_debounce__WEBPACK_IMPORTED_MODULE_0__["default"])(function () {
    $(image).each(function () {
      var self = this;
      if ($(self).data('desktop-url') && $(self).data('mobile-url') && $(self).data('tablet-url')) {
        console.log('Mobile & Tablet');
        if ($(window).width() < 400) {
          $(self).children().attr('src', $(self).data('mobile-url'));
        } else if ($(window).width() < 768) {
          $(self).children().attr('src', $(self).data('tablet-url'));
        } else {
          $(self).children().attr('src', $(self).data('desktop-url'));
        }
      } else if ($(self).data('desktop-url') && $(self).data('tablet-url')) {
        console.log('Tablet Only');
        if ($(window).width() < 768) {
          $(self).children().attr('src', $(self).data('tablet-url'));
        } else {
          $(self).children().attr('src', $(self).data('desktop-url'));
        }
      } else if ($(self).data('desktop-url') && $(self).data('mobile-url')) {
        console.log('Mobile Only');
        if ($(window).width() < 400) {
          $(self).children().attr('src', $(self).data('mobile-url'));
        } else {
          $(self).children().attr('src', $(self).data('desktop-url'));
        }
      } else {
        $(self).children().attr('src', $(self).data('desktop-url'));
      }
    });
  }, 50));
};
/* harmony default export */ __webpack_exports__["default"] = (imageSwapper);

/***/ }),

/***/ 0:
/*!********************************!*\
  !*** multi ./src/js/bundle.js ***!
  \********************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! /Users/jennyschuler/Sites/localhost/jennyschuler/wp-content/themes/jennyschuler 8.0/src/js/bundle.js */"./src/js/bundle.js");


/***/ })

/******/ });
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8vd2VicGFjay9ib290c3RyYXAiLCJ3ZWJwYWNrOi8vLy4vc3JjL2pzL2J1bmRsZS5qcyIsIndlYnBhY2s6Ly8vLi9zcmMvanMvY29tcG9uZW50cy9iYXNlLWNvbXBvbmVudHMvZGVib3VuY2UuanMiLCJ3ZWJwYWNrOi8vLy4vc3JjL2pzL2NvbXBvbmVudHMvYmFzZS1jb21wb25lbnRzL25hdmlnYXRpb24uanMiLCJ3ZWJwYWNrOi8vLy4vc3JjL2pzL2NvbXBvbmVudHMvY29tbW9uLWNvbXBvbmVudHMvYm9keUxvY2suanMiLCJ3ZWJwYWNrOi8vLy4vc3JjL2pzL2NvbXBvbmVudHMvY29tbW9uLWNvbXBvbmVudHMvZWxlbWVudFJldmVhbC5qcyIsIndlYnBhY2s6Ly8vLi9zcmMvanMvY29tcG9uZW50cy9jb21tb24tY29tcG9uZW50cy9nYWxsZXJ5LmpzIiwid2VicGFjazovLy8uL3NyYy9qcy9jb21wb25lbnRzL2NvbW1vbi1jb21wb25lbnRzL2ltYWdlU3dhcHBlci5qcyJdLCJuYW1lcyI6WyJuYXZpZ2F0aW9uIiwiaW1hZ2VTd2FwcGVyIiwiZ2FsbGVyeSIsIiQiLCJjaGlsZHJlblJldmVhbCIsInNpbmdsZVJldmVhbCIsImZhZGVSZXZlYWwiLCJwYXJhbGxheFJldmVhbCIsInBhZ2VDaGVja2VyIiwicGFnZUNsYXNzIiwiaGFzQ2xhc3MiLCJlYWNoIiwiJGltZyIsImpRdWVyeSIsImF0dHJpYnV0ZXMiLCJwcm9wIiwiaW1nVVJMIiwiYXR0ciIsImdldCIsImRhdGEiLCIkc3ZnIiwiZmluZCIsInJlbW92ZUF0dHIiLCJuYW1lIiwidmFsdWUiLCJyZXBsYWNlV2l0aCIsIm9mZnNldCIsIm9uIiwiZXZlbnQiLCJ3aW5kb3ciLCJoYXNoIiwicHJldmVudERlZmF1bHQiLCJhbmltYXRlIiwic2Nyb2xsVG9wIiwidG9wIiwiZWFzaW5nIiwibG9jYXRpb24iLCJkZWJvdW5jZSIsImZ1bmMiLCJ3YWl0IiwiaW1tZWRpYXRlIiwidGltZW91dCIsImV4ZWN1dGVkRnVuY3Rpb24iLCJjb250ZXh0IiwiYXJncyIsImFyZ3VtZW50cyIsImxhdGVyIiwiYXBwbHkiLCJjYWxsTm93IiwiY2xlYXJUaW1lb3V0Iiwic2V0VGltZW91dCIsIm1lbnVUcmlnZ2VyIiwiZmFkZVRvZ2dsZSIsImNzcyIsImJvZHlMb2NrIiwidG9nZ2xlQ2xhc3MiLCJjb250cm9sbGVyIiwiU2Nyb2xsTWFnaWMiLCJDb250cm9sbGVyIiwiY2hpbGRyZW5SZXZlYWxXcmFwcGVyIiwiY2hpbGRyZW5SZXZlYWxDaGlsZCIsInNlbGYiLCJjaGlsZHJlblJldmVhbFdyYXBwZXJTY2VuZSIsIlNjZW5lIiwidHJpZ2dlckVsZW1lbnQiLCJ0cmlnZ2VySG9vayIsImR1cmF0aW9uIiwicmV2ZXJzZSIsImFkZFRvIiwiVHdlZW5NYXgiLCJzdGFnZ2VyRnJvbVRvIiwieSIsIm9wYWNpdHkiLCJlYXNlIiwiRXhwbyIsImVhc2VPdXQiLCJzaW5nbGVSZXZlYWxTY2VuZSIsImZyb21UbyIsImZhZGVSZXZlYWxTY2VuZSIsInBhcmFsbGF4UmV2ZWFsU2NlbmUiLCJnYWxsZXJ5SXRlbSIsImdhbGxlcnlJdGVtTW9kYWwiLCJnYWxsZXJ5TmV4dEJ1dHRvbiIsImdhbGxlcnlQcmV2QnV0dG9uIiwiZ2FsbGVyeW1vZGFsQ2xvc2UiLCJkb2N1bWVudCIsInJlYWR5IiwiaXRlbUlkIiwibW9kYWxJZCIsIm51bUl0ZW1zIiwibGVuZ3RoIiwiY3VycmVudEl0ZW1JZCIsImluY3JpbWVudCIsImlkIiwiY2xpY2siLCJmYWRlSW4iLCJmYWRlT3V0IiwicmVtb3ZlQ2xhc3MiLCJuZXh0R2FsbGVyeUl0ZW0iLCJuZXh0SXRlbUlkIiwicGFyc2VJbnQiLCJwcmV2R2FsbGVyeUl0ZW0iLCJwcmV2SXRlbUlkIiwia2V5ZG93biIsImUiLCJrZXlDb2RlIiwid2hpY2giLCJjb25zb2xlIiwibG9nIiwiaW1hZ2UiLCJ3aWR0aCIsImNoaWxkcmVuIl0sIm1hcHBpbmdzIjoiO1FBQUE7UUFDQTs7UUFFQTtRQUNBOztRQUVBO1FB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Y2VzQ29udGVudCI6WyIgXHQvLyBUaGUgbW9kdWxlIGNhY2hlXG4gXHR2YXIgaW5zdGFsbGVkTW9kdWxlcyA9IHt9O1xuXG4gXHQvLyBUaGUgcmVxdWlyZSBmdW5jdGlvblxuIFx0ZnVuY3Rpb24gX193ZWJwYWNrX3JlcXVpcmVfXyhtb2R1bGVJZCkge1xuXG4gXHRcdC8vIENoZWNrIGlmIG1vZHVsZSBpcyBpbiBjYWNoZVxuIFx0XHRpZihpbnN0YWxsZWRNb2R1bGVzW21vZHVsZUlkXSkge1xuIFx0XHRcdHJldHVybiBpbnN0YWxsZWRNb2R1bGVzW21vZHVsZUlkXS5leHBvcnRzO1xuIFx0XHR9XG4gXHRcdC8vIENyZWF0ZSBhIG5ldyBtb2R1bGUgKGFuZCBwdXQgaXQgaW50byB0aGUgY2FjaGUpXG4gXHRcdHZhciBtb2R1bGUgPSBpbnN0YWxsZWRNb2R1bGVzW21vZHVsZUlkXSA9IHtcbiBcdFx0XHRpOiBtb2R1bGVJZCxcbiBcdFx0XHRsOiBmYWxzZSxcbiBcdFx0XHRleHBvcnRzOiB7fVxuIFx0XHR9O1xuXG4gXHRcdC8vIEV4ZWN1dGUgdGhlIG1vZHVsZSBmdW5jdGlvblxuIFx0XHRtb2R1bGVzW21vZHVsZUlkXS5jYWxsKG1vZHVsZS5leHBvcnRzLCBtb2R1bGUsIG1vZHVsZS5leHBvcnRzLCBfX3dlYnBhY2tfcmVxdWlyZV9fKTtcblxuIFx0XHQvLyBGbGFnIHRoZSBtb2R1bGUgYXMgbG9hZGVkXG4gXHRcdG1vZHVsZS5sID0gdHJ1ZTtcblxuIFx0XHQvLyBSZXR1cm4gdGhlIGV4cG9ydHMgb2YgdGhlIG1vZHVsZVxuIFx0XHRyZXR1cm4gbW9kdWxlLmV4cG9ydHM7XG4gXHR9XG5cblxuIFx0Ly8gZXhwb3NlIHRoZSBtb2R1bGVzIG9iamVjdCAoX193ZWJwYWNrX21vZHVsZXNfXylcbiBcdF9fd2VicGFja19yZXF1aXJlX18ubSA9IG1vZHVsZXM7XG5cbiBcdC8vIGV4cG9zZSB0aGUgbW9kdWxlIGNhY2hlXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLmMgPSBpbnN0YWxsZWRNb2R1bGVzO1xuXG4gXHQvLyBkZWZpbmUgZ2V0dGVyIGZ1bmN0aW9uIGZvciBoYXJtb255IGV4cG9ydHNcbiBcdF9fd2VicGFja19yZXF1aXJlX18uZCA9IGZ1bmN0aW9uKGV4cG9ydHMsIG5hbWUsIGdldHRlcikge1xuIFx0XHRpZighX193ZWJwYWNrX3JlcXVpcmVfXy5vKGV4cG9ydHMsIG5hbWUpKSB7XG4gXHRcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIG5hbWUsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBnZXR0ZXIgfSk7XG4gXHRcdH1cbiBcdH07XG5cbiBcdC8vIGRlZmluZSBfX2VzTW9kdWxlIG9uIGV4cG9ydHNcbiBcdF9fd2VicGFja19yZXF1aXJlX18uciA9IGZ1bmN0aW9uKGV4cG9ydHMpIHtcbiBcdFx0aWYodHlwZW9mIFN5bWJvbCAhPT0gJ3VuZGVmaW5lZCcgJiYgU3ltYm9sLnRvU3RyaW5nVGFnKSB7XG4gXHRcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFN5bWJvbC50b1N0cmluZ1RhZywgeyB2YWx1ZTogJ01vZHVsZScgfSk7XG4gXHRcdH1cbiBcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsICdfX2VzTW9kdWxlJywgeyB2YWx1ZTogdHJ1ZSB9KTtcbiBcdH07XG5cbiBcdC8vIGNyZWF0ZSBhIGZha2UgbmFtZXNwYWNlIG9iamVjdFxuIFx0Ly8gbW9kZSAmIDE6IHZhbHVlIGlzIGEgbW9kdWxlIGlkLCByZXF1aXJlIGl0XG4gXHQvLyBtb2RlICYgMjogbWVyZ2UgYWxsIHByb3BlcnRpZXMgb2YgdmFsdWUgaW50byB0aGUgbnNcbiBcdC8vIG1vZGUgJiA0OiByZXR1cm4gdmFsdWUgd2hlbiBhbHJlYWR5IG5zIG9iamVjdFxuIFx0Ly8gbW9kZSAmIDh8MTogYmVoYXZlIGxpa2UgcmVxdWlyZVxuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy50ID0gZnVuY3Rpb24odmFsdWUsIG1vZGUpIHtcbiBcdFx0aWYobW9kZSAmIDEpIHZhbHVlID0gX193ZWJwYWNrX3JlcXVpcmVfXyh2YWx1ZSk7XG4gXHRcdGlmKG1vZGUgJiA4KSByZXR1cm4gdmFsdWU7XG4gXHRcdGlmKChtb2RlICYgNCkgJiYgdHlwZW9mIHZhbHVlID09PSAnb2JqZWN0JyAmJiB2YWx1ZSAmJiB2YWx1ZS5fX2VzTW9kdWxlKSByZXR1cm4gdmFsdWU7XG4gXHRcdHZhciBucyA9IE9iamVjdC5jcmVhdGUobnVsbCk7XG4gXHRcdF9fd2VicGFja19yZXF1aXJlX18ucihucyk7XG4gXHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShucywgJ2RlZmF1bHQnLCB7IGVudW1lcmFibGU6IHRydWUsIHZhbHVlOiB2YWx1ZSB9KTtcbiBcdFx0aWYobW9kZSAmIDIgJiYgdHlwZW9mIHZhbHVlICE9ICdzdHJpbmcnKSBmb3IodmFyIGtleSBpbiB2YWx1ZSkgX193ZWJwYWNrX3JlcXVpcmVfXy5kKG5zLCBrZXksIGZ1bmN0aW9uKGtleSkgeyByZXR1cm4gdmFsdWVba2V5XTsgfS5iaW5kKG51bGwsIGtleSkpO1xuIFx0XHRyZXR1cm4gbnM7XG4gXHR9O1xuXG4gXHQvLyBnZXREZWZhdWx0RXhwb3J0IGZ1bmN0aW9uIGZvciBjb21wYXRpYmlsaXR5IHdpdGggbm9uLWhhcm1vbnkgbW9kdWxlc1xuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5uID0gZnVuY3Rpb24obW9kdWxlKSB7XG4gXHRcdHZhciBnZXR0ZXIgPSBtb2R1bGUgJiYgbW9kdWxlLl9fZXNNb2R1bGUgP1xuIFx0XHRcdGZ1bmN0aW9uIGdldERlZmF1bHQoKSB7IHJldHVybiBtb2R1bGVbJ2RlZmF1bHQnXTsgfSA6XG4gXHRcdFx0ZnVuY3Rpb24gZ2V0TW9kdWxlRXhwb3J0cygpIHsgcmV0dXJuIG1vZHVsZTsgfTtcbiBcdFx0X193ZWJwYWNrX3JlcXVpcmVfXy5kKGdldHRlciwgJ2EnLCBnZXR0ZXIpO1xuIFx0XHRyZXR1cm4gZ2V0dGVyO1xuIFx0fTtcblxuIFx0Ly8gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLm8gPSBmdW5jdGlvbihvYmplY3QsIHByb3BlcnR5KSB7IHJldHVybiBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGwob2JqZWN0LCBwcm9wZXJ0eSk7IH07XG5cbiBcdC8vIF9fd2VicGFja19wdWJsaWNfcGF0aF9fXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLnAgPSBcIlwiO1xuXG5cbiBcdC8vIExvYWQgZW50cnkgbW9kdWxlIGFuZCByZXR1cm4gZXhwb3J0c1xuIFx0cmV0dXJuIF9fd2VicGFja19yZXF1aXJlX18oX193ZWJwYWNrX3JlcXVpcmVfXy5zID0gMCk7XG4iLCJpbXBvcnQgbmF2aWdhdGlvbiBmcm9tIFwiLi9jb21wb25lbnRzL2Jhc2UtY29tcG9uZW50cy9uYXZpZ2F0aW9uXCI7XG5pbXBvcnQgaW1hZ2VTd2FwcGVyIGZyb20gXCIuL2NvbXBvbmVudHMvY29tbW9uLWNvbXBvbmVudHMvaW1hZ2VTd2FwcGVyXCI7XG5pbXBvcnQgZ2FsbGVyeSBmcm9tIFwiLi9jb21wb25lbnRzL2NvbW1vbi1jb21wb25lbnRzL2dhbGxlcnlcIjtcbmltcG9ydCB7XG4gIGNoaWxkcmVuUmV2ZWFsLFxuICBzaW5nbGVSZXZlYWwsXG4gIGZhZGVSZXZlYWwsXG4gIHBhcmFsbGF4UmV2ZWFsXG59IGZyb20gXCIuL2NvbXBvbmVudHMvY29tbW9uLWNvbXBvbmVudHMvZWxlbWVudFJldmVhbFwiO1xuXG5uYXZpZ2F0aW9uKCk7XG5pbWFnZVN3YXBwZXIoKTtcbmdhbGxlcnkoKTtcblxuaWYgKCQoJy5jaGlsZHJlbi1yZXZlYWwnKVswXSkge1xuICAgIGNoaWxkcmVuUmV2ZWFsKCk7XG4gIH1cblxuaWYgKCQoJy5zaW5nbGUtcmV2ZWFsJylbMF0pIHtcbiAgICBzaW5nbGVSZXZlYWwoKTtcbiAgfVxuXG5pZiAoJCgnLmZhZGUtcmV2ZWFsJylbMF0pIHtcbiAgICBmYWRlUmV2ZWFsKCk7XG4gIH1cblxuaWYgKCQoJy5wYXJhbGxheC1taXJyb3InKSkge1xuICAgIHBhcmFsbGF4UmV2ZWFsKCk7XG4gIH1cblxuXG4vLyBoZWxwZXIgZm9yIGNoZWNraW5nIHBhZ2VcbmZ1bmN0aW9uIHBhZ2VDaGVja2VyKHBhZ2VDbGFzcykge1xuICAgIHJldHVybiAkKCcjY29udGVudCcpLmhhc0NsYXNzKHBhZ2VDbGFzcylcbn1cblxuLy8gbWFrZSBpbWcgdGFnIHN2Z3MgdGFyZ2V0YWJsZSBieSBjc3NcbiQoXCJpbWcuc3ZnXCIpLmVhY2goZnVuY3Rpb24gKCkge1xuICAgIHZhciAkaW1nID0galF1ZXJ5KHRoaXMpO1xuICAgIHZhciBhdHRyaWJ1dGVzID0gJGltZy5wcm9wKFwiYXR0cmlidXRlc1wiKTtcbiAgICB2YXIgaW1nVVJMID0gJGltZy5hdHRyKFwic3JjXCIpO1xuXG4gICAgJC5nZXQoaW1nVVJMLCBmdW5jdGlvbiAoZGF0YSkge1xuICAgICAgICB2YXIgJHN2ZyA9ICQoZGF0YSkuZmluZCgnc3ZnJyk7XG4gICAgICAgICRzdmcgPSAkc3ZnLnJlbW92ZUF0dHIoJ3htbG5zOmEnKTtcbiAgICAgICAgJC5lYWNoKGF0dHJpYnV0ZXMsIGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICAgICRzdmcuYXR0cih0aGlzLm5hbWUsIHRoaXMudmFsdWUpO1xuICAgICAgICB9KTtcbiAgICAgICAgJGltZy5yZXBsYWNlV2l0aCgkc3ZnKTtcbiAgICB9KTtcbn0pO1xuXG5cbmlmICghJCgnYScpLmhhc0NsYXNzKCdleHRlcm5hbCcpKSB7XG4gICAgLy8gQWRkIHNtb290aCBzY3JvbGxpbmcgdG8gYWxsIGxpbmtzXG4gICAgdmFyIG9mZnNldDtcbiAgICAkKCdhJykub24oJ2NsaWNrJywgZnVuY3Rpb24gKGV2ZW50KSB7XG4gICAgICAgIGlmICgkKHdpbmRvdykpXG4gICAgICAgICAgICAvLyBNYWtlIHN1cmUgdGhpcy5oYXNoIGhhcyBhIHZhbHVlIGJlZm9yZSBvdmVycmlkaW5nIGRlZmF1bHQgYmVoYXZpb3JcbiAgICAgICAgICAgIGlmICh0aGlzLmhhc2ggIT09IFwiXCIpIHtcbiAgICAgICAgICAgICAgICAvLyBQcmV2ZW50IGRlZmF1bHQgYW5jaG9yIGNsaWNrIGJlaGF2aW9yXG4gICAgICAgICAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcblxuICAgICAgICAgICAgICAgIC8vIFN0b3JlIGhhc2hcbiAgICAgICAgICAgICAgICB2YXIgaGFzaCA9IHRoaXMuaGFzaDtcblxuICAgICAgICAgICAgICAgIC8vIFVzaW5nIGpRdWVyeSdzIGFuaW1hdGUoKSBtZXRob2QgdG8gYWRkIHNtb290aCBwYWdlIHNjcm9sbFxuICAgICAgICAgICAgICAgIC8vIFRoZSBvcHRpb25hbCBudW1iZXIgKDgwMCkgc3BlY2lmaWVzIHRoZSBudW1iZXIgb2YgbWlsbGlzZWNvbmRzIGl0IHRha2VzIHRvIHNjcm9sbCB0byB0aGUgc3BlY2lmaWVkIGFyZWFcbiAgICAgICAgICAgICAgICAkKCdodG1sLCBib2R5JykuYW5pbWF0ZSh7XG4gICAgICAgICAgICAgICAgICAgIHNjcm9sbFRvcDogJChoYXNoKS5vZmZzZXQoKS50b3AgKyAxMCxcbiAgICAgICAgICAgICAgICAgICAgZWFzaW5nOiBcImVhc2VJbk91dFF1YXJ0XCIsXG4gICAgICAgICAgICAgICAgfSwgNTAwLCBmdW5jdGlvbiAoKSB7XG5cbiAgICAgICAgICAgICAgICAgICAgLy8gQWRkIGhhc2ggKCMpIHRvIFVSTCB3aGVuIGRvbmUgc2Nyb2xsaW5nIChkZWZhdWx0IGNsaWNrIGJlaGF2aW9yKVxuICAgICAgICAgICAgICAgICAgICB3aW5kb3cubG9jYXRpb24uaGFzaCA9IGhhc2g7XG4gICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICB9IC8vIEVuZCBpZlxuICAgIH0pO1xufVxuIiwibGV0IGRlYm91bmNlID0gKGZ1bmMsIHdhaXQsIGltbWVkaWF0ZSkgPT4ge1xuICAgIHZhciB0aW1lb3V0O1xuICAgIHJldHVybiBmdW5jdGlvbiBleGVjdXRlZEZ1bmN0aW9uKCkge1xuICAgICAgICB2YXIgY29udGV4dCA9IHRoaXM7XG4gICAgICAgIHZhciBhcmdzID0gYXJndW1lbnRzO1xuICAgICAgICB2YXIgbGF0ZXIgPSBmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgICB0aW1lb3V0ID0gbnVsbDtcblxuICAgICAgICAgICAgaWYgKCFpbW1lZGlhdGUpIGZ1bmMuYXBwbHkoY29udGV4dCwgYXJncyk7XG4gICAgICAgIH07XG4gICAgICAgIHZhciBjYWxsTm93ID0gaW1tZWRpYXRlICYmICF0aW1lb3V0O1xuICAgICAgICBjbGVhclRpbWVvdXQodGltZW91dCk7XG4gICAgICAgIHRpbWVvdXQgPSBzZXRUaW1lb3V0KGxhdGVyLCB3YWl0KTtcbiAgICAgICAgaWYgKGNhbGxOb3cpIGZ1bmMuYXBwbHkoY29udGV4dCwgYXJncyk7XG4gICAgfTtcbn07XG5cbmV4cG9ydCBkZWZhdWx0IGRlYm91bmNlO1xuXG4vLyB1c2UgbGlrZSB0aGlzXG4vLyAkKHdpbmRvdykub24oJ3Jlc2l6ZScsIGRlYm91bmNlKGZ1bmN0aW9uICgpIHtcbi8vICAgICAvLyBkbyBzdHVmZiBoZXJlXG4vLyB9LCAyNTApKTsiLCJpbXBvcnQgYm9keUxvY2sgZnJvbSBcIi4uL2NvbW1vbi1jb21wb25lbnRzL2JvZHlMb2NrXCI7XG5cbmxldCBuYXZpZ2F0aW9uID0gKCkgPT4ge1xuLy9hbGVydCgnbmF2Jyk7XG5cbiAgdmFyIG1lbnVUcmlnZ2VyID0gJy5tZW51LXRyaWdnZXInO1xuXG4gICQobWVudVRyaWdnZXIpLm9uKCdjbGljaycsIGZ1bmN0aW9uICgpIHtcbiAgICAkKCcuc2l0ZS1tZW51JykuZmFkZVRvZ2dsZSgnZmFzdCcpLmNzcygnZGlzcGxheScsICdmbGV4Jyk7XG4gICAgYm9keUxvY2soKTtcbiAgfSk7XG5cbn07XG5cbmV4cG9ydCBkZWZhdWx0IG5hdmlnYXRpb247XG4iLCJsZXQgYm9keUxvY2sgPSAoKSA9PiB7XG4gICAgJCgnYm9keScpLnRvZ2dsZUNsYXNzKCdib2R5LWxvY2snKTtcbn07XG5cbmV4cG9ydCBkZWZhdWx0IGJvZHlMb2NrO1xuIiwidmFyIGNvbnRyb2xsZXIgPSBuZXcgU2Nyb2xsTWFnaWMuQ29udHJvbGxlcigpO1xuXG5sZXQgY2hpbGRyZW5SZXZlYWwgPSAoKSA9PiB7XG4gICAgdmFyIGNoaWxkcmVuUmV2ZWFsV3JhcHBlciA9ICcuY2hpbGRyZW4tcmV2ZWFsJztcbiAgICB2YXIgY2hpbGRyZW5SZXZlYWxDaGlsZCA9ICcuY2hpbGRyZW4tcmV2ZWFsLWNoaWxkJztcblxuICAgICQoY2hpbGRyZW5SZXZlYWxXcmFwcGVyKS5lYWNoKGZ1bmN0aW9uICgpIHtcbiAgICAgICAgdmFyIHNlbGYgPSB0aGlzO1xuICAgICAgICB2YXIgY2hpbGRyZW5SZXZlYWxXcmFwcGVyU2NlbmUgPSBuZXcgU2Nyb2xsTWFnaWMuU2NlbmUoe1xuICAgICAgICAgICAgdHJpZ2dlckVsZW1lbnQ6IHNlbGYsXG4gICAgICAgICAgICB0cmlnZ2VySG9vazogLjc1LFxuICAgICAgICAgICAgb2Zmc2V0OiAwLFxuICAgICAgICAgICAgZHVyYXRpb246IDAsXG4gICAgICAgICAgICByZXZlcnNlOiBmYWxzZSxcbiAgICAgICAgfSkuYWRkVG8oY29udHJvbGxlcik7XG5cbiAgICAgICAgY2hpbGRyZW5SZXZlYWxXcmFwcGVyU2NlbmUub24oJ3N0YXJ0JywgZnVuY3Rpb24gKCkge1xuICAgICAgICAgICAgVHdlZW5NYXguc3RhZ2dlckZyb21UbygkKHNlbGYpLmZpbmQoY2hpbGRyZW5SZXZlYWxDaGlsZCksIDIsIHtcbiAgICAgICAgICAgICAgICB5OiA3NSxcbiAgICAgICAgICAgICAgICBvcGFjaXR5OiAwLFxuICAgICAgICAgICAgfSwge1xuICAgICAgICAgICAgICAgIHk6IDAsXG4gICAgICAgICAgICAgICAgb3BhY2l0eTogMSxcbiAgICAgICAgICAgICAgICBlYXNlOiBFeHBvLmVhc2VPdXQsXG4gICAgICAgICAgICB9LCAuMSk7XG4gICAgICAgIH0pXG4gICAgfSlcbn07XG5cbmxldCBzaW5nbGVSZXZlYWwgPSAoKSA9PiB7XG4gICAgdmFyIHNpbmdsZVJldmVhbCA9ICcuc2luZ2xlLXJldmVhbCc7XG4gICAgJChzaW5nbGVSZXZlYWwpLmVhY2goZnVuY3Rpb24gKCkge1xuXG4gICAgICAgIHZhciBzZWxmID0gdGhpcztcbiAgICAgICAgdmFyIHNpbmdsZVJldmVhbFNjZW5lID0gbmV3IFNjcm9sbE1hZ2ljLlNjZW5lKHtcbiAgICAgICAgICAgIHRyaWdnZXJFbGVtZW50OiBzZWxmLFxuICAgICAgICAgICAgdHJpZ2dlckhvb2s6IC43NSxcbiAgICAgICAgICAgIG9mZnNldDogMCxcbiAgICAgICAgICAgIGR1cmF0aW9uOiAwLFxuICAgICAgICAgICAgcmV2ZXJzZTogZmFsc2UsXG4gICAgICAgIH0pLmFkZFRvKGNvbnRyb2xsZXIpO1xuXG4gICAgICAgIHNpbmdsZVJldmVhbFNjZW5lLm9uKCdzdGFydCcsIGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICAgIFR3ZWVuTWF4LmZyb21UbygkKHNlbGYpLCAyLCB7XG4gICAgICAgICAgICAgICAgeTogNzUsXG4gICAgICAgICAgICAgICAgb3BhY2l0eTogMCxcbiAgICAgICAgICAgIH0sIHtcbiAgICAgICAgICAgICAgICB5OiAwLFxuICAgICAgICAgICAgICAgIG9wYWNpdHk6IDEsXG4gICAgICAgICAgICAgICAgZWFzZTogRXhwby5lYXNlT3V0LFxuICAgICAgICAgICAgfSk7XG4gICAgICAgIH0pXG4gICAgfSlcbn07XG5cbmxldCBmYWRlUmV2ZWFsID0gKCkgPT4ge1xuICAgIHZhciBmYWRlUmV2ZWFsID0gJy5mYWRlLXJldmVhbCc7XG4gICAgJChmYWRlUmV2ZWFsKS5lYWNoKGZ1bmN0aW9uICgpIHtcbiAgICAgICAgdmFyIHNlbGYgPSB0aGlzO1xuICAgICAgICB2YXIgZmFkZVJldmVhbFNjZW5lID0gbmV3IFNjcm9sbE1hZ2ljLlNjZW5lKHtcbiAgICAgICAgICAgIHRyaWdnZXJFbGVtZW50OiBzZWxmLFxuICAgICAgICAgICAgdHJpZ2dlckhvb2s6IC43NSxcbiAgICAgICAgICAgIG9mZnNldDogMCxcbiAgICAgICAgICAgIGR1cmF0aW9uOiAwLFxuICAgICAgICAgICAgcmV2ZXJzZTogZmFsc2UsXG4gICAgICAgIH0pLmFkZFRvKGNvbnRyb2xsZXIpO1xuXG4gICAgICAgIGZhZGVSZXZlYWxTY2VuZS5vbignc3RhcnQnLCBmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgICBUd2Vlbk1heC5mcm9tVG8oJChzZWxmKSwgMiwge1xuICAgICAgICAgICAgICAgIG9wYWNpdHk6IDAsXG4gICAgICAgICAgICB9LCB7XG4gICAgICAgICAgICAgICAgb3BhY2l0eTogMSxcbiAgICAgICAgICAgICAgICBlYXNlOiBFeHBvLmVhc2VPdXQsXG4gICAgICAgICAgICB9KTtcbiAgICAgICAgfSlcbiAgICB9KVxufTtcblxubGV0IHBhcmFsbGF4UmV2ZWFsPSAoKSA9PiB7XG4gICAgdmFyIHBhcmFsbGF4UmV2ZWFsID0gJy5wYXJhbGxheC1taXJyb3InO1xuICAgICAgJChwYXJhbGxheFJldmVhbCkuZWFjaChmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgdmFyIHNlbGYgPSB0aGlzO1xuICAgICAgICAgIHZhciBwYXJhbGxheFJldmVhbFNjZW5lID0gbmV3IFNjcm9sbE1hZ2ljLlNjZW5lKHtcbiAgICAgICAgICAgICAgdHJpZ2dlckVsZW1lbnQ6IHNlbGYsXG4gICAgICAgICAgICAgIHRyaWdnZXJIb29rOiAuNzUsXG4gICAgICAgICAgICAgIG9mZnNldDogMCxcbiAgICAgICAgICAgICAgZHVyYXRpb246IDAsXG4gICAgICAgICAgICAgIHJldmVyc2U6IGZhbHNlLFxuICAgICAgICAgIH0pLmFkZFRvKGNvbnRyb2xsZXIpO1xuXG4gICAgICAgICAgcGFyYWxsYXhSZXZlYWxTY2VuZS5vbignc3RhcnQnLCBmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgICAgIFR3ZWVuTWF4LmZyb21UbygkKHNlbGYpLCAyLCB7XG4gICAgICAgICAgICAgICAgICBvcGFjaXR5OiAwLFxuICAgICAgICAgICAgICB9LCB7XG4gICAgICAgICAgICAgICAgICBvcGFjaXR5OiAxLFxuICAgICAgICAgICAgICAgICAgZWFzZTogRXhwby5lYXNlT3V0LFxuICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICB9KVxuICAgICAgfSlcbn07XG5cbmV4cG9ydCB7XG4gICAgY2hpbGRyZW5SZXZlYWwsXG4gICAgc2luZ2xlUmV2ZWFsLFxuICAgIGZhZGVSZXZlYWwsXG4gICAgcGFyYWxsYXhSZXZlYWxcbn07XG4iLCJpbXBvcnQgZGVib3VuY2UgZnJvbSBcIi4uL2Jhc2UtY29tcG9uZW50cy9kZWJvdW5jZVwiO1xudmFyIGNvbnRyb2xsZXIgPSBuZXcgU2Nyb2xsTWFnaWMuQ29udHJvbGxlcigpO1xuaW1wb3J0IGJvZHlMb2NrIGZyb20gXCIuLi9jb21tb24tY29tcG9uZW50cy9ib2R5TG9ja1wiO1xuXG5cbmxldCBnYWxsZXJ5ID0gKCkgPT4ge1xuXG4gICAgdmFyIGdhbGxlcnlJdGVtID0gJy5nYWxsZXJ5LWl0ZW0nO1xuICAgIHZhciBnYWxsZXJ5SXRlbU1vZGFsID0gJy5nYWxsZXJ5LWl0ZW0tbW9kYWwnO1xuICAgIHZhciBnYWxsZXJ5TmV4dEJ1dHRvbiA9ICcuZ2FsbGVyeS1uZXh0JztcbiAgICB2YXIgZ2FsbGVyeVByZXZCdXR0b24gPSAnLmdhbGxlcnktcHJldic7XG4gICAgdmFyIGdhbGxlcnltb2RhbENsb3NlID0gJy5nYWxsZXJ5LW1vZGFsLWNsb3NlJztcblxuXG4gICAgJChkb2N1bWVudCkucmVhZHkoZnVuY3Rpb24oKSB7XG4gICAgICB2YXIgaXRlbUlkID0gMTtcbiAgICAgIHZhciBtb2RhbElkID0gMTtcbiAgICAgIHZhciBudW1JdGVtcyA9ICQoZ2FsbGVyeUl0ZW0pLmxlbmd0aDtcbiAgICAgIHZhciBjdXJyZW50SXRlbUlkO1xuICAgICAgdmFyIGluY3JpbWVudCA9IDE7XG4gICAgICAvL2FsZXJ0KG51bUl0ZW1zKTtcblxuICAgICAgJChnYWxsZXJ5SXRlbSkuZWFjaChmdW5jdGlvbiAoKSB7XG4gICAgICAgIHZhciBpZCA9IGl0ZW1JZDtcbiAgICAgICAgJCh0aGlzKS5hdHRyKCdpZCcsIGlkKTtcbiAgICAgICAgKytpdGVtSWQ7XG4gICAgICB9KTtcblxuICAgICAgJChnYWxsZXJ5SXRlbU1vZGFsKS5lYWNoKGZ1bmN0aW9uICgpIHtcbiAgICAgICAgdmFyIGlkID0gJ21vZGFsLScrbW9kYWxJZDtcbiAgICAgICAgJCh0aGlzKS5hdHRyKCdpZCcsIGlkKTtcbiAgICAgICAgKyttb2RhbElkO1xuICAgICAgfSk7XG5cbiAgICAgICQoZ2FsbGVyeUl0ZW0pLmNsaWNrKGZ1bmN0aW9uKCl7XG4gICAgICAgIHZhciBpdGVtSWQgPSAkKHRoaXMpLmF0dHIoJ2lkJyk7XG4gICAgICAgIHZhciBtb2RhbElkID0gJyNtb2RhbC0nK2l0ZW1JZDtcbiAgICAgICAgY3VycmVudEl0ZW1JZCA9IGl0ZW1JZDtcbiAgICAgICAgJChtb2RhbElkKS5mYWRlSW4oKTtcbiAgICAgICAgLy9ib2R5TG9jaygpO1xuICAgIFx0fSk7XG5cbiAgICAgICQoZ2FsbGVyeW1vZGFsQ2xvc2UpLm9uKCdjbGljaycsIGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICAvL2JvZHlMb2NrKCk7XG4gICAgICAgICAgJChnYWxsZXJ5SXRlbU1vZGFsKS5mYWRlT3V0KCk7XG4gICAgICAgICAgJChnYWxsZXJ5SXRlbU1vZGFsKS5yZW1vdmVDbGFzcyhcImFjdGl2ZVwiKTtcbiAgICAgIH0pXG5cblxuICAgICAgZnVuY3Rpb24gbmV4dEdhbGxlcnlJdGVtKCl7XG4gICAgICAgIHZhciBuZXh0SXRlbUlkID0gcGFyc2VJbnQoY3VycmVudEl0ZW1JZCwgMTApICsgcGFyc2VJbnQoaW5jcmltZW50LCAxMCk7XG4gICAgICAgIGlmKG5leHRJdGVtSWQgPiBudW1JdGVtcyl7XG4gICAgICAgICAgLy90aGVyZSBpcyBubyBuZXh0IGxvb3AgYmFja1xuICAgICAgICAgICQoJyNtb2RhbC0nK2N1cnJlbnRJdGVtSWQpLmZhZGVPdXQoKTtcbiAgICAgICAgICAkKCcjbW9kYWwtMScpLmZhZGVJbigpO1xuICAgICAgICAgIGN1cnJlbnRJdGVtSWQgPSAxO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICQoJyNtb2RhbC0nK2N1cnJlbnRJdGVtSWQpLmZhZGVPdXQoKTtcbiAgICAgICAgICAkKCcjbW9kYWwtJytuZXh0SXRlbUlkKS5mYWRlSW4oKTtcbiAgICAgICAgICArK2N1cnJlbnRJdGVtSWQ7XG4gICAgICAgIH07XG4gICAgICB9O1xuXG4gICAgICBmdW5jdGlvbiBwcmV2R2FsbGVyeUl0ZW0oKXtcbiAgICAgICAgdmFyIHByZXZJdGVtSWQgPSBwYXJzZUludChjdXJyZW50SXRlbUlkLCAxMCkgLSBwYXJzZUludChpbmNyaW1lbnQsIDEwKTtcbiAgICAgICAgaWYocHJldkl0ZW1JZCA8IDEpe1xuICAgICAgICAgIC8vdGhlcmUgaXMgbm8gbmV4dCBsb29wIGJhY2tcbiAgICAgICAgICAkKCcjbW9kYWwtJytjdXJyZW50SXRlbUlkKS5mYWRlT3V0KCk7XG4gICAgICAgICAgJCgnI21vZGFsLScrbnVtSXRlbXMpLmZhZGVJbigpO1xuICAgICAgICAgIGN1cnJlbnRJdGVtSWQgPSBudW1JdGVtcztcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAkKCcjbW9kYWwtJytjdXJyZW50SXRlbUlkKS5mYWRlT3V0KCk7XG4gICAgICAgICAgJCgnI21vZGFsLScrcHJldkl0ZW1JZCkuZmFkZUluKCk7XG4gICAgICAgICAgLS1jdXJyZW50SXRlbUlkO1xuICAgICAgICB9O1xuICAgIFx0fTtcblxuXG4gICAgICAkKFwiYm9keVwiKS5rZXlkb3duKGZ1bmN0aW9uKGUpe1xuICAgICAgICAvLyBsZWZ0IGFycm93XG4gICAgICAgIGlmICgoZS5rZXlDb2RlIHx8IGUud2hpY2gpID09IDM3KVxuICAgICAgICB7XG4gICAgICAgICAgICAvLyBkbyBzb21ldGhpbmdcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKCdsZWZ0Jyk7XG4gICAgICAgICAgICBwcmV2R2FsbGVyeUl0ZW0oKTtcbiAgICAgICAgfVxuICAgICAgICAvLyByaWdodCBhcnJvd1xuICAgICAgICBpZiAoKGUua2V5Q29kZSB8fCBlLndoaWNoKSA9PSAzOSlcbiAgICAgICAge1xuICAgICAgICAgICAgLy8gZG8gc29tZXRoaW5nXG4gICAgICAgICAgICBjb25zb2xlLmxvZygncmlnaHQnKTtcbiAgICAgICAgICAgIG5leHRHYWxsZXJ5SXRlbSgpO1xuICAgICAgICB9XG4gICAgICB9KTtcblxuICAgICAgJChnYWxsZXJ5TmV4dEJ1dHRvbikuY2xpY2sobmV4dEdhbGxlcnlJdGVtKTtcbiAgICAgICQoZ2FsbGVyeVByZXZCdXR0b24pLmNsaWNrKHByZXZHYWxsZXJ5SXRlbSk7XG5cbiAgICB9KTtcblxufTtcblxuZXhwb3J0IGRlZmF1bHQgZ2FsbGVyeTtcbiIsImltcG9ydCBkZWJvdW5jZSBmcm9tIFwiLi4vYmFzZS1jb21wb25lbnRzL2RlYm91bmNlXCI7XG52YXIgY29udHJvbGxlciA9IG5ldyBTY3JvbGxNYWdpYy5Db250cm9sbGVyKCk7XG5cbi8vIHN3YXAgaW1hZ2UgdXJscyBmb3IgZGV2aWNlc1xubGV0IGltYWdlU3dhcHBlciA9ICgpID0+IHtcbiAgICB2YXIgaW1hZ2UgPSAnLmltYWdlJztcbiAgICAkKHdpbmRvdykub24oJ3Jlc2l6ZSBsb2FkJywgZGVib3VuY2UoZnVuY3Rpb24gKCkge1xuICAgICAgICAkKGltYWdlKS5lYWNoKGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICAgIHZhciBzZWxmID0gdGhpcztcbiAgICAgICAgICAgICAgaWYgKCQoc2VsZikuZGF0YSgnZGVza3RvcC11cmwnKSAmJiAkKHNlbGYpLmRhdGEoJ21vYmlsZS11cmwnKSAmJiAkKHNlbGYpLmRhdGEoJ3RhYmxldC11cmwnKSkge1xuICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKCdNb2JpbGUgJiBUYWJsZXQnKTtcbiAgICAgICAgICAgICAgICBpZiAoJCh3aW5kb3cpLndpZHRoKCkgPCA0MDApIHtcbiAgICAgICAgICAgICAgICAgICAgJChzZWxmKS5jaGlsZHJlbigpLmF0dHIoJ3NyYycsICQoc2VsZikuZGF0YSgnbW9iaWxlLXVybCcpKTtcbiAgICAgICAgICAgICAgICB9IGVsc2UgaWYgKCQod2luZG93KS53aWR0aCgpIDwgNzY4KSB7XG4gICAgICAgICAgICAgICAgICAgICQoc2VsZikuY2hpbGRyZW4oKS5hdHRyKCdzcmMnLCAkKHNlbGYpLmRhdGEoJ3RhYmxldC11cmwnKSk7XG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgJChzZWxmKS5jaGlsZHJlbigpLmF0dHIoJ3NyYycsICQoc2VsZikuZGF0YSgnZGVza3RvcC11cmwnKSk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICB9IGVsc2UgaWYgKCQoc2VsZikuZGF0YSgnZGVza3RvcC11cmwnKSAmJiAkKHNlbGYpLmRhdGEoJ3RhYmxldC11cmwnKSkge1xuICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKCdUYWJsZXQgT25seScpO1xuICAgICAgICAgICAgICAgIGlmICgkKHdpbmRvdykud2lkdGgoKSA8IDc2OCkge1xuICAgICAgICAgICAgICAgICAgICAkKHNlbGYpLmNoaWxkcmVuKCkuYXR0cignc3JjJywgJChzZWxmKS5kYXRhKCd0YWJsZXQtdXJsJykpO1xuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgICQoc2VsZikuY2hpbGRyZW4oKS5hdHRyKCdzcmMnLCAkKHNlbGYpLmRhdGEoJ2Rlc2t0b3AtdXJsJykpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgfSBlbHNlIGlmICgkKHNlbGYpLmRhdGEoJ2Rlc2t0b3AtdXJsJykgJiYgJChzZWxmKS5kYXRhKCdtb2JpbGUtdXJsJykpIHtcbiAgICAgICAgICAgICAgICBjb25zb2xlLmxvZygnTW9iaWxlIE9ubHknKTtcbiAgICAgICAgICAgICAgICBpZiAoJCh3aW5kb3cpLndpZHRoKCkgPCA0MDApIHtcbiAgICAgICAgICAgICAgICAgICAgJChzZWxmKS5jaGlsZHJlbigpLmF0dHIoJ3NyYycsICQoc2VsZikuZGF0YSgnbW9iaWxlLXVybCcpKTtcbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICAkKHNlbGYpLmNoaWxkcmVuKCkuYXR0cignc3JjJywgJChzZWxmKS5kYXRhKCdkZXNrdG9wLXVybCcpKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgJChzZWxmKS5jaGlsZHJlbigpLmF0dHIoJ3NyYycsICQoc2VsZikuZGF0YSgnZGVza3RvcC11cmwnKSk7XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgfSlcbiAgICB9LCA1MCkpO1xufTtcblxuXG5leHBvcnQgZGVmYXVsdCBpbWFnZVN3YXBwZXI7XG4iXSwic291cmNlUm9vdCI6IiJ9