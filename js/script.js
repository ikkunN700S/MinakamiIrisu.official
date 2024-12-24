window.addEventListener('load', function () {
    var $button = document.querySelector('.toggle-menu-button');
    var $menu = document.querySelector('.header-site-menu');

    $button.addEventListener('click', function () {
        if ($menu.classList.contains('is-show')) {
            $menu.classList.remove('is-show');
        }
        else {
            $menu.classList.add('is-show');
        }
        });
    });
    
    $(function() {
        $(window).scroll(function() {
            $("nav.floating").stop().animate (
                {"top": $(window).scrollTop() + 100}, 500
            );
        });
    });

    $(function(){
        var flg = null;
        var check_access = function () {
          // ★sessionStorageの値を判定
            if (sessionStorage.getItem('access_flg')) {
            // 2回目以降
            flg = 1;
            } else {
            // 1回目
            sessionStorage.setItem('access_flg', true);
            flg = 0
            }
            return flg;
        }

        var $i = check_access();
        if($i == 0){
          // 1回目アクセスの処理
            $(window).on('load', function () {
                $('.loader').fadeIn(800, function(){
                    setTimeout(function () {
                        $('.loader').fadeOut(800);
                        }, 1500)
                    });
                });
        }else{
          // 2回目アクセスの処理
        }
    })

