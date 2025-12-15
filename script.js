document.addEventListener('DOMContentLoaded', () => {

    // =================================
    // 1. SWIPER GALLERY INITIALIZATION
    // (ဓါတ်ပုံပြခန်း Slide Show)
    // =================================

    var mySwiper = new Swiper('.swiper-container', {
        loop: true,           // Slide တွေ ဆက်တိုက် ပြန်ပြနေစေရန်
        slidesPerView: 1,     // တစ်ခါတည်း ပုံ ၁ ပုံသာ ပြရန်
        spaceBetween: 30,     
        autoplay: {
            delay: 5000,      // ၅ စက္ကန့်တိုင်း အလိုအလျောက် ပြောင်းရန်
            disableOnInteraction: false, // အသုံးပြုသူနှိပ်ပြီးသော်လည်း အလိုအလျောက် ဆက်သွားရန်
        },
        
        // Pagination (အောက်က အဝိုင်းလေးများ)
        pagination: {
            el: '.swiper-pagination',
            clickable: true, 
        },
        
        speed: 800, // Transition မြန်နှုန်း
    });


    // =================================
    // 2. SCROLL FADE-IN ANIMATION
    // (အောက်သို့ Scroll လုပ်လျှင် ပေါ်လာသော Animation)
    // =================================
    
    const faders = document.querySelectorAll('.scroll-fade');

    const appearOptions = {
        threshold: 0,
        // Viewport အောက်ခြေမှ 100px မရောက်ခင် စတင်ပေါ်လာစေရန်
        rootMargin: "0px 0px -100px 0px" 
    };

    const appearOnScroll = new IntersectionObserver((entries, appearOnScroll) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            }
            entry.target.classList.add('visible'); // visible class ထည့်ပေးခြင်း
            appearOnScroll.unobserve(entry.target); // တစ်ကြိမ်ပေါ်ပြီးပါက ထပ်မစောင့်ကြည့်တော့ခြင်း
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });

    
    // =================================
    // 3. RIGHT CLICK DISABLE (ဓါတ်ပုံ Copy ယူခွင့် ပိတ်ခြင်း)
    // =================================
    
    document.addEventListener('contextmenu', function(e) {
        // ညာကလစ် (Context Menu) မပေါ်အောင် တားဆီးသည်
        e.preventDefault();
        // ဓါတ်ပုံပေါ် ညာကလစ်နှိပ်လျှင် အသိပေးစာ ပေးလိုပါက အောက်ပါအတိုင်း ဖွင့်နိုင်သည်
        // alert("ဓါတ်ပုံ ကူးယူခွင့် မပြုပါ");
    });
});