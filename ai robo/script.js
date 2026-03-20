document.addEventListener("DOMContentLoaded", () => {
    const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    
    if (!recognition) {
        alert("Speech Recognition API is not supported in this browser.");
        return;
    }

    recognition.lang = "en-US";

    const btn = document.querySelector("#btn");

    if (!btn) {
        console.error("Button not found in the document.");
        return;
    }

    function Speak(text) {
        if (!window.speechSynthesis) {
            alert("Speech Synthesis is not supported in this browser.");
            return;
        }
        const abc = new SpeechSynthesisUtterance(text);
        window.speechSynthesis.speak(abc);
    }

    function HandleCommands(Command) {
        // Normalize the command to make sure case doesn't matter
        const commandLower = Command.toLowerCase();
        console.log("Processed Command:", commandLower); // Debugging command input
        
        if (commandLower.includes("open youtube")) {
            Speak("Opening YouTube...");
            window.open("https://www.youtube.com", "_blank");
        } else if (commandLower.includes("open facebook")) {
            Speak("Opening Facebook...");
            window.open("https://www.facebook.com", "_blank");
        } else if (commandLower.includes("open instagram")) {
            Speak("Opening Instagram...");
            window.open("https://www.instagram.com", "_blank");
        } else if (commandLower.includes("open whatsapp")) {
            Speak("Opening WhatsApp...");
            window.open("https://www.whatsapp.com", "_blank");
        } else if (commandLower.includes("open google")) {
            Speak("Opening Google...");
            window.open("https://www.google.com", "_blank");
        } else {
            Speak("Searching on Google...");
            window.open(`https://www.google.com/search?q=${Command}`, "_blank");
        }
    }

    btn.addEventListener("click", () => {
        Speak("How can I help you?");
        btn.innerHTML = "Listening...";
        btn.style.backgroundColor = "red";

        // Start listening immediately after the button click
        recognition.start();
    });

    recognition.onresult = (event) => {
        const Command = event.results[0][0].transcript;
        console.log("Command received:", Command);
        HandleCommands(Command);
    };

    recognition.onerror = (event) => {
        console.error("Recognition error:", event.error);
        Speak("Sorry, I didn't catch that.");
    };

    recognition.onstart = () => {
        btn.innerHTML = "Mic Started, Listening...";
        btn.style.backgroundColor = "red";
    };

    recognition.onend = () => {
        btn.innerHTML = "Click to Start Listening";
        btn.style.backgroundColor = "green";
    };
});
