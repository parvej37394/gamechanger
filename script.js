// Shery.js Image Effect Setup
Shery.imageEffect("#back" , {style:5 , debug:true, gooey:true})




var elems = document.querySelectorAll(".elem");
var imgs = document.querySelectorAll("#back img");
let index = 0;
let animating = false;

// Click ની જગ્યાએ Wheel (Scroll) Event ઉમેરવામાં આવી છે
window.addEventListener("wheel", function (e) {
    if (animating) return;

    // નીચે તરફ સ્ક્રોલ (e.deltaY > 0) થાય ત્યારે જ આગળ વધશે
    if (e.deltaY > 0) {
        animating = true;

        let currentIndex = index;
        let totalItems = elems[0].querySelectorAll("h1").length;
        index = (index + 1) % totalItems;

        // ১. જૂનું h1 ટેક્સ્ટ ઉપર જશે (-100%)
        elems.forEach(function (elem) {
            let h1s = elem.querySelectorAll("h1");
            gsap.to(h1s[currentIndex], {
                top: "-100%",
                ease: "expo.inOut",
                duration: 1,
                onComplete: function () {
                    gsap.set(h1s[currentIndex], { top: "100%" });
                }
            });
        });

        // ২. જૂનો ફોટો Fade Out થશે
        if (imgs[currentIndex]) {
            gsap.to(imgs[currentIndex], {
                opacity: 0,
                duration: 1,
                ease: "power2.inOut"
            });
        }

        // ૩. નવું h1 ટેક્સ્ટ નિચેથી સ્ક્રીન પર આવશે (0%)
        elems.forEach(function (elem) {
            let h1s = elem.querySelectorAll("h1");
            gsap.to(h1s[index], {
                top: "0%",
                ease: "expo.inOut",
                duration: 1,
                onComplete: function () {
                    animating = false; // એનિમેશન પૂરું થતાં ફરી સ્ક્રોલ એનેબલ થશે
                }
            });
        });

        // ৪. નવો ફોટો Fade In થશે
        if (imgs[index]) {
            gsap.to(imgs[index], {
                opacity: 1,
                duration: 1,
                ease: "power2.inOut"
            });
        }
    }
});
