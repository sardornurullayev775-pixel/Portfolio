document.addEventListener('DOMContentLoaded',  ()=>{
    const hamburger = document.querySelector('.hamburger');
    const mobileMenu = document.querySelector('.mobile-menu');
    const closeMenu = document.querySelector('.close-menu');
    const mobileLinks = document.querySelectorAll('.mobile-nav-links a');

    function toggleMenu(){
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden':'auto';
    }

    if (hamburger){
        hamburger.addEventListener('click', toggleMenu);
    }

    if (closeMenu){
        closeMenu.addEventListener('click', toggleMenu);
    }
    
    mobileLinks.forEach(link =>{
        link.addEventListener('click', ()=>{
            if(mobileMenu.classList.contains('active')){
                toggleMenu()
            }
        })
    })

    window.addEventListener('resize', ()=> {
        if(window.innerWidth > 768 && mobileMenu.classList.contains('active')){
            toggleMenu()
        }
    })

    const observerOptions ={
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    }

    const observer = new IntersectionObserver((entries, observer) =>{
        entries.forEach(entry =>{
            if(entry.isIntersecting){
                entry.target.classList.add('visable');
                observer.unobserve(entry.target);
            }
        })
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-in-on-scroll');
    fadeElements.forEach(el => observer.observe(el));

    const navbar = document.querySelector('navbar');
    window.addEventListener('scroll', ()=>{
        if(window.scrollY > 50){
            navbar.style.background = 'rgba(255,255,255,0.95)';
            navbar.style.boxSHadow = '0 5px 20px rgba(0,0,0,0.1)';
        } else{
            navbar.style.background = ' rgba(255,255,255,0.8)';
            navbar.style.boxSHadow = '0 2px 20px rgba(0,0,0,9.05)';
        }
    });

    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a'); 
    
    window.addEventListener('scroll', ()=>{
        let current = '';
        sections.forEach(section =>{
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if(scrollY > (sectionTop - 200)){
                current = section.getAttribute('id');
            }
        })

        navLinks.forEach(link =>{
            link.classList.remove('active');
            if(link.getAttribute('href').includes(current)){
                link.classList.add('active');
            }
        })
    })
    
})









               



                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             