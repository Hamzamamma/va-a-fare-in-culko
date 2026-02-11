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

    $('#contact-link-header, #footer-contact').on('click', function(e){
        e.preventDefault();
        $('html, body').animate({
            scrollTop: $('#contact').offset().top - 73
        }, 1000);
    });

    // START TOGGLE BTN // 

    $('.cb-value').click(function() {
        var mainParent = $(this).parent('.toggle-btn');
        if($(mainParent).find('input.cb-value').is(':checked')) {
        $(mainParent).addClass('active');
        $('html').attr('data-bs-theme', 'light');
        } else {
        $(mainParent).removeClass('active');
        $('html').attr('data-bs-theme', 'dark');
        }
    });

    // END TOGGLE BTN //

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