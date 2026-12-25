const output = document.getElementById("output");
const form = document.getElementById("terminal-form");
const input = document.getElementById("cmd");

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const commands = {
    help: "Try these commands:\nabout, experience, skills, projects, contact, clear",

    about: "Hi, I'm Suyog Rana Magar, a Computer Science student in Kathmandu.\n" +
        "I build full-stack web and desktop applications, and I'm interested in cybersecurity.\n\n" +
        "Education: BSc CSIT, St. Lawrence College (Tribhuvan University)",

    experience: "OneCover Pvt. Ltd.\nCybersecurity Intern",

    skills: "Languages   Python, JavaScript, PHP\n" +
        "Web         Django, React, HTML, CSS, Tailwind CSS\n" +
        "Databases   MongoDB, MySQL\n" +
        "Tools       Git, VS Code",

    projects: "1. Real-Time Web Chat App  [Django, MongoDB, WebSockets]\n" +
        "   Authentication, live messaging, typing indicators, rate limiting.\n\n" +
        "2. Custom LOQ Windows Controls  [Python, PySide6, Pycaw]\n" +
        "   System controls with global keyboard shortcuts.\n\n" +
        "3. Online Movie Ticket Booking  [PHP, JavaScript]\n" +
        "   Showtimes, ticket booking and an admin panel.",

    contact: "Email     mgrsuyog6@gmail.com\n" +
        "GitHub    github.com/suyogmgr\n" +
        "LinkedIn  linkedin.com/in/suyog-magar",
};

const hidden = {
    "whoami": "A curious visitor.",
    "ls": "about.txt \nskills.txt \nprojects/ \nsuper_duper_secret/",
    "exit": "There is no escape. Try \"projects\" instead.",
    "ping": "pong",
    "pwd": "/home/visitor/should-not-be-here",
    "date": new Date().toString(),
    "nmap": "PORT    STATE  SERVICE\n22/tcp  open   curiosity\n80/tcp  open   portfolio\n443/tcp open   job-offers",
    "vim": "You're now stuck in vim. Good Luck. Do you know how to exit vim?",
    "cat": "meow",
    "ls -a": ".  ..  .secrets .flag.txt about.txt  skills.txt",
    "easters": "try these \npwd \nping \ndate \nnmap \nvim \ncat \nls -a",
}

function findReply(name) {
    if (/^(sudo\s+)?rm\s+-(rf|fr)\b/.test(name)) {
        setTimeout( () =>{
            typeOut("Deleting portfolio... kidding. This incident will be reported :)", "accent");
        }, 1000);
        return;
    }

    if (name.startsWith("sudo")) {
        typeOut("Permisson denied: you are not in the sudoers file.", "error");
        return;
    }

    if (Object.hasOwn(hidden, name)){ 
        typeOut(hidden[name]); 
        return;
    }
    if (Object.hasOwn(commands, name)){
        typeOut(commands[name]);
        return;
    } 
    typeOut("command not found: " + name, "error");
}

function print(text, className) {
    const line = document.createElement("p");
    line.textContent = text;
    if (className) line.className = className;
    output.appendChild(line);
}


function typeOut(text, className){
    const line = document.createElement("p");

    if (className){
        line.className = className;
    }

    output.appendChild(line);
    if(reduceMotion){
        line.textContent = text;
        return;
    }
    let i = 0;
    const timer = setInterval(() =>{
        i++;
        line.textContent = text.slice(0, i);
        input.scrollIntoView({block: "nearest"});
        if( i>= text.length) clearInterval(timer);
    }, 5);
}

function run(raw) {
    const name = raw.trim().toLowerCase();
    if (!name) return;

    if (name === "clear") {
        output.replaceChildren();
        return;
    }

    print("rana@portfolio:~$ " + name, "accent");
    // print(Object.hasOwn(commands, name) ? commands[name] : "command not found: " + name);
    findReply(name);
    input.scrollIntoView({block: "nearest"});
}

form.addEventListener("submit", (event) => {
    event.preventDefault();
    run(input.value);
    input.value = "";
});

document.querySelectorAll("button[data-cmd]").forEach((button) => {
    button.addEventListener("click", () => run(button.dataset.cmd));
});

