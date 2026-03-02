import debounce from "../base-components/debounce";
var controller = new ScrollMagic.Controller();

// swap image urls for devices
let imageSwapper = () => {
    var image = '.image';
    $(window).on('resize load', debounce(function () {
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
        })
    }, 50));
};


export default imageSwapper;
