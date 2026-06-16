document.addEventListener('DOMContentLoaded', () => {
    // スクロール時にふわっと出す要素を指定（About, Works, Contact）
    const sections = document.querySelectorAll('#about, #works, #contact');
    
    // 最初はすべてのセクションにフェードイン用のクラスをつける
    sections.forEach(section => {
        section.classList.add('fade-in-section');
    });

    // 画面内に入ったかを判定する設定（Intersection Observer）
    const observer = new Intersection Observer((entries) => {
        entries.forEach(entry => {
            // 要素が画面に少しでも入ったらクラスを追加して表示させる
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // 一度表示されたら監視を解除して、何度も動かないようにする
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1 // 10%ほど画面に入ったらアニメーション開始
    });

    // 監視を開始
    sections.forEach(section => {
        observer.observe(section);
    });
});
