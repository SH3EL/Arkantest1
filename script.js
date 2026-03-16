document.addEventListener('DOMContentLoaded', () => {
    
    // التعامل مع شاشة التحميل (Preloader)
    const preloader = document.getElementById('preloader');
    
    // إخفاء الشاشة عند اكتمال تحميل الصفحة
    window.addEventListener('load', () => {
        preloader.classList.add('hide');
    });

    // تأثير الانتقال عند الضغط على الروابط
    const links = document.querySelectorAll('a');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // التحقق مما إذا كان الرابط داخلياً وليس مجرد سكرول في نفس الصفحة
            // نستثني الروابط التي تبدأ بـ # (مثل #about) إلا إذا كنا ننتقل لصفحة أخرى
            const isAnchor = href.startsWith('#');
            const isExternal = href.startsWith('http') && !href.includes(window.location.hostname);
            
            if (!isAnchor && !isExternal && href !== '#') {
                e.preventDefault(); // منع الانتقال الفوري
                preloader.classList.remove('hide'); // إظهار شاشة التحميل
                
                // الانتقال بعد مهلة بسيطة لظهور التأثير
                setTimeout(() => {
                    window.location.href = href;
                }, 500);
            }
        });
    });

    // تفعيل القائمة الجانبية في الموبايل
    const burger = document.getElementById('burger');
    const nav = document.getElementById('navLinks');
    const navLinks = document.querySelectorAll('.nav-links li');

    burger.addEventListener('click', () => {
        // تبديل الكلاس لظهور القائمة
        nav.classList.toggle('nav-active');

        // تحريك خطوط البرجر
        burger.classList.toggle('toggle');
    });
});