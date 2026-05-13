
// Simple Beginner JavaScript Functions

function changeHeroImage() {
    const heroImg = document.getElementById('heroImage');
    const images = [
        "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=1200",
        "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&q=80&w=1200",
        "https://images.unsplash.com/photo-1444858291040-58f756a3bcd6?auto=format&fit=crop&q=80&w=1200"
    ];
    
    // Pick a random image from the list
    const randomIndex = Math.floor(Math.random() * images.length);
    heroImg.src = images[randomIndex];
}

function validateForm() {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    
    if (name == "" || email == "") {
        alert("Please fill out your name and email!");
        return false;
    } else {
        alert("Thank you, " + name + "! We received your query about farming.");
        return true;
    }
}

// Log a message to the console when the page is ready
console.log("Welcome to the Indian Agriculture project site!");
