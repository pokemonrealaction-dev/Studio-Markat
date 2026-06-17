/* ==========================================
   STUDIO MARKAT
   form.js
========================================== */

// Replace these with your EmailJS values
const EMAILJS_PUBLIC_KEY = "YOUR_PUBLIC_KEY";
const EMAILJS_SERVICE_ID = "YOUR_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";

// Initialize EmailJS
emailjs.init(EMAILJS_PUBLIC_KEY);

const form = document.querySelector("form");

if(form){

form.addEventListener("submit",function(e){

e.preventDefault();

const button=form.querySelector("button");

button.disabled=true;
button.innerText="Sending...";

const formData={

name:form.querySelector('input[type="text"]').value,

email:form.querySelector('input[type="email"]').value,

country:form.querySelectorAll('input[type="text"]')[1].value,

drive:form.querySelector('input[type="url"]').value,

videoType:form.querySelector("select").value,

notes:form.querySelector("textarea").value,

length:
document.getElementById("finalLength")
?document.getElementById("finalLength").value
:""

};

// Validation

if(
formData.name.trim()==="" ||
formData.email.trim()===""
){

alert("Please fill all required fields.");

button.disabled=false;

button.innerText="Submit Project";

return;

}

// Send Email

emailjs.send(

EMAILJS_SERVICE_ID,

EMAILJS_TEMPLATE_ID,

formData

)

.then(function(){

alert(
"🎉 Thank you!\n\nYour project request has been sent successfully.\n\nStudio Markat will contact you soon."
);

form.reset();

const slider=document.getElementById("videoLength");

if(slider){

slider.value=10;

}

if(typeof calculatePrice==="function"){

calculatePrice();

}

button.disabled=false;

button.innerText="Submit Project";

})

.catch(function(error){

console.error(error);

alert(
"❌ Something went wrong.\nPlease try again later."
);

button.disabled=false;

button.innerText="Submit Project";

});

});

}