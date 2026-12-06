let intro = document.querySelector('.intro');
let logo = document.querySelector('.logo-header');
let logoSpan = document.querySelectorAll('.logo');

window.addEventListener('DOMContentLoaded', ()=>{
    //sjekker om brukeren allerede har sett animasjonen i denne økten
    if (sessionStorage.getItem('haveSeenIntro')){
        //Sjuler introen umiddelbart uten animasjonen
        intro.style.transition = "none";
        intro.style.top = "-100vh";
        return; //stopper resten av koden fra å kjøre
    }
    //Lagrer at animasjonen nå har sett
    sessionStorage.setItem('haveSeenIntro', 'true');


    setTimeout(()=>{

        logoSpan.forEach((span, idx)=>{
            setTimeout(()=>{
                span.classList.add('active');
            }, (idx + 1) * 400)
        });

        setTimeout(() =>{
            logoSpan.forEach((span, idx)=>{

                setTimeout(() =>{
                    span.classList.remove('active');
                    span.classList.add('fade');
                }, (idx + 1) * 60)
            })
        }, 2000)

        setTimeout(()=>{
            intro.style.top = '-100vh';
        }, 2300)
    })

    

})

