// DARK MODE WITH SAVE
const toggleBtn = document.getElementById("themeToggle");

if(localStorage.getItem("theme") === "dark"){
    document.body.classList.add("dark");
}

toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    localStorage.setItem("theme",
        document.body.classList.contains("dark") ? "dark" : "light"
    );
});

// TYPING EFFECT
const roles = ["Computer Science", "Full Stack Developer", "CETA"];
let roleIndex = 0;
let charIndex = 0;
const typingElement = document.getElementById("typing");

function typeEffect() {
    if(charIndex < roles[roleIndex].length){
        typingElement.textContent += roles[roleIndex].charAt(charIndex);
        charIndex++;
        setTimeout(typeEffect, 100);
    } else {
        setTimeout(eraseEffect, 1500);
    }
}

function eraseEffect() {
    if(charIndex > 0){
        typingElement.textContent =
            roles[roleIndex].substring(0, charIndex-1);
        charIndex--;
        setTimeout(eraseEffect, 50);
    } else {
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(typeEffect, 500);
    }
}

typeEffect();

// GALLERY
const gallery = document.querySelector(".gallery");
const images = document.querySelectorAll(".gallery img");
const leftArrow = document.querySelector(".left");
const rightArrow = document.querySelector(".right");
let index = 0;

function updateGallery(){
    gallery.style.transform = `translateX(${-index * 100}%)`;
}

rightArrow.addEventListener("click",()=>{
    index = (index+1)%images.length;
    updateGallery();
});

leftArrow.addEventListener("click",()=>{
    index = (index-1+images.length)%images.length;
    updateGallery();
});

// AUTO SLIDE
setInterval(()=>{
    index = (index+1)%images.length;
    updateGallery();
},5000);

window.addEventListener("load", () => {
    const loader = document.getElementById("loader");
    loader.style.opacity = "0";
    setTimeout(() => loader.style.display = "none", 500);
});

const sections = document.querySelectorAll(".section");

window.addEventListener("scroll", () => {
    sections.forEach(sec => {
        const top = sec.getBoundingClientRect().top;
        if(top < window.innerHeight - 100){
            sec.classList.add("show");
        }
    });
});

const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {
    let current = "";

    document.querySelectorAll("section").forEach(section => {
        const sectionTop = section.offsetTop;
        if(pageYOffset >= sectionTop - 200){
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if(link.getAttribute("href") === "#" + current){
            link.classList.add("active");
        }
    });
});

const cursorGlow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove", (e) => {
    cursorGlow.style.left = e.clientX + "px";
    cursorGlow.style.top = e.clientY + "px";
});

// IMAGE MODAL
const modal = document.getElementById("imageModal");
const modalImg = document.getElementById("modalImg");
const closeBtn = document.querySelector(".close");

document.querySelectorAll(".gallery img").forEach(img => {
    img.addEventListener("click", () => {
        modal.style.display = "block";
        modalImg.src = img.src;
    });
});

closeBtn.onclick = () => modal.style.display = "none";

modal.onclick = () => modal.style.display = "none";

let startX = 0;
let isDragging = false;

gallery.addEventListener("mousedown", (e) => {
    isDragging = true;
    startX = e.pageX;
});

gallery.addEventListener("mouseup", (e) => {
    if(!isDragging) return;
    let diff = e.pageX - startX;

    if(diff > 50){
        index = (index - 1 + images.length) % images.length;
    } else if(diff < -50){
        index = (index + 1) % images.length;
    }

    updateGallery();
    isDragging = false;
});

// Mobile swipe
gallery.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
});

gallery.addEventListener("touchend", (e) => {
    let diff = e.changedTouches[0].clientX - startX;

    if(diff > 50){
        index = (index - 1 + images.length) % images.length;
    } else if(diff < -50){
        index = (index + 1) % images.length;
    }

    updateGallery();
});

document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", function(e){
        e.preventDefault();
        const target = this.getAttribute("href");

        document.body.classList.add("fade-out");

        setTimeout(() => {
            window.location.hash = target;
            document.body.classList.remove("fade-out");
        }, 500);
    });
});

const chatBtn = document.querySelector(".chat-button");
const chatBox = document.querySelector(".chat-box");
const chatInput = document.getElementById("chatInput");
const chatMessages = document.querySelector(".chat-messages");

chatBtn.addEventListener("click", () => {
    chatBox.style.display =
        chatBox.style.display === "flex" ? "none" : "flex";
    chatBox.style.display = "flex";
});

chatInput.addEventListener("keypress", function(e){
    if(e.key === "Enter"){
        let userText = chatInput.value;
        appendMessage("You: " + userText);
        chatInput.value = "";

        setTimeout(() => {
            appendMessage("AI: I am Kenji's AI assistant 🤖");
        }, 500);
    }
});

function appendMessage(msg){
    const div = document.createElement("div");
    div.textContent = msg;
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

const uploadInput = document.getElementById("uploadProfile");
const profilePreview = document.getElementById("profilePreview");
const deleteBtn = document.getElementById("deleteProfile");

// Load saved image on page load
window.addEventListener("load", () => {
    const savedImage = localStorage.getItem("profileImage");
    if (savedImage) {
        profilePreview.src = savedImage;
    }
});

// Upload new image
uploadInput.addEventListener("change", function () {
    const file = this.files[0];

    if (file) {
        const reader = new FileReader();

        reader.onload = function (e) {
            profilePreview.src = e.target.result;

            // Save in localStorage
            localStorage.setItem("profileImage", e.target.result);
        };

        reader.readAsDataURL(file);
    }
});

// Delete image
deleteBtn.addEventListener("click", () => {
    profilePreview.src = "graduation.jpg"; // default image
    localStorage.removeItem("profileImage");
});

document.addEventListener("DOMContentLoaded", function () {

    const uploadInput = document.getElementById("uploadProfile");
    const profilePreview = document.getElementById("profilePreview");
    const deleteBtn = document.getElementById("deleteProfile");

    if (!uploadInput || !profilePreview || !deleteBtn) {
        console.log("Profile elements not found.");
        return;
    }

    // Load saved image
    const savedImage = localStorage.getItem("profileImage");
    if (savedImage) {
        profilePreview.src = savedImage;
    }

    // Upload image
    uploadInput.addEventListener("change", function () {
        const file = this.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function (e) {
                profilePreview.src = e.target.result;
                localStorage.setItem("profileImage", e.target.result);
            };
            reader.readAsDataURL(file);
        }
    });

    // Delete image
    deleteBtn.addEventListener("click", function () {
        profilePreview.src = "graduation.jpg"; // match your actual file name
        localStorage.removeItem("profileImage");
    });

    // MODAL PART
    const modal = document.getElementById("imageModal");
    const modalImg = document.getElementById("modalImg");
    const closeModal = document.getElementById("closeModal");

    if (modal && modalImg && closeModal) {

        profilePreview.addEventListener("click", function () {
            modal.style.display = "block";
            modalImg.src = profilePreview.src;
        });

        closeModal.addEventListener("click", function () {
            modal.style.display = "none";
        });

        window.addEventListener("click", function (e) {
            if (e.target === modal) {
                modal.style.display = "none";
            }
        });
    }

});

// Function to handle image upload
function setupImageUpload(inputId, containerId) {
    const input = document.getElementById(inputId);
    const container = document.getElementById(containerId);

    input.addEventListener("change", function () {
        const file = this.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = function (e) {
            const imgWrapper = document.createElement("div");
            imgWrapper.classList.add("image-wrapper");

            const img = document.createElement("img");
            img.src = e.target.result;

            const delBtn = document.createElement("button");
            delBtn.textContent = "Delete";
            delBtn.classList.add("delete-btn");

            delBtn.onclick = function () {
                imgWrapper.remove();
            };

            imgWrapper.appendChild(img);
            imgWrapper.appendChild(delBtn);
            container.appendChild(imgWrapper);
        };

        reader.readAsDataURL(file);
    });
}

// Setup for AI SaaS
setupImageUpload("uploadSaas", "saasImages");

// Setup for Workout
setupImageUpload("uploadWorkout", "workoutImages");

// Setup for Certification
setupImageUpload("uploadCert", "certImages");