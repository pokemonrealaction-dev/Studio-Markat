/* ==========================================
   STUDIO MARKAT
   script.js
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ==========================
       LOADER
    ========================== */

    const loader = document.getElementById("loader");

    window.addEventListener("load", () => {

        setTimeout(() => {

            if(loader){

                loader.style.opacity = "0";
                loader.style.visibility = "hidden";

            }

        },1200);

    });

    /* ==========================
       STICKY NAVBAR
    ========================== */

    const header = document.querySelector("header");

    window.addEventListener("scroll",()=>{

        if(window.scrollY > 60){

            header.classList.add("scrolled");

        }

        else{

            header.classList.remove("scrolled");

        }

    });

    /* ==========================
       SMOOTH SCROLL
    ========================== */

    document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

        anchor.addEventListener("click",function(e){

            e.preventDefault();

            const target=document.querySelector(this.getAttribute("href"));

            if(target){

                target.scrollIntoView({

                    behavior:"smooth"

                });

            }

        });

    });

    /* ==========================
       SCROLL REVEAL
    ========================== */

    const reveals=document.querySelectorAll("section,.service-card,.package,.video-card,.contact-card");

    const revealOnScroll=()=>{

        reveals.forEach(item=>{

            const top=item.getBoundingClientRect().top;

            const visible=window.innerHeight-120;

            if(top<visible){

                item.classList.add("active");

            }

        });

    };

    window.addEventListener("scroll",revealOnScroll);

    revealOnScroll();

    /* ==========================
       ACTIVE NAVIGATION
    ========================== */

    const sections=document.querySelectorAll("section");

    const navLinks=document.querySelectorAll("nav ul li a");

    window.addEventListener("scroll",()=>{

        let current="";

        sections.forEach(section=>{

            const top=section.offsetTop-120;

            const height=section.clientHeight;

            if(pageYOffset>=top){

                current=section.getAttribute("id");

            }

        });

        navLinks.forEach(link=>{

            link.classList.remove("active");

            if(link.getAttribute("href")==="#"+current){

                link.classList.add("active");

            }

        });

    });

    /* ==========================
       SCROLL TO TOP
    ========================== */

    const topBtn=document.getElementById("topBtn");

    window.addEventListener("scroll",()=>{

        if(!topBtn) return;

        if(window.scrollY>500){

            topBtn.style.display="block";

        }

        else{

            topBtn.style.display="none";

        }

    });

    if(topBtn){

        topBtn.addEventListener("click",()=>{

            window.scrollTo({

                top:0,

                behavior:"smooth"

            });

        });

    }

    /* ==========================
       PARALLAX HERO
    ========================== */

    const heroImage=document.querySelector(".hero-right img");

    window.addEventListener("mousemove",(e)=>{

        if(!heroImage) return;

        const x=(window.innerWidth/2-e.clientX)/45;

        const y=(window.innerHeight/2-e.clientY)/45;

        heroImage.style.transform=`translate(${x}px,${y}px)`;

    });

    /* ==========================
       BUTTON RIPPLE
    ========================== */

    document.querySelectorAll(".btn-primary,.btn-secondary").forEach(button=>{

        button.addEventListener("click",function(e){

            const circle=document.createElement("span");

            const diameter=Math.max(this.clientWidth,this.clientHeight);

            const radius=diameter/2;

            circle.style.width=circle.style.height=diameter+"px";

            circle.style.left=e.clientX-this.offsetLeft-radius+"px";

            circle.style.top=e.clientY-this.offsetTop-radius+"px";

            circle.classList.add("ripple");

            const ripple=this.getElementsByClassName("ripple")[0];

            if(ripple){

                ripple.remove();

            }

            this.appendChild(circle);

        });

    });

    /* ==========================
       COUNTER
    ========================== */

    const counters=document.querySelectorAll(".counter");

    counters.forEach(counter=>{

        counter.innerText="0";

        const updateCounter=()=>{

            const target=+counter.dataset.target;

            const current=+counter.innerText;

            const increment=target/120;

            if(current<target){

                counter.innerText=Math.ceil(current+increment);

                requestAnimationFrame(updateCounter);

            }

            else{

                counter.innerText=target;

            }

        };

        updateCounter();

    });

    /* ==========================
       WEEKEND NOTICE
    ========================== */

    const day=new Date().getDay();

    const availability=document.querySelector(".availability");

    if(availability){

        if(day===6 || day===0){

            availability.innerHTML="🟡 Weekend - New projects will be reviewed on Monday.";

            availability.style.color="#FFD54A";

        }

    }

    /* ==========================
       CURRENT YEAR
    ========================== */

    const year=document.getElementById("year");

    if(year){

        year.textContent=new Date().getFullYear();

    }

    /* ==========================
       CONSOLE MESSAGE
    ========================== */

    console.log("%cStudio Markat","font-size:26px;font-weight:bold;color:#D4A017;");

    console.log("%cDesigned by Sudhanshu Sharma","color:white;font-size:14px;");

});