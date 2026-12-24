const output = document.getElementById("output");
const form = document.getElementById("terminal-form");
const input = document.getElementById("cmd");

const commands = {
    help: "try using these commands \nabout, experience, skills, projects, contact, clear",
    about: "Hi, I'm Suyog Rana Magar.",
    experience: "OneCover Pvt. Ltd.\nCybersecurity Intern",
    skills: "Skills loading...",
    projects: "Projects loading...",
    contact: "mgrsuyog6@gmail.com",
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
            print("Deleting portfolio... kidding. This incident will be reported :)", "accent");
        }, 1000);
        return;
    }

    if (name.startsWith("sudo")) {
        print("Permisson denied: you are not in the sudoers file.", "error");
        return;
    }

    if (Object.hasOwn(hidden, name)){ 
        print(hidden[name]); 
        return;
    }
    if (Object.hasOwn(commands, name)){
        print(commands[name]);
        return;
    } 
    print("command not found: " + name, "error");
}

function print(text, className) {
    const line = document.createElement("p");
    line.textContent = text;
    if (className) line.className = className;
    output.appendChild(line);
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
    print(findReply(name));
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