/*================================
        APTECH VISION
        CONTACT + LOCATION SYSTEM
================================*/



const contactForm =
document.getElementById("contactForm");



contactForm.addEventListener(
"submit",
function(e){


e.preventDefault();



const name =
document.querySelector(
'input[placeholder="Your Name"]'
).value.trim();



const email =
document.querySelector(
'input[placeholder="Your Email"]'
).value.trim();



const subject =
document.querySelector(
'input[placeholder="Subject"]'
).value.trim();



const message =
document.querySelector(
"textarea"
).value.trim();





if(
name === "" ||
email === "" ||
subject === "" ||
message === ""
){


showMessage(
"Please fill all fields",
"error"
);


return;


}





if(!validateEmail(email)){


showMessage(
"Please enter a valid email",
"error"
);


return;


}





showMessage(

"Message sent successfully!",

"success"

);



contactForm.reset();


});







function validateEmail(email){


return /^[^\s@]+@[^\s@]+\.[^\s@]+$/

.test(email);


}








function showMessage(text,type){


const old =
document.querySelector(".form-message");


if(old){

old.remove();

}



const box =
document.createElement("div");


box.className =
"form-message "+type;


box.innerText=text;



contactForm.prepend(box);



setTimeout(()=>{


box.remove();


},4000);


}








/*================================
        LOCATION API
================================*/



const locationBtn =
document.getElementById("locationBtn");



const map =
document.getElementById("map");





locationBtn.addEventListener(
"click",
()=>{


if(navigator.geolocation){



navigator.geolocation.getCurrentPosition(

(position)=>{


let latitude =
position.coords.latitude;


let longitude =
position.coords.longitude;



map.src =

`https://www.google.com/maps?q=${latitude},${longitude}&output=embed`;



},



()=>{


alert(
"Location permission denied."
);


}



);



}

else{


alert(
"Geolocation is not supported."
);


}



});