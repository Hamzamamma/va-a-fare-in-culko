$(document).ready(function(){

    var sctollTop_length = 0;

    function scroll_pause(){
        sctollTop_length = $(window).scrollTop();
        $("body").css("overflow", "hidden");
    }

    function scroll_resume(){
        $("body").css("overflow", "auto");
        $(window).scrollTop(sctollTop_length);
    }

    scroll_pause();

    setTimeout(function() { 

        $('#loading-screen').fadeOut();

    }, 2000);

    setTimeout(function() { 

        scroll_resume();
        $('html').attr("data-bs-theme","dark");
        $('#intro-video').fadeIn();
        $('.opener-logo').addClass('reduced-logo');
        setTimeout(function() { 
            $('.opener-logo').attr('src','img/logo/logo-stacked-text-only-black.svg');
        }, 800);

    }, 4000);

    $('#contact-link-header, #footer-contact').on('click', function(e){
        e.preventDefault();
        $('html, body').animate({
            scrollTop: $('#contact').offset().top - 73
        }, 1000);
    });

    $('.navbar-brand').click(function(e) {
        e.preventDefault();
        $('.slide-in').addClass('show');
        $('.info-area-overlay').fadeIn();
        scroll_pause();
    });

    $('.close-info-area, .info-area-overlay').on('click', function(e){
        e.preventDefault();
        $('.slide-in').removeClass('show');
        $('.info-area-overlay').fadeOut();
        scroll_resume();
    });

    // START TOGGLE BTN // 

    $('.toggle-btn input').on('change', function(){
        var currentTheme = $('html').attr('data-bs-theme');
        var newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        $('html').attr('data-bs-theme', newTheme);
    });

    // END TOGGLE BTN //

    // START CIRCLE LOGO //

    $('.circle-text-link').on("click", function(){
        $('.info-area-overlay').fadeIn();
        $('.circle-info-area').addClass("visible");
     });
     $('.close-info-area').on("click", function(){
        $('.circle-info-area').removeClass("visible");
        $('.info-area-overlay').fadeOut();
     });
 
    // END CIRCLE LOGO // 

    gsap.registerPlugin(ScrollTrigger);

    let capBox = gsap.utils.toArray(".cap-row");

    gsap.to(capBox, {
    xPercent: -100 * (capBox.length - 1),
    ease: "none",
    scrollTrigger: {
        trigger: ".main-cap-box",
        pin: true,
        scrub: 1,
        snap: '1 / (capBox.length - 1)',
        start: "top",
        end: "+=" + (window.innerHeight * 2)
    }
    });

    // START ROSTER //

    $('.creator-area-close').on("click", function(e){
        e.preventDefault();
        $(this).hide();
        $(this).closest('.creator-line').find('.supermarquee-creator-area').slideUp();
        $('.openedTab').each(function(){
            $(this).removeClass('openedTab');
        });
        setTimeout(function() { 
            ScrollTrigger.refresh();
        }, 500);
    });

    // Function to clean up duplicate lines and set alternating directions
    function cleanupAndSetupLines() {
        $('.creator-line').each(function(index) {
            var $creatorLine = $(this);
            var $tickerBlock = $creatorLine.find('.services-ticker-block');
            var $allLines = $tickerBlock.find('.stb_line_single');
            
            if ($allLines.length > 1) {
                // Keep only the first line and remove duplicates
                var $firstLine = $allLines.first();
                var $originalItems = $firstLine.find('.stb-item').clone(true, true);
                
                // Remove all lines
                $allLines.remove();
                
                // Create a new single line with correct direction class
                var shouldScrollRight = (index % 2 === 1); // Alternate: 0=left, 1=right, 2=left, etc.
                var lineClass = shouldScrollRight ? 'stb_line_single right' : 'stb_line_single';
                var $newLine = $('<div class="' + lineClass + '"></div>');
                
                // Add original items to the new line
                $newLine.append($originalItems);
                
                // Add the new line to the ticker block
                $tickerBlock.append($newLine);
            } else if ($allLines.length === 1) {
                // Single line exists, just ensure correct direction class
                var $line = $allLines.first();
                var shouldScrollRight = (index % 2 === 1);
                
                $line.removeClass('right');
                if (shouldScrollRight) {
                    $line.addClass('right');
                }
            }
        });
    }

    // Function to generate seamless scrolling copies
    function generateScrollingCopies() {
        $('.stb_line_single').each(function(){
            var $line = $(this);
            var $originalItems = $line.find('.stb-item').clone(true, true); // Clone with events and data
            
            // Only proceed if we haven't already generated copies (check if more than 1 set exists)
            var originalCount = $originalItems.length;
            var currentCount = $line.find('.stb-item').length;
            
            if (currentCount === originalCount && originalCount > 0) {
                // Get the viewport width to determine how many copies we need
                var viewportWidth = $(window).width();
                var originalWidth = $line.width();
                
                // Calculate how many copies we need to cover at least 2x viewport width for seamless scrolling
                var targetWidth = viewportWidth * 2.5; // Extra coverage for safety
                var copiesNeeded = Math.ceil(targetWidth / originalWidth);
                
                // Ensure minimum of 3 copies, maximum of 8 copies for performance
                copiesNeeded = Math.max(3, Math.min(8, copiesNeeded));
                
                // Create the calculated number of additional copies
                for (let i = 1; i < copiesNeeded; i++) { // Start from 1 since original is already there
                    $line.append($originalItems.clone(true, true));
                }
                
                console.log('Line copies generated:', copiesNeeded, 'Original width:', originalWidth, 'Viewport:', viewportWidth, 'Target:', targetWidth);
            }
        });
    }

    // Function to setup animation durations
    function setupAnimationDurations() {
        $('.stb_line_single').each(function(){
            var $line = $(this);
            // Force a reflow to get accurate width
            $line[0].offsetHeight;
            var thisLineWidth = $line[0].scrollWidth || $line.width();
            
            if (thisLineWidth > 0) {
                var speedCalc = Math.max(thisLineWidth / 100 * 2, 10); // Minimum 10s duration
                
                // Determine animation direction based on class
                var animationName = $line.hasClass('right') ? 'scroll-x-right' : 'scroll-x';
                
                // Reset animation completely first
                $line.css('animation', 'none');
                
                // Force reflow
                $line[0].offsetHeight;
                
                // Apply the correct animation
                $line.css({
                    'animation': animationName + ' ' + speedCalc + 's linear infinite',
                    'animation-play-state': 'running'
                });
                
                console.log('Set animation for line:', animationName, speedCalc + 's', 'width:', thisLineWidth, 'hasRight:', $line.hasClass('right'));
            } else {
                console.log('Line width is 0, retrying...', $line);
                // Retry after a short delay if width is still 0
                setTimeout(function() {
                    var retryWidth = $line[0].scrollWidth || $line.width();
                    if (retryWidth > 0) {
                        var retrySpeed = Math.max(retryWidth / 100 * 2, 10);
                        var animationName = $line.hasClass('right') ? 'scroll-x-right' : 'scroll-x';
                        
                        $line.css('animation', 'none');
                        $line[0].offsetHeight;
                        $line.css({
                            'animation': animationName + ' ' + retrySpeed + 's linear infinite',
                            'animation-play-state': 'running'
                        });
                        console.log('Retry successful - Set animation:', animationName, retrySpeed + 's', 'width:', retryWidth);
                    }
                }, 200);
            }
        });
    }

    // Initialize the scrolling copies with a delay to ensure DOM is ready
    setTimeout(function() {
        // First clean up duplicates and set correct alternating directions
        cleanupAndSetupLines();
        
        // Then generate scrolling copies
        generateScrollingCopies();
        
        // Set up animations with another small delay to ensure cloning is complete
        setTimeout(function() {
            setupAnimationDurations();
        }, 50);
        
        // Re-bind click events after cloning
        $('.roster-creator').off('click').on('click', function(e) {
            e.preventDefault();

            var creatorName = $(this).attr("data-creator-name");
            var creatorImg = $(this).attr("data-image-link");
            var sameLineCreatorArea = $(this).closest('.creator-line').find('.supermarquee-creator-area');
            var creatorLink = $(this).attr("data-link");
            var creatorInfo = $(this).attr('data-creator-info');

            $('.openedTab').each(function(){
                $(this).removeClass('openedTab');
            });

            $('.roster-creator[data-creator-name ="'+creatorName+'"]').addClass('openedTab');

            if ( $(sameLineCreatorArea).is(":visible") ) {

                $(this).closest('.creator-line').find('.supermarquee-creator-area img').attr("src", creatorImg);
                $(this).closest('.creator-line').find('.supermarquee-creator-area h1').html(creatorName);
                $(this).closest('.creator-line').find('.supermarquee-creator-area .info-creator').html(creatorInfo);

                if (creatorLink == '###') {
                    $(this).closest('.creator-line').find('.supermarquee-creator-area .button-link').text("COMING SOON");
                    $(this).closest('.creator-line').find('.supermarquee-creator-area .button-link').removeAttr('href');
                } else {
                    $(this).closest('.creator-line').find('.supermarquee-creator-area .button-link').attr("href", creatorLink);
                    $(this).closest('.creator-line').find('.supermarquee-creator-area .button-link').text("VIEW STORE");
                }
                

            } else {

                $('.supermarquee-creator-area').each(function(){
                    $(this).slideUp();
                });

                $(this).closest('.creator-line').find('.supermarquee-creator-area').slideDown();
                
                $(this).closest('.creator-line').find('.supermarquee-creator-area img').attr("src", creatorImg);
                $(this).closest('.creator-line').find('.supermarquee-creator-area h1').html(creatorName);
                $(this).closest('.creator-line').find('.supermarquee-creator-area .info-creator').html(creatorInfo);
                
                if (creatorLink == '###') {
                    $(this).closest('.creator-line').find('.supermarquee-creator-area .button-link').text("COMING SOON");
                    $(this).closest('.creator-line').find('.supermarquee-creator-area .button-link').removeAttr('href');
                } else {
                    $(this).closest('.creator-line').find('.supermarquee-creator-area .button-link').attr("href", creatorLink);
                    $(this).closest('.creator-line').find('.supermarquee-creator-area .button-link').text("VIEW STORE");
                }

                setTimeout(function() { 
                    $(sameLineCreatorArea).find('.creator-area-close').show();
                    $('html, body').animate({
                        scrollTop: $(sameLineCreatorArea).offset().top - 192
                    }, 1000);
                    ScrollTrigger.refresh();
                }, 800);

            }

            setTimeout(function() { 
                ScrollTrigger.refresh();
            }, 800);
        });
    }, 100);

    // END ROSTER //    

    $("#contact-us").submit(function(e){
        e.preventDefault();
        var action = $(this).attr("action");
        $.ajax({
        type: "POST",
        url: action,
        crossDomain: true,
        data: new FormData(this),
        dataType: "json",
        processData: false,
        contentType: false,
        headers: {
        "Accept": "application/json"
        }
        }).done(function() {
            $('.form-success').css("display", "flex");
        }).fail(function() {
            $('.form-fail').css("display", "flex");
        });
    });

    $('.form-confirmation-btn').on("click", function(e){
        e.preventDefault();
        $('.form-success').fadeOut();
        $("#contact-us").get(0).reset();
    });

    $('.form-fail-btn').on("click", function(e){
        e.preventDefault();
        $('.form-fail').fadeOut();
        $("#contact-us").get(0).reset();
    });

});