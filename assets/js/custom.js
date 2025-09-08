/*
Theme Name: Fattsushi - MULTIPURPOSE HTML5 Template.
Author: Slidesigma
Author URL: https://www.templatemonster.com/vendors/slidesigmathemes/
Version: 1.0.0
*/
(function ($) {
  'use strict';
  	// custom-select
  	$(document).ready(function() {
        $('.custom-select').niceSelect();
    });
    $(document).ready(function(){
	  $('[data-tooltip="tooltip"]').tooltip();
	});
    // General
    $(document).ready(function () {
	    $(".mobile-hamburger").click(function () {
	      $(".mobile-hamburger").toggleClass("active");
	      $(".navigation-main").toggleClass("active");
	      $("body").toggleClass("menu-open");
	      $('html').toggleClass('overflow');
	    });
	});
	var $start = $('.start-date'),
	$end = $('.end-date');
	$start.datepicker({
		language: 'en',
		onSelect: function (fd, date) {
			$end.data('datepicker')
				.update('minDate', date)
		}
	})
	$end.datepicker({
		language: 'en',
		onSelect: function (fd, date) {
			$start.data('datepicker')
				.update('maxDate', date)
		}
	})
	jQuery(document).ready(function($){
	      // on focus
	      jQuery(".date input").focus(function() {
	          jQuery(this).parent().siblings(".arrow").addClass("has-value");
	      })
	      // blur input fields on unfocus + if has no value
	      .blur(function() {
	        
	          jQuery(this).parent().siblings(".arrow").removeClass("has-value");
	        
	      });
	    });

	$(document).ready(function () {
	    $(".hamburger-menu").click(function () {
	      $(".navigation-main").addClass("active");
	    });
	    $(".close-nav").click(function () {
	      $(".navigation-main").removeClass("active");
	    });
	    $(".search-box, .search").click(function () {
	      $(".search-box-input").addClass("active");
	    });
	    $(".close-search").click(function () {
	      $(".search-box-input").removeClass("active");
	    });
	});
	
	$(document).ready(function () {
	    $(".btm-hamburger").click(function () {
	      $(".btm-hamburger>.menu-btm").toggleClass("active");
	      $(".main-menu-nav").toggleClass("active");
	      $("body").toggleClass("menu-open");
	      $('html').toggleClass('overflow');
	    });
	});
	// Navigation fix
	$(window).scroll(function () {
	    var sticky = $('.header-style-1'),
	      scroll = $(window).scrollTop();
	    if (scroll >= 100) sticky.addClass('sticky');
	    else sticky.removeClass('sticky');
	})
	$(window).scroll(function () {
	    var sticky = $('.bottom-navigation'),
	      scroll = $(window).scrollTop();
	    if (scroll >= 400) sticky.addClass('nav-top');
	    else sticky.removeClass('nav-top');
	})
	$(window).scroll(function () {
	    var sticky = $('.bottom-navigation'),
	      scroll = $(window).scrollTop();
	    if (scroll >= 900) sticky.addClass('sticky');
	    else sticky.removeClass('sticky');
	})
    // Navigation
    $(document).ready(function () {
	    $('.menu-item-has-children>a, .menu-item-has-megamenu>a').on('click', function () {
	      	$(this).removeAttr('href');
	      	var element = $(this).parent('li');
	      	if (element.hasClass('open')) {
	        	element.removeClass('open');
	        	element.find('li').removeClass('open');
	        	element.find('ul.sub-menu, .megamenu').slideUp();
	      	} else {
	        	element.addClass('open');
	        	element.children('ul.sub-menu, .megamenu').slideDown();
	        	element.siblings('li').children('ul.sub-menu, .megamenu').slideUp();
	        	element.siblings('li').removeClass('open');
	        	element.siblings('li').find('li').removeClass('open');
	        	element.siblings('li').find('ul.sub-menu, .megamenu').slideUp();
	      	}
	    });
	    $('.menu-item-has-children>a').append('<span class="arrow"></span>');
    	$('.menu-item-has-megamenu>a').append('<span class="arrow"></span>');
	});
	// menu-slider
	$('.menu-slider').slick({
	    slidesToShow: 1,
	    slidesToScroll: 1,
	    arrows: true,
	    autoplay: true,
    	speed: 400,
	    dots: false,
	    infinite: true,
	    cssEase: 'linear'
	});
	// product-slider
	$('.product-slider').slick({
	    slidesToShow: 3,
	    slidesToScroll: 1,
	    arrows: false,
	    dots: false,
	    infinite: true,
	    autoplay: true,
	    autoplaySpeed: 1000,
	    speed: 3000,
	    cssEase: 'linear',
	    pauseOnHover: true,
	    responsive: [{
			breakpoint: 1200,
			settings: {
				slidesToShow: 2,
			}
		},{
			breakpoint: 768,
			settings: {
				slidesToShow: 1,
			}
		}]
	});
	// testimonial-slider
	$('.testimonial-slider').slick({
	    slidesToShow: 4,
	    slidesToScroll: 1,
	    arrows: false,
	    dots: false,
	    infinite: true,
	    autoplay: true,
	    autoplaySpeed: 1000,
	    speed: 3000,
	    cssEase: 'linear',
	    pauseOnHover: true,
	    responsive: [{
			breakpoint: 1500,
			settings: {
				slidesToShow: 3,
			}
		},{
			breakpoint: 992,
			settings: {
				slidesToShow: 2,
			}
		},{
			breakpoint: 576,
			settings: {
				slidesToShow: 1,
			}
		}]
	});
	// testimonial-slider
	$('.testimonial-slider-small').slick({
	    slidesToShow: 3,
	    slidesToScroll: 1,
	    arrows: false,
	    dots: false,
	    infinite: true,
	    autoplay: true,
	    autoplaySpeed: 1000,
	    speed: 3000,
	    cssEase: 'linear',
	    pauseOnHover: true,
	    responsive: [{
			breakpoint: 1200,
			settings: {
				slidesToShow: 2,
			}
		},{
			breakpoint: 576,
			settings: {
				slidesToShow: 1,
			}
		}]
	});
	// blog-gallery-slider
	$('.blog-gallery-slider').slick({
	    slidesToShow: 3,
	    slidesToScroll: 1,
	    arrows: true,
	    dots: false,
	    infinite: true,
	    autoplay: true,
	    autoplaySpeed: 1000,
	    speed: 3000,
	    cssEase: 'linear',
	    pauseOnHover: true,
	    responsive: [{
			breakpoint: 1500,
			settings: {
				slidesToShow: 2,
			}
		},{
			breakpoint: 992,
			settings: {
				slidesToShow: 3,
			}
		},{
			breakpoint: 768,
			settings: {
				slidesToShow: 2,
			}
		},{
			breakpoint: 576,
			settings: {
				slidesToShow: 1,
			}
		}]
	});
	$(document).on('click', '.js-videoPoster', function (e) {
	    e.preventDefault();
	    var poster = $(this);
	    var wrapper = poster.closest('.js-videoWrapper');
	    videoPlay(wrapper);
	  });

	  function videoPlay(wrapper) {
	    var iframe = wrapper.find('.js-videoIframe');
	    var src = iframe.data('src');
	    wrapper.addClass('videoWrapperActive');
	    iframe.attr('src', src);
	  }
	// sticky side bar
	$(function () {
		if ($('div').is('.fix-sidebar')) {
			$(document).ready(function () {
				$('.fix-sidebar').sticksy();
			});
		}
	});
	// related-product-slider
	$('.related-product-slider, .blog-slider').slick({
	    slidesToShow: 3,
	    slidesToScroll: 1,
	    arrows: false,
	    dots: false,
	    infinite: true,
	    autoplay: true,
	    autoplaySpeed: 1000,
	    speed: 3000,
	    cssEase: 'linear',
	    pauseOnHover: true,
	    responsive: [{
			breakpoint: 1500,
			settings: {
				slidesToShow: 2,
			}
		},{
			breakpoint: 992,
			settings: {
				slidesToShow: 2,
			}
		},{
			breakpoint: 768,
			settings: {
				slidesToShow: 1,
			}
		}]
	});
	// instagram-slider
	$('.instagram-slider').slick({
	    slidesToShow: 4,
	    slidesToScroll: 1,
	    arrows: false,
	    dots: false,
	    infinite: true,
	    autoplay: true,
	    autoplaySpeed: 1000,
	    speed: 3000,
	    cssEase: 'linear',
	    pauseOnHover: true,
	    responsive: [{
			breakpoint: 1500,
			settings: {
				slidesToShow: 3,
			}
		},{
			breakpoint: 992,
			settings: {
				slidesToShow: 2,
			}
		},{
			breakpoint: 576,
			settings: {
				slidesToShow: 1,
			}
		}]
	});
	// instagram-slider
	$('.inpress-slider').slick({
	    slidesToShow: 5,
	    slidesToScroll: 1,
	    arrows: false,
	    dots: false,
	    infinite: true,
	    autoplay: true,
	    autoplaySpeed: 1000,
	    speed: 3000,
	    cssEase: 'linear',
	    pauseOnHover: true,
	    responsive: [{
			breakpoint: 1500,
			settings: {
				slidesToShow: 3,
			}
		},{
			breakpoint: 992,
			settings: {
				slidesToShow: 2,
			}
		},{
			breakpoint: 576,
			settings: {
				slidesToShow: 1,
			}
		}]
	});
	$(document).ready(function () {
	  $(window).scroll(function (e) {
	    parallaxScroll();
	  });

	  function parallaxScroll() {
	    var scrolled = $(window).scrollTop();
	    $('.about-img-first').css('top', -80 + scrolled * .08 + 'px');
	    $('.about-img-third').css('top', 80 - scrolled * .08 + 'px');
	  }

	});

	function mediaSize() { 
		/* Set the matchMedia */
		if (window.matchMedia('(max-width: 992px)').matches) {
		/* Changes when we reach the min-width  */
			$('.about-img-first').css('display', 'none');
			$('.about-img-third').addClass('top-0');
		} else {
			$('.about-img-first').css('display', 'block');
			$('.about-img-third').removeClass('top-0');
		}
	};
  mediaSize();
  /* Attach the function to the resize event listener */
	window.addEventListener('resize', mediaSize, false);




	
		$(window).on('load', function(){
		    $(".ld-more-1").slice(0, 3).show();
		    $("#loadMore, #loadMore2").on('click', function (e) {
		        e.preventDefault();
		        $(".ld-more-1:hidden").slice(0, 1).slideDown();
		        if ($(".ld-more-1:hidden").length == 0) {
		            $("#load").fadeOut('slow');
		        }
		    });

			$(".rs-menu-style-2>ul>li").slice(0, 6).show().addClass('d-flex');
		    $("#loadMore2").on('click', function (e) {
		        e.preventDefault();
		        $(".rs-menu-style-2>ul>li:hidden").slice(0, 3).slideDown().addClass('d-flex');
		        if ($(".rs-menu-style-2>ul>li:hidden").length == 0) {
		            $("#load").fadeOut('slow');
		        }
		    });

		    $(".rs-retailers>ul>li").slice(0, 8).show().addClass('d-flex');
		    $("#loadMore3").on('click', function (e) {
		        e.preventDefault();
		        $(".rs-retailers>ul>li:hidden").slice(0, 4).slideDown().addClass('d-flex');
		        if ($(".rs-retailers>ul>li:hidden").length == 0) {
		            $("#load").fadeOut('slow');
		        }
		    });
	    });
	
	$('.theme-tabs .nav-tabs>.nav-item').on('click', function(){
	    if($('.tab-pane').hasClass('active')){
	        $('.rs-menu:nth-child(1), .rs-menu:nth-child(2), .rs-menu:nth-child(3)').addClass('d-block');
	    }else{
	        $('.rs-menu').removeClass('d-block');
	    }
	});
	$(".recipe-text.first-recipe").hover(
		function () {
		    $(".recipe-img.first-recipe").addClass("active");
		    $(".recipe-img.default-img").removeClass("default");
		},
		function () {
		    $(".recipe-img.first-recipe").removeClass("active");
		    $(".recipe-img.default-img").addClass("default");
		}
	);
	$(".recipe-text.second-recipe").hover(
		function () {
		    $(".recipe-img.second-recipe").addClass("active");
		    $(".recipe-img.default-img").removeClass("default");
		},
		function () {
		    $(".recipe-img.second-recipe").removeClass("active");
		    $(".recipe-img.default-img").addClass("default");
		}
	);
	// quantity
	$('.minus-btn').on('click', function (e) {
      e.preventDefault();
      var $this = $(this);
      var $input = $this.closest('div').find('input');
      var value = parseInt($input.val());
      if (value > 1) {
        value = value - 1;
      } else {
        value = 0;
      }
      $input.val(value);
    });
    $('.plus-btn').on('click', function (e) {
      e.preventDefault();
      var $this = $(this);
      var $input = $this.closest('div').find('input');
      var value = parseInt($input.val());
      if (value < 100) {
        value = value + 1;
      } else {
        value = 100;
      }
      $input.val(value);
    });
    // back to top
	var offset = 220;
	var duration = 500;
	$(window).on('scroll', function() {
	    if ($(this).scrollTop() > offset) {
	        $('.back-top').fadeIn(duration);
	    } else {
	        $('.back-top').fadeOut(duration);
	    }
	});
	$('.back-top').on('click', function(event) {
	    event.preventDefault();
	    $('html, body').animate({scrollTop: 0}, "slow");
	    return false;
	});
	if($(window).scrollTop() > offset) {
	    $('.back-top').fadeOut(0);
	}
	$('a[href="#"]').click(function(e) {
	    e.preventDefault ? e.preventDefault() : e.returnValue = false;
	});


	$('.scrolling-slider').slick({
	    slidesToShow: 5,
	    slidesToScroll: 1,
	    arrows: false,
	    dots: false,
	    infinite: true,
	    draggable: false,
	    cssEase: 'linear',
	    pauseOnHover: true,
	    responsive: [{
			breakpoint: 1200,
			settings: {
				autoplay: true,
			    autoplaySpeed: 1000,
			    speed: 3000,
				slidesToShow: 3,
			}
		},{
			breakpoint: 768,
			settings: {
				slidesToShow: 2,
			}
		},{
			breakpoint: 576,
			settings: {
				slidesToShow: 1,
			}
		}]
	});
	$(document).ready(function () {
	  $(window).scroll(function (e) {
	    parallaxScroll();
	  });

	  function parallaxScroll() {
	    var scrolled = $(window).scrollTop();
	    $('.scrolling-slider .slick-track').css('left', 0 + scrolled * -1 + 'px');
	  }

	});
	// menu-slider
	$('.testimonial-slider-single').slick({
	    slidesToShow: 1,
	    slidesToScroll: 1,
	    arrows: true,
	    dots: true,
	    infinite: true,
	    autoplay: true,
	    autoplaySpeed: 1000,
	    speed: 3000,
	    cssEase: 'linear',
		responsive: [{
				breakpoint: 768,
				settings: {
					arrows: false
				}
			}]
		});
	(function() {
	  window.addEventListener('scroll', function(event) {
	    var depth, i, layer, layers, len, movement, topDistance, translate3d;
	    topDistance = this.pageYOffset;
	    layers = document.querySelectorAll("[data-type='parallax']");
	    for (i = 0, len = layers.length; i < len; i++) {
	      layer = layers[i];
	      depth = layer.getAttribute('data-depth');
	      movement = -(topDistance * depth);
	      translate3d = 'translate3d(0, ' + movement + 'px, 0)';
	      layer.style['-webkit-transform'] = translate3d;
	      layer.style['-moz-transform'] = translate3d;
	      layer.style['-ms-transform'] = translate3d;
	      layer.style['-o-transform'] = translate3d;
	      layer.style.transform = translate3d;
	    }
	  });

	}).call(this);



})(jQuery);
