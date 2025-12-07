// == Header Section ==
// ==elements access==
let menuIcon = document.querySelector(".ri-menu-line")
let croseIcon = document.querySelector(".ri-close-large-line")
let ulSection = document.querySelector("ul")
let bodyStructure = document.querySelector("body")
let backUp = 0
// ==elements access close==

// ==elements actions==
menuIcon.addEventListener("click",()=>{
    if(backUp==0){
        ulSection.style.marginLeft="-10px"
        ulSection.style.transition="0.8s"
        menuIcon.style.color="blueviolet"
        bodyStructure.style.overflowY="hidden"
        backUp=1
    }else{
        ulSection.style.marginLeft="-500px"
        ulSection.style.transition="0.8s"
        menuIcon.style.color="black"
        bodyStructure.style.overflowY="visible"
        backUp=0
    }
})
croseIcon.addEventListener("click",()=>{
    bodyStructure.style.overflowY="visible"
    menuIcon.style.color="black"
    ulSection.style.marginLeft="-500px"
    ulSection.style.transition="0.8s"
})
// ==elements actions close==
// == Header Close ==

// main gasp

gsap.to(".main-pic1",{
    opacity:1,
    duration:2,
})
gsap.to(".main-heading",{
    opacity:1,
    duration:1,
})
gsap.to(".main-paragraph1",{
    opacity:1,
    duration:1,
})
gsap.to(".main-paragraph2",{
    opacity:1,
    duration:1,
})
gsap.to(".main-paragraph3",{
    opacity:1,
    duration:1,
})
gsap.to(".main-btn1",{
    opacity:1,
    duration:1,
})
// About Gsap 

gsap.to("#about-container2 .box5",{
    y:-380,
      opacity:1,
      rotate:0,
      scrollTrigger:{
        trigger:".about",
        scroller:"body",
        start:"top 50%",
        end:"top 50%",
        scrub:2.5,
      }  
})

gsap.to("#about-container2 .box6",{
    y:-380,
      opacity:1,
      rotate:0,
      scrollTrigger:{
        trigger:".about",
        scroller:"body",
        start:"top 50%",
        end:"top 50%",
        scrub:2.5,
      }  
})

gsap.to("#about-container2 .box7",{
    y:-380,
      opacity:1,
      rotate:0,
      scrollTrigger:{
        trigger:".about",
        scroller:"body",
        start:"top 50%",
        end:"top 50%",
        scrub:2.5,
      }  
})

gsap.to("#about-container2 .box8",{
    y:-380,
      opacity:1,
      rotate:0,
      scrollTrigger:{
        trigger:".about",
        scroller:"body",
        start:"top 50%",
        end:"top 50%",
        scrub:2.5,
      }  
})

gsap.to(".about-paragraphlast",{
    y:-350,
    scrollTrigger:{
        trigger:".about",
        scroller:"body",
        start:"top 50%",
        end:"top 50%",
        scrub:2.5,
      }  
})

gsap.to("#about-container1 .box1",{
    y:-250,
      opacity:1,
      rotate:0,
      scrollTrigger:{
        trigger:".about",
        scroller:"body",
        start:"top 50%",
        end:"top 50%",
        scrub:2.5,
      }  
})

gsap.to("#about-container1 .box2",{
    y:-250,
      opacity:1,
      rotate:0,
      scrollTrigger:{
        trigger:".about",
        scroller:"body",
        start:"top 50%",
        end:"top 50%",
        scrub:2.5,
      }  
})

gsap.to("#about-container1 .box3",{
    y:-250,
      opacity:1,
      rotate:0,
      scrollTrigger:{
        trigger:".about",
        scroller:"body",
        start:"top 50%",
        end:"top 50%",
        scrub:2.5,
      }  
})

gsap.to("#about-container1 .box4",{
    y:-250,
      opacity:1,
      rotate:0,
      scrollTrigger:{
        trigger:".about",
        scroller:"body",
        start:"top 50%",
        end:"top 50%",
        scrub:2.5,
      }  
})

gsap.to(".about-heading",{
    y:-150,
    opacity:1,
    scrollTrigger:{
        trigger:".about",
        scroller:"body",
        start:"top 50%",
        end:"top 50%",
        scrub:2.5,
      },  
      duration:4,
})

// Services Gsap 

gsap.to(".services-pic1",{
    scale:1,
    duration:1,
    scrollTrigger:{
        trigger:".services",
        scroller:"body",
        scrub:2,
        start:"top 50%",
        end:"top 50%"

    }
})

gsap.to(".services-pic2",{
    scale:1,
    duration:1,
    scrollTrigger:{
        trigger:".services",
        scroller:"body",
        scrub:2,
        start:"top 50%",
        end:"top 50%"

    }
})
    
gsap.to(".services-heading1",{
    x:760,
    scale:1,
    duration:2,
    delay:2,
    scrollTrigger:{
        trigger:".services",
        scroller:"body",
        scrub:2,
        start:"top 50%",
        end:"top 50%"
    }
})

gsap.to(".services-paragraph1",{
    scale:1,
    duration:1,
    delay:1,
    scrollTrigger:{
        trigger:".services",
        scroller:"body",
        scrub:2,
        start:"top 50%",
        end:"top 50%"
    }  
})

gsap.to(".servicesparagraphsp1",{
    scale:1,
    duration:1,
    delay:1,
    scrollTrigger:{
        trigger:".services",
        scroller:"body",
        scrub:2,
        start:"top 50%",
        end:"top 50%"
    }  
})

gsap.to(".servicesparagraphsp-2",{
    scale:1,
    duration:1,
    delay:1,
    scrollTrigger:{
        trigger:".services",
        scroller:"body",
        scrub:2,
        start:"top 50%",
        end:"top 50%"
    }  
})

gsap.to(".services-paragraphlastleft",{
    x:700,
    scale:1,
    duration:1,
    delay:1,
    scrollTrigger:{
        trigger:".services",
        scroller:"body",
        scrub:2,
        start:"top 50%",
        end:"top 50%"
    }
})

// == right 

gsap.to(".services-heading2",{
    scale:1,
    duration:2,
    delay:2,
    scrollTrigger:{
        trigger:".services",
        scroller:"body",
        scrub:2,
        start:"top 50%",
        end:"top 50%"
    }
})

gsap.to(".services-paragraph2",{
    scale:1,
    duration:2,
    delay:2,
    scrollTrigger:{
        trigger:".services",
        scroller:"body",
        scrub:2,
        start:"top 50%",
        end:"top 50%"
    }
})

gsap.to(".services-paragraphlastright",{
    scale:1,
    duration:2,
    delay:2,
    scrollTrigger:{
        trigger:".services",
        scroller:"body",
        scrub:2,
        start:"top 50%",
        end:"top 50%"
    }
})

// yoga class 

gsap.to(".yoga-heading",{
    y:130,
    scale:1,
    duration:6,
    opacity:1,
    scrollTrigger:{
        trigger:".Yoga",
        scroller:"body",
        start:"top 50%",
        end:"top 50%",
        scrub:2,
    }
})

gsap.to(".yoga-paragraph1",{
    y:350,
    scale:1,
    duration:6,
    opacity:1,
    scrollTrigger:{
        trigger:".Yoga",
        scroller:"body",
        start:"top 50%",
        end:"top 50%",
        scrub:2,
    }
})

gsap.to(".yoga-paragraph2",{
    y:350,
    scale:1,
    opacity:1,
    duration:6,
    scrollTrigger:{
        trigger:".Yoga",
        scroller:"body",
        start:"top 50%",
        end:"top 50%",
        scrub:2,
    }
})

gsap.to(".yogapic",{
    rotate:0,
    scrollTrigger:{
        trigger:".Yoga",
        scroller:"body",
        start:"top 50%",
        end:"top 50%",
        scrub:2,
    }
})


gsap.to(".yogafirstlastparagraph",{
    y:-100,
    scrollTrigger:{
        trigger:".yogapic",
        scroller:"body",
        start:"top 5%",
        end:"top 5%",
        scrub:2,
    }
})

gsap.to(".yogalastbtn",{
    y:-150,
    scrollTrigger:{
        trigger:".yogapic",
        scroller:"body",
        start:"top 5%",
        end:"top 5%",
        scrub:2,
    }
})

// Next Gsap 

gsap.to(".nexone-heading",{
    x:115,
    scale:1,
    opacity:1,
    scrollTrigger:{
        trigger:".nextone",
        scroller:"body",
        start:"top 50%",
        end:"top 50%",
        scrub:2,
    }
})

gsap.to(".nextone-paragraph",{
    opacity:1,
    scale:1,
    scrollTrigger:{
        trigger:".nextone",
        scroller:"body",
        start:"top 50%",
        end:"top 50%",
        scrub:2.5,
    }  
})

gsap.to(".nextonelastp",{
    opacity:1,
    scale:1,
    scrollTrigger:{
        trigger:".nextone",
        scroller:"body",
        start:"top 50%",
        end:"top 50%",
        scrub:2.5,
    }  
})

gsap.to(".nextbtn",{
    opacity:1,
    scale:1,
    scrollTrigger:{
        trigger:".nextone",
        scroller:"body",
        start:"top 50%",
        end:"top 50%",
        scrub:2.5,
    }  
})

// incredible Gsap 

gsap.to(".incrediblepicleft",{
    opacity:1,
    scale:1,
    scrollTrigger:{
        trigger:".incredible",
        scroller:"body",
        start:"top 50%",
        end:"top 50%",
        scrub:2.5,
    }  
})

gsap.to(".incredible-heading",{
    opacity:1,
    x:-550,
    scrollTrigger:{
        trigger:".incredible",
        scroller:"body",
        start:"top 50%",
        end:"top 50%",
        scrub:2.5,
    }
})

gsap.to(".incredibleparagraph",{
    opacity:1,
    x:-550,
    width:"300px",
    scrollTrigger:{
        trigger:".incredible",
        scroller:"body",
        start:"top 50%",
        end:"top 50%",
        scrub:2.5,
    }
})

gsap.to(".incredible-paragraph1",{
    opacity:1,
    x:-550,
    scrollTrigger:{
        trigger:".incredible",
        scroller:"body",
        start:"top 50%",
        end:"top 50%",
        scrub:2.5,
    }  
})

gsap.to(".incredible-paragraph2",{
    opacity:1,
    x:-550,
    scrollTrigger:{
        trigger:".incredible",
        scroller:"body",
        start:"top 50%",
        end:"top 50%",
        scrub:2.5,
    } 
})

gsap.to(".incredible-btn",{
    x:-550,
    opacity:1,
    rotate:360,
    scrollTrigger:{
        trigger:".incredible",
        scroller:"body",
        start:"top 50%",
        end:"top 50%",
        scrub:2.5,
    },
    width:"250px",
})

// meet gsap 

gsap.to(".meet-heading",{
    opacity:1,
    x:350,
    scrollTrigger:{
        trigger:".meet",
        scroller:"body",
        start:"top 50%",
        end:"top 50%",
        scrub:2.5,
    },
})

gsap.to(".meet-paragraph1",{
    opacity:1,
    x:350,
    scrollTrigger:{
        trigger:".meet",
        scroller:"body",
        start:"top 50%",
        end:"top 50%",
        scrub:2.5,
    },  
})

gsap.to(".meet-paragraph2",{
    opacity:1,
    x:350,
    scrollTrigger:{
        trigger:".meet",
        scroller:"body",
        start:"top 50%",
        end:"top 50%",
        scrub:2.5,
    },  
})

gsap.to(".meet-paragraph3",{
    opacity:1,
    x:350,
    scrollTrigger:{
        trigger:".meet",
        scroller:"body",
        start:"top 50%",
        end:"top 50%",
        scrub:2.5,
    },  
})

gsap.to(".meetparagraphlastone",{
    opacity:1,
    x:350,
    scrollTrigger:{
        trigger:".meet",
        scroller:"body",
        start:"top 50%",
        end:"top 50%",
        scrub:2.5,
    },
})

gsap.to(".meet-btn",{
    opacity:1,
    scrollTrigger:{
        trigger:".meet",
        scroller:"body",
        start:"top 50%",
        end:"top 50%",
        scrub:2.5,
    },
})

gsap.to(".meet-pic",{
    opacity:1,
    x:-700,
    scrollTrigger:{
        trigger:".meet",
        scroller:"body",
        start:"top 50%",
        end:"top 50%",
        scrub:2.5,
    },
})

// contact gasp 

gsap.to(".contact-heading",{
    x:400,
    scrollTrigger:{
        trigger:".contact",
        scroller:"body",
        start:"top 50%",
        end:"top 50%",
        scrub:2.5,
    },
})

gsap.to(".contact-paragraph",{
    x:500,
    scrollTrigger:{
        trigger:".contact",
        scroller:"body",
        start:"top 50%",
        end:"top 50%",
        scrub:2.5,
    },  
})

gsap.to(".line1",{
    x:528,
    scrollTrigger:{
        trigger:".contact",
        scroller:"body",
        start:"top 50%",
        end:"top 50%",
        scrub:2.5,
    },
})

gsap.to(".contact-h4",{
    x:400,
    scrollTrigger:{
        trigger:".contact",
        scroller:"body",
        start:"top 50%",
        end:"top 50%",
        scrub:2.5,
    },  
})

gsap.to(".contact-paragraph2",{
    x:410,
    scrollTrigger:{
        trigger:".contact",
        scroller:"body",
        start:"top 50%",
        end:"top 50%",
        scrub:2.5,
    },  
})


gsap.to(".line2",{
    x:580,
    scrollTrigger:{
        trigger:".contact",
        scroller:"body",
        start:"top 50%",
        end:"top 50%",
        scrub:2.5,
    },
})


gsap.to(".contact-h42",{
    x:400,
    scrollTrigger:{
        trigger:".contact",
        scroller:"body",
        start:"top 50%",
        end:"top 50%",
        scrub:2.5,
    },  
})

gsap.to(".contact-paragraph3",{
    x:410,
    scrollTrigger:{
        trigger:".contact",
        scroller:"body",
        start:"top 50%",
        end:"top 50%",
        scrub:2.5,
    },  
})


gsap.to(".line3",{
    x:580,
    scrollTrigger:{
        trigger:".contact",
        scroller:"body",
        start:"top 50%",
        end:"top 50%",
        scrub:2.5,
    },
})

gsap.to(".contact-h43",{
    x:400,
    scrollTrigger:{
        trigger:".contact",
        scroller:"body",
        start:"top 50%",
        end:"top 50%",
        scrub:2.5,
    },  
})

gsap.to(".contact-paragraph4",{
    x:410,
    scrollTrigger:{
        trigger:".contact",
        scroller:"body",
        start:"top 50%",
        end:"top 50%",
        scrub:2.5,
    },  
})

gsap.to(".contact-lastparagrah",{
    x:410,
    scrollTrigger:{
        trigger:".contact",
        scroller:"body",
        start:"top 50%",
        end:"top 50%",
        scrub:2.5,
    },  
})

gsap.to("form",{
    opacity:1,
    scale:1,
    scrollTrigger:{
        trigger:".contact",
        scroller:"body",
        start:"top 50%",
        end:"top 50%",
        scrub:2.5,
    },
})