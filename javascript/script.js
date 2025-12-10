// add class open in setting-box
let settingBox = document.querySelector(".setting-box");
let icon = document.querySelector(".setting-box .list");
let optoinBox = document.querySelector(".optoin-box");
let headerPage = document.querySelector(".header-page");
let up = document.querySelector(".up");
let arrayLocal = ["color-opt", "randback", "bullets", "scroll"];
icon.addEventListener("click", ()=>{
    settingBox.classList.toggle("open");
});
// scroll nav
let navBtnSpan = document.querySelectorAll(".nav-btns span");
let navBtnYes = document.querySelector(".nav-btns .yes");
let navBtnNo = document.querySelector(".nav-btns .no");
let scrollLocal = localStorage.getItem("scroll");
if (scrollLocal != null){
    navBtnSpan.forEach(span=>{
        span.classList.remove("active");
    });
    if (scrollLocal == "yes"){
        navBtnYes.classList.add("active");
    }else{   
        navBtnNo.classList.add("active");
        headerPage.classList.remove("scroll");
    }
}
navBtnSpan.forEach(span=>{
    span.addEventListener("click", (e)=>{
        handelActive(navBtnSpan, e);
        localStorage.setItem("scroll", span.dataset.scroll);
    })
})
onscroll = function(){
    // add class scroll in header to fixed
    if (navBtnYes.classList.contains("active")){
        if (window.scrollY >= 50){
            headerPage.classList.add("scroll");
        }else{
            headerPage.classList.remove("scroll");
        }
    }else{
        headerPage.classList.remove("scroll");
    }
    // icon arrow scroll
    if (this.scrollY >= 900){
        up.classList.add("show");
    }else{
        up.classList.remove("show");
    }
    // gallary opacity
    if (this.scrollY >= gallary.offsetTop - 200){
        images.forEach((img)=>{
            img.classList.add("show");
        })
    }
    up.addEventListener("click", ()=>{
        this.scrollTo({
            top:0,
            behavior:'smooth',
        })
    })
}
// save color in localstorge
let getColorTOLocal = localStorage.getItem("color-opt");
let colorsLI = document.querySelectorAll(".colors li");
if (getColorTOLocal !== null){
    document.documentElement.style.setProperty("--main-color", getColorTOLocal);
    colorsLI.forEach(li=>{
        li.classList.remove("active");
        if (li.dataset.color == getColorTOLocal){
            li.classList.add("active");
        }
    })
}
// change main color
colorsLI.forEach(li=>{
    li.style.backgroundColor = li.dataset.color;  
    li.addEventListener("click", ()=>{
        document.documentElement.style.setProperty("--main-color", li.dataset.color);
        localStorage.setItem("color-opt", li.dataset.color);
    })
    li.addEventListener("click", (e)=>{
        handelActive(colorsLI, e);
    })
});
// change background
// select landing page
let landingPage = document.querySelector(".landing-page");
let background = ['1.jpg', '2.jpg', '3.jpg', '4.jpg', '5.jpg'];
let randomArrayNum = [];
let btns = document.querySelectorAll(".btns span");
let btnYes = document.querySelector(".btns .yes");
let btnNo = document.querySelector(".btns .no");
let randBackLocal = localStorage.getItem("randback");
if (randBackLocal !== null){
    if (randBackLocal == 'yes'){
        btnYes.classList.add("active");
        btnNo.classList.remove("active");
    }else{
        btnNo.classList.add("active");
        btnYes.classList.remove("active");
    }
}
function handelActive(elements, event){
    elements.forEach(el=>{
        el.classList.remove("active");
    })
    event.target.classList.add("active");
}
btns.forEach(btn=>{
    btn.addEventListener("click", (e)=>{
        handelActive(btns, e);
        localStorage.setItem("randback", btn.dataset.randback);
    })
})
setInterval(()=>{
    if (btnYes.classList.contains("active")){
        let randomNum;
        if (randomArrayNum.length == background.length){
            randomArrayNum = [];
        }
        do {
            randomNum = Math.floor(Math.random() * background.length);
        } while (randomArrayNum.includes(randomNum));
        randomArrayNum.push(randomNum);
        landingPage.style.backgroundImage = `url(image/${background[randomNum]})`;
    }
}, 5000);
// our skills
// select our skills
let skills = document.querySelector(".skills");
let spans = document.querySelectorAll(".prog span");
window.addEventListener("scroll", ()=>{
    let spanOffsetTop = skills.offsetTop;
    if (scrollY >=  spanOffsetTop - 250){
        spans.forEach(span=>{
            span.style.width = span.dataset.width;
        })
    }
});
// our gallary
let gallary = document.querySelector(".gallary");
let images = document.querySelectorAll(".gallary img");
images.forEach(img=>{
    img.addEventListener("click", (e)=>{
        // creat overlay
        let overLay = document.createElement("div");
        overLay.className = 'overlay-gallary';
        document.body.appendChild(overLay);
        //creat popup
        let popupBox = document.createElement("div");
        popupBox.className = 'popup-box';
        if (img.alt !== null){
            let heading = document.createElement("h3");
            heading.innerHTML = img.alt;
            popupBox.appendChild(heading);
        }
        let imgPopup = document.createElement("img");
        imgPopup.src = img.src;
        popupBox.appendChild(imgPopup);
        document.body.appendChild(popupBox);
        // creat close span
        let btnClose = document.createElement("span");
        btnClose.className = 'close-btn';
        btnClose.innerHTML = 'x';
        popupBox.appendChild(btnClose);
        btnClose.onclick = function(){
            overLay.remove();
            popupBox.remove();
        }
    })
})
// time line
let year = document.querySelector(".year");
let date = new Date().getFullYear();
year.innerHTML = date;
// select all bullest
let bullets = document.querySelectorAll(".bullets .bullet");
let parenBullets = document.querySelector(".bullets");
bullets.forEach(bullet =>{
    bullet.addEventListener("click", _=>{
        document.querySelector(`.${bullet.dataset.section}`).scrollIntoView({
            behavior: 'smooth',
        })
    })
})
// select btns bullets
let btnsBullets = document.querySelectorAll(".bullets-btns span");
let btnsBulletYes = document.querySelector(".bullets-btns .yes");
let btnsBulletNo = document.querySelector(".bullets-btns .no");
if (localStorage.getItem("bullets") !== null){
    btnsBullets.forEach(btn=>{
        btn.classList.remove("active");
    })
    if (localStorage.getItem("bullets") == "yes"){
        btnsBulletYes.classList.add("active");
        parenBullets.classList.remove("hide");
    }else{
        btnsBulletNo.classList.add("active");
        parenBullets.classList.add("hide");        
    }
}
btnsBullets.forEach(btn=>{
    btn.addEventListener("click", (e)=>{
        if (btn.classList.contains("yes")){
            parenBullets.classList.remove("hide");
        }else{
            parenBullets.classList.add("hide");
        }
        handelActive(btnsBullets, e);
        localStorage.setItem("bullets", btn.dataset.bullets);
    })
})
// reset btn
let reset = document.querySelector(".reset");
reset.addEventListener("click",_=>{
    for(let i = 0; i < arrayLocal.length; i++){
        localStorage.removeItem(arrayLocal[i]);
    }
    location.reload();
})
// click toggle
let toggle = document.querySelector(".toggle");
let links = document.querySelector(".mega-links .links");
toggle.addEventListener("click", (e)=>{
    e.stopPropagation();
    links.classList.toggle("open");
})
links.addEventListener('click', (e)=>{
    e.stopPropagation();
})
document.addEventListener("click", (e)=>{
    if (e.target != toggle && e.target !== links){
        links.classList.remove("open");
    }
})
// click onkeaypourd escape
document.addEventListener("keydown", (e)=>{
    if (e.key == 'Escape'){
        links.classList.remove("open");
    }
})