// Animated Counter
const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {
    const updateCounter = () => {
        const target = +counter.getAttribute("data-target");
        const count = +counter.innerText;

        const increment = target / 100;

        if (count < target) {
            counter.innerText = Math.ceil(count + increment);
            setTimeout(updateCounter, 20);
        } else {
            counter.innerText = target + "+";
        }
    };

    updateCounter();
});

// Fade Animation
const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
        if(entry.isIntersecting){
            entry.target.classList.add("fade");
        }
    });
});

document.querySelectorAll("section").forEach(sec=>{
    observer.observe(sec);
});

// Navbar Shadow on Scroll
window.addEventListener("scroll",()=>{

const nav=document.querySelector(".navbar");

if(window.scrollY>50){
nav.style.boxShadow="0 5px 20px rgba(0,0,0,.3)";
}
else{
nav.style.boxShadow="0 3px 10px rgba(0,0,0,.2)";
}

});