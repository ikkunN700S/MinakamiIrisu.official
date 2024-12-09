//マウスストーカー用のdivを取得
const stalker = document.getElementById('stalker'); 

// 初期位置を更新する関数
function setInitialPosition() {
    stalker.style.transform = 'translate(' + (window.innerWidth) + 'px, ' + (window.innerHeight) + 'px)';
}

// 初期位置を設定
setInitialPosition();

//上記のdivタグをマウスに追従させる処理
document.addEventListener('mousemove', function (e) {
    stalker.style.transform = 'translate(' + e.clientX + 'px, ' + e.clientY + 'px)';
});