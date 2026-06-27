const bars = document.querySelectorAll(".progress-bar");

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            const bar = entry.target;
            bar.style.width = bar.dataset.width + "%";
        }
    });
},{
    threshold:0.5
});

bars.forEach(bar => observer.observe(bar));


// Navbar background effect

window.addEventListener("scroll", () => {
    const nav = document.querySelector("nav");

    if(window.scrollY > 50){
        nav.style.boxShadow = "0 5px 20px rgba(0,0,0,.3)";
    }else{
        nav.style.boxShadow = "none";
    }
});