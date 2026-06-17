/* ==========================================
   STUDIO MARKAT
   calculator.js
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ==========================================
       PRICING
    ========================================== */

    const PRICE_PER_MINUTE = 120;

    const ADDONS = {

        thumbnail:249,

        subtitles:299,

        color:399,

        greenscreen:499,

        motion:599,

        vfx:999,

        music:199,

        revision:199,

        priority:999

    };

    /* ==========================================
       ELEMENTS
    ========================================== */

    const slider = document.getElementById("videoLength");

    const minuteText = document.getElementById("minuteValue");

    const editingPrice = document.getElementById("editingPrice");

    const totalPrice = document.getElementById("totalPrice");

    const finalLength = document.getElementById("finalLength");

    const checkboxes = document.querySelectorAll(".addon");

    /* ==========================================
       CALCULATE
    ========================================== */

    function calculatePrice(){

        let minutes = Number(slider.value);

        let total = minutes * PRICE_PER_MINUTE;

        if(minuteText){

            minuteText.textContent = minutes + " Minutes";

        }

        if(finalLength){

            finalLength.value = minutes + " Minutes";

        }

        if(editingPrice){

            editingPrice.textContent = "₹" + total;

        }

        checkboxes.forEach(box=>{

            if(box.checked){

                total += ADDONS[box.value];

            }

        });

        if(totalPrice){

            totalPrice.textContent = "₹" + total;

        }

    }

    /* ==========================================
       EVENTS
    ========================================== */

    if(slider){

        slider.addEventListener("input",calculatePrice);

    }

    checkboxes.forEach(box=>{

        box.addEventListener("change",calculatePrice);

    });

    calculatePrice();

    /* ==========================================
       SHORTS PACKAGE
    ========================================== */

    const shorts=document.querySelectorAll(".short-package");

    shorts.forEach(card=>{

        card.addEventListener("click",()=>{

            shorts.forEach(c=>c.classList.remove("selected"));

            card.classList.add("selected");

        });

    });

    /* ==========================================
       THUMBNAIL PACKAGE
    ========================================== */

    const thumbs=document.querySelectorAll(".thumb-package");

    thumbs.forEach(card=>{

        card.addEventListener("click",()=>{

            thumbs.forEach(c=>c.classList.remove("selected"));

            card.classList.add("selected");

        });

    });

    /* ==========================================
       RESET BUTTON
    ========================================== */

    const reset=document.getElementById("resetCalculator");

    if(reset){

        reset.addEventListener("click",()=>{

            slider.value=10;

            checkboxes.forEach(box=>{

                box.checked=false;

            });

            calculatePrice();

        });

    }

    /* ==========================================
       ESTIMATE MESSAGE
    ========================================== */

    const estimate=document.getElementById("estimate");

    if(estimate){

        calculatePrice();

        estimate.innerHTML="Estimated pricing only. Final quote may vary depending on project complexity.";

    }

});