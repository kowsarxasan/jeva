// ===== DATA OBJECT =====
const pages = {
    home: {
        title: "Professional JavaScript Learning Services",
        content: "Ku soo dhawaada websaydhka barashada JavaScript ee Kowsar Xasan Maxamed. Waxaad halkan ka heli kartaa casharo dhamaystiran oo ku saabsan Objects, DOM Manipulation, iyo Event Handling. Cashar kasta wuxuu leeyahay 20 tusaale oo interactive ah si aad si fudud ugu fahamto."
    },
    about: {
        title: "About Us",
        content: ""
    },
    contact: {
        title: "Contact Us",
        content: "Email: kowsarxasan36@gmail.com"
    },
    services: {
        title: "Our Professional Services",
        content: ""
    }
};

// ===== THEME COLORS =====
const PRIMARY_COLOR = "#8B5CF6"; // Purple
const SECONDARY_COLOR = "#F3E8FF"; // Light Purple
const TEXT_COLOR = "#000000"; // Black Only

// ===== BODY STYLE =====
document.body.style.margin = "0";
document.body.style.fontFamily = "Arial, sans-serif";
document.body.style.backgroundColor = "#FAF5FF"; // Light Purple Background
document.body.style.backgroundImage = `
  linear-gradient(45deg, rgba(139, 92, 246, 0.08) 25%, transparent 25%),
  linear-gradient(-45deg, rgba(139, 92, 246, 0.08) 25%, transparent 25%),
  linear-gradient(45deg, transparent 75%, rgba(139, 92, 246, 0.08) 75%),
  linear-gradient(-45deg, transparent 75%, rgba(139, 92, 246, 0.08) 75%)
`;
document.body.style.backgroundSize = "40px 40px";
document.body.style.backgroundPosition = "0 0, 0 20px, 20px -20px, -20px 0px";

document.body.style.display = "flex";
document.body.style.flexDirection = "column";
document.body.style.minHeight = "100vh";

// ===== INJECT GLOBAL STYLES (Keyframes & Utilities) =====
const styleTag = document.createElement("style");
styleTag.textContent = `
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .service-card {
    transition: transform 0.3s, box-shadow 0.3s;
  }
  .service-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 20px rgba(89, 140, 140, 0.2) !important;
  }
`;
document.head.appendChild(styleTag);

// ===== HEADER =====
const header = document.createElement("header");
header.textContent = "Kowsar Xasan's JavaScript Website";
header.style.cssText =
    `background:${PRIMARY_COLOR};color:white;padding:15px;font-size:22px;text-align:center;box-shadow:0 2px 5px rgba(0,0,0,0.1);`;
document.body.appendChild(header);

// ===== NAVIGATION BAR =====
const navBar = document.createElement("nav");
navBar.style.cssText =
    `background:${TEXT_COLOR};display:flex;justify-content:center;gap:0;`;
document.body.appendChild(navBar);

// ===== CONTAINER =====
const container = document.createElement("div");
container.style.cssText = "display:flex;flex:1;";
document.body.appendChild(container);

// ===== SIDEBAR MENU (HIDDEN BY DEFAULT) =====
const nav = document.createElement("nav");
nav.style.cssText =
    `width:220px;background:${SECONDARY_COLOR};color:${TEXT_COLOR};padding:20px;display:none;position:fixed;height:100%;top:0;left:0;z-index:1001;box-shadow:2px 0 5px rgba(0,0,0,0.1);`;
document.body.appendChild(nav);

const menuTitle = document.createElement("h2");
menuTitle.textContent = "MENU";
menuTitle.style.textAlign = "center";
menuTitle.style.color = TEXT_COLOR;
nav.appendChild(menuTitle);

// ===== MAIN CONTENT =====
const main = document.createElement("main");
main.style.cssText = "flex:1;padding:30px;max-width:1200px;margin:0 auto;width:100%;";
container.appendChild(main);

const h2 = document.createElement("h2");
h2.style.color = PRIMARY_COLOR;
h2.style.textAlign = "center"; // Center all main page titles
h2.style.fontSize = "32px";
h2.style.marginBottom = "20px";
const p = document.createElement("p");
p.style.fontSize = "18px";
p.style.color = "#333";
main.append(h2, p);

// ===== CHAPTER CONTENT CONTAINER =====
const chapterContainer = document.createElement("div");
chapterContainer.id = "chapterContent";
chapterContainer.style.marginTop = "20px";
main.appendChild(chapterContainer);

// ===== PAGE FUNCTION =====
function loadPage(page) {
    try {
        h2.textContent = pages[page].title;
        p.textContent = "";
        chapterContainer.innerHTML = "";

        // Clear main siblings except the persistent elements
        while (main.children.length > 3) {
            main.removeChild(main.lastChild);
        }

        if (page === "home") {
            p.textContent = pages[page].content;
            p.style.textAlign = "center";
            p.style.marginTop = "30px";
            p.style.fontSize = "20px";
            p.style.maxWidth = "800px";
            p.style.margin = "30px auto";
            p.style.lineHeight = "1.8";
        } else if (page === "services") {
            main.appendChild(createServicesGrid(false));
        } else if (page === "about") {
            // ===== CUSTOM STUDENT ABOUT SECTION =====
            h2.textContent = "Student Information";

            const aboutContainer = document.createElement("div");
            aboutContainer.style.cssText = `max-width:900px;margin:20px auto;display:grid;grid-template-columns:300px 1fr;gap:30px;background:${SECONDARY_COLOR};padding:40px;border-radius:20px;box-shadow:0 10px 30px rgba(0,0,0,0.15);`;

            // Left Side - Profile Image
            const leftSide = document.createElement("div");
            leftSide.style.cssText = "text-align:center;";
            
            const profileImg = document.createElement("img");
            profileImg.src = "sawir.jpg";
            profileImg.alt = "profile photo";
            profileImg.style.cssText =
                `width:250px;height:250px;border-radius:20px;object-fit:cover;border:5px solid ${PRIMARY_COLOR};box-shadow:0 8px 25px rgba(0,0,0,0.15);display:block;margin:0 auto 20px;`;
            profileImg.onerror = function () {
                this.src = "";
            };
            leftSide.appendChild(profileImg);

            const nameDiv = document.createElement("div");
            nameDiv.style.cssText = `background:${PRIMARY_COLOR};color:white;padding:20px;border-radius:15px;box-shadow:0 5px 15px rgba(0,0,0,0.2);`;
            const nameTitle = document.createElement("h3");
            nameTitle.textContent = "Kowsar Xasan Maxamed";
            nameTitle.style.cssText = "margin:0 0 10px 0;font-size:22px;font-weight:bold;";
            const idText = document.createElement("p");
            idText.textContent = "ID: C5240004";
            idText.style.cssText = "margin:5px 0;font-size:16px;opacity:0.9;";
            nameDiv.appendChild(nameTitle);
            nameDiv.appendChild(idText);
            leftSide.appendChild(nameDiv);
            aboutContainer.appendChild(leftSide);

            // Right Side - Details
            const rightSide = document.createElement("div");
            rightSide.style.cssText = "display:flex;flex-direction:column;gap:20px;";

            const details = [
                { icon: "📚", label: "Subject", value: "JavaScript Code" },
                { icon: "👩‍🏫", label: "Teacher", value: "Jamilla Hassan Mohamett" },
                { icon: "💻", label: "Skills", value: "Computer Scientist" },
                { icon: "📧", label: "Email", value: "kowsarxasan36@gmail.com" },
                { icon: "🏫", label: "University", value: "JUST" },
                { icon: "📖", label: "Class", value: "CM241" }
            ];

            details.forEach(item => {
                const detailCard = document.createElement("div");
                detailCard.style.cssText = `background:white;padding:20px;border-radius:12px;box-shadow:0 3px 10px rgba(0,0,0,0.1);border-left:5px solid ${PRIMARY_COLOR};display:flex;align-items:center;gap:15px;transition:0.3s;`;
                detailCard.onmouseover = () => { detailCard.style.transform = "translateX(5px)"; detailCard.style.boxShadow = "0 5px 15px rgba(0,0,0,0.15)"; };
                detailCard.onmouseout = () => { detailCard.style.transform = "translateX(0)"; detailCard.style.boxShadow = "0 3px 10px rgba(0,0,0,0.1)"; };
                
                const iconDiv = document.createElement("div");
                iconDiv.textContent = item.icon;
                iconDiv.style.cssText = "font-size:30px;";
                
                const textDiv = document.createElement("div");
                textDiv.style.cssText = "flex:1;";
                const label = document.createElement("div");
                label.textContent = item.label;
                label.style.cssText = `color:${PRIMARY_COLOR};font-weight:bold;font-size:14px;margin-bottom:5px;`;
                const value = document.createElement("div");
                value.textContent = item.value;
                value.style.cssText = "color:#333;font-size:16px;";
                textDiv.appendChild(label);
                textDiv.appendChild(value);
                
                detailCard.appendChild(iconDiv);
                detailCard.appendChild(textDiv);
                rightSide.appendChild(detailCard);
            });

            // Project Links Section
            const linksSection = document.createElement("div");
            linksSection.style.cssText = `background:linear-gradient(135deg, ${PRIMARY_COLOR} 0%, #004d99 100%);color:white;padding:25px;border-radius:15px;box-shadow:0 5px 20px rgba(0,0,0,0.2);text-align:center;margin-top:10px;`;

            const linkTitle = document.createElement("h3");
            linkTitle.textContent = "Final Project Links";
            linkTitle.style.cssText = "margin:0 0 20px 0;font-size:20px;font-weight:bold;";
            linksSection.appendChild(linkTitle);

            const linksContainer = document.createElement("div");
            linksContainer.style.cssText = "display:flex;justify-content:center;gap:15px;flex-wrap:wrap;";

            const link1 = document.createElement("a");
            link1.href = "https://www.geeksforgeeks.org/java/";
            link1.textContent = "Java Geeks";
            link1.target = "_blank";
            link1.style.cssText = `background:white;color:${PRIMARY_COLOR};text-decoration:none;font-weight:bold;padding:12px 25px;border-radius:8px;font-size:16px;transition:0.3s;display:inline-block;box-shadow:0 3px 10px rgba(0,0,0,0.2);`;
            link1.onmouseover = () => { link1.style.transform = "scale(1.05)"; link1.style.boxShadow = "0 5px 15px rgba(0,0,0,0.3)"; };
            link1.onmouseout = () => { link1.style.transform = "scale(1)"; link1.style.boxShadow = "0 3px 10px rgba(0,0,0,0.2)"; };

            const link2 = document.createElement("a");
            link2.href = "https://www.programiz.com/java-programming";
            link2.textContent = "Java Programiz";
            link2.target = "_blank";
            link2.style.cssText = `background:white;color:${PRIMARY_COLOR};text-decoration:none;font-weight:bold;padding:12px 25px;border-radius:8px;font-size:16px;transition:0.3s;display:inline-block;box-shadow:0 3px 10px rgba(0,0,0,0.2);`;
            link2.onmouseover = () => { link2.style.transform = "scale(1.05)"; link2.style.boxShadow = "0 5px 15px rgba(0,0,0,0.3)"; };
            link2.onmouseout = () => { link2.style.transform = "scale(1)"; link2.style.boxShadow = "0 3px 10px rgba(0,0,0,0.2)"; };

            linksContainer.appendChild(link1);
            linksContainer.appendChild(link2);
            linksSection.appendChild(linksContainer);

            const footerDiv = document.createElement("div");
            footerDiv.style.cssText = "margin-top:15px;padding-top:15px;border-top:2px solid rgba(255,255,255,0.3);font-size:18px;font-weight:bold;letter-spacing:1px;";
            footerDiv.textContent = "JUST University";
            linksSection.appendChild(footerDiv);

            rightSide.appendChild(linksSection);
            aboutContainer.appendChild(rightSide);

            main.appendChild(aboutContainer);

        }
        else if (page === "contact") {
            h2.textContent = "Contact Us";

            const form = document.createElement("form");
            form.style.cssText =
                "max-width:500px;margin:20px auto;background:white;padding:30px;border-radius:10px;box-shadow:0 4px 10px rgba(0,0,0,0.1);";

            const nameInput = document.createElement("input");
            nameInput.placeholder = "Full Name";
            nameInput.style.cssText =
                "width:100%;padding:12px;margin-bottom:15px;border:1px solid #ddd;border-radius:5px;box-sizing:border-box;";

            const emailInput = document.createElement("input");
            emailInput.placeholder = "Email";
            emailInput.style.cssText =
                "width:100%;padding:12px;margin-bottom:15px;border:1px solid #ddd;border-radius:5px;box-sizing:border-box;";

            const submitBtn = document.createElement("button");
            submitBtn.textContent = "Send Message";
            submitBtn.style.cssText =
                `width:100%;background:${PRIMARY_COLOR};color:white;padding:12px 20px;border:none;border-radius:5px;cursor:pointer;font-size:16px;font-weight:bold;`;

            submitBtn.onclick = (e) => { e.preventDefault(); alert("Message Sent!"); };

            form.append(nameInput, emailInput, submitBtn);
            main.appendChild(form);
        }
    } catch (err) {
        console.error("Error in loadPage:", err);
    }
}

// ===== CREATE SERVICES GRID FUNCTION =====
function createServicesGrid(showTitle = true) {
    const servicesDiv = document.createElement("div");
    servicesDiv.style.textAlign = "center";
    if (showTitle) {
        servicesDiv.innerHTML =
            `<h2 style="color:${TEXT_COLOR}; font-size: 32px; margin-bottom: 30px;">Our Learning Services</h2>`;
    }

    const chapterButtons = [
        { name: "Object Mastery", desc: "Learn JSON, Properties & Methods", id: "chapter7", icon: "📦" },
        { name: "DOM Manipulation", desc: "Control HTML Elements & Styles", id: "chapter8", icon: "🌐" },
        { name: "Event Handling", desc: "Interactive Clicks & Inputs", id: "chapter9", icon: "⚡" }
    ];

    const btnContainer = document.createElement("div");
    btnContainer.style.display = "grid";
    btnContainer.style.gridTemplateColumns = "repeat(auto-fit, minmax(280px, 1fr))"; // Responsive Grid
    btnContainer.style.gap = "30px";
    btnContainer.style.padding = "20px";

    chapterButtons.forEach(btn => {
        const card = document.createElement("div");
        card.className = "service-card";
        card.onclick = () => openService(btn.id);
        card.style.cssText =
            `background: white; padding: 20px 15px; border-radius: 15px; text-align: center; cursor: pointer; box-shadow: 0 4px 12px rgba(0,0,0,0.05); border-bottom: 4px solid ${PRIMARY_COLOR}; display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 140px;`;

        const title = document.createElement("h3");
        title.textContent = btn.name;
        title.style.color = TEXT_COLOR;
        title.style.margin = "0 0 5px 0";
        title.style.fontSize = "18px";

        const desc = document.createElement("p");
        desc.textContent = btn.desc;
        desc.style.color = "#666";
        desc.style.margin = "0";
        desc.style.fontSize = "13px";

        card.appendChild(title);
        card.appendChild(desc);
        btnContainer.appendChild(card);
    });
    servicesDiv.appendChild(btnContainer);
    return servicesDiv;
}

// ===== SERVICES DATA (20 Examples each) =====
const servicesData = {
    chapter7: {
        title: "Service 1: JavaScript Objects",
        examples: [
            { title: "Creating an Object", code: `const car = {type:"Fiat", model:"500", color:"white"};\nreturn JSON.stringify(car);` },
            { title: "Accessing Property (Dot)", code: `const person = {firstName:"Kawsar", lastName:"Omar"};\nreturn person.firstName;` },
            { title: "Accessing Property (Bracket)", code: `const person = {firstName:"Kawsar", lastName:"Omar"};\nreturn person["lastName"];` },
            { title: "Adding Property", code: `const person = {firstName:"Kawsar"};\nperson.age = 20;\nreturn JSON.stringify(person);` },
            { title: "Deleting Property", code: `const person = {firstName:"Kawsar", age:20};\ndelete person.age;\nreturn JSON.stringify(person);` },
            { title: "Object Method", code: `const person = {firstName:"Kawsar", lastName:"Omar", fullName: function() {return this.firstName + " " + this.lastName;}};\nreturn person.fullName();` },
            { title: "Nested Objects", code: `const myObj = {name: "Kawsar", cars: {car1:"Ford", car2:"BMW"}};\nreturn myObj.cars.car2;` },
            { title: "Object.keys()", code: `const person = {firstName:"Kawsar", lastName:"Omar", age:20};\nreturn Object.keys(person);` },
            { title: "Object.values()", code: `const person = {firstName:"Kawsar", lastName:"Omar", age:20};\nreturn Object.values(person);` },
            { title: "Object.entries()", code: `const person = {firstName:"Kawsar", age:20};\nreturn JSON.stringify(Object.entries(person));` },
            { title: "JSON.stringify()", code: `const person = {name:"Kawsar", age:20};\nreturn JSON.stringify(person);` },
            { title: "JSON.parse()", code: `const txt = '{"name":"Kawsar", "age":20, "city":"Mogadishu"}';\nconst obj = JSON.parse(txt);\nreturn obj.name;` },
            { title: "Object.assign()", code: `const target = {a:1, b:2};\nconst source = {b:4, c:5};\nconst returnedTarget = Object.assign(target, source);\nreturn JSON.stringify(returnedTarget);` },
            { title: "Spread Operator", code: `const first = {a:1};\nconst second = {b:2};\nconst combined = {...first, ...second};\nreturn JSON.stringify(combined);` },
            { title: "Property Shorthand", code: `const name = "Kawsar";\nconst obj = {name};\nreturn JSON.stringify(obj);` },
            { title: "Method Shorthand", code: `const obj = { sum(a,b) { return a+b; } };\nreturn obj.sum(5,10);` },
            { title: "In Operator", code: `const car = {make: 'Honda', model: 'Accord'};\nreturn ('make' in car);` },
            { title: "Looping Objects", code: `const person = {fname:"Kawsar", lname:"Omar", age:20};\nlet txt = "";\nfor (let x in person) { txt += person[x] + " "; }\nreturn txt;` },
            { title: "Destructuring", code: `const person = {firstName:"Kawsar", lastName:"Omar"};\nconst {firstName, lastName} = person;\nreturn firstName + " " + lastName;` },
            { title: "Prevent Extensions", code: `const object1 = {};\nObject.preventExtensions(object1);\ntry { object1.property1 = 33; } catch (e) {}\nreturn Object.isExtensible(object1);` }
        ]
    },
    chapter8: {
        title: "Service 2: DOM Manipulation",
        examples: [
            { title: "getElementById", html: "<div id='d1'>Hello</div>", code: `document.getElementById('d1').innerHTML = "Hello World";` },
            { title: "Get Content", html: "<div id='d2'>Some text</div>", code: `alert(document.getElementById('d2').innerHTML);` },
            { title: "Change Color", html: "<div id='d3'>I am Pink</div>", code: `document.getElementById('d3').style.color = "${PRIMARY_COLOR}";` },
            { title: "Change Font Size", html: "<div id='d4'>Small Text</div>", code: `document.getElementById('d4').style.fontSize = "24px";` },
            { title: "Hide Element", html: "<div id='d5'>Now you see me</div>", code: `document.getElementById('d5').style.display = "none";` },
            { title: "Show Element", html: "<div id='d6' style='display:none'>Peekaboo!</div>", code: `document.getElementById('d6').style.display = "block";` },
            { title: "Change Background", html: "<div id='d7'>Background</div>", code: `document.getElementById('d7').style.background = "${SECONDARY_COLOR}";` },
            { title: "Set Attribute", html: "<img id='img1' alt='image'>", code: `document.getElementById('img1').setAttribute('src', 'placeholder.jpg');` },
            { title: "Get Attribute", html: "<div id='d9' class='myClass'></div>", code: `alert(document.getElementById('d9').getAttribute('class'));` },
            { title: "Create Element", html: "<div id='d10'></div>", code: `const p = document.createElement("p"); p.innerText="New P"; document.getElementById('d10').appendChild(p);` },
            { title: "Remove Element", html: "<div id='d11'><p id='p1'>Remove Me</p></div>", code: `const elm = document.getElementById('p1'); elm.remove();` },
            { title: "Query Selector", html: "<div class='example'>Class Item</div>", code: `document.querySelector('.example').style.color = '${PRIMARY_COLOR}';` },
            { title: "Query Selector All", html: "<span class='test'>1</span> <span class='test'>2</span>", code: `const list = document.querySelectorAll('.test'); list[0].style.color='${PRIMARY_COLOR}'; list[1].style.color='${PRIMARY_COLOR}';` },
            { title: "ClassList Add", html: "<div id='d14'>Box</div>", code: `document.getElementById('d14').classList.add('newClass'); alert(document.getElementById('d14').className);` },
            { title: "ClassList Remove", html: "<div id='d15' class='foo'>Box</div>", code: `document.getElementById('d15').classList.remove('foo'); alert(document.getElementById('d15').className);` },
            { title: "ClassList Toggle", html: "<div id='d16' class='foo'>Toggle</div>", code: `document.getElementById('d16').classList.toggle('foo');` },
            { title: "Inner Text vs HTML", html: "<div id='d17'></div>", code: `document.getElementById('d17').innerText = "<b>Bold? No.</b>";` },
            { title: "Parent Node", html: "<div id='parent'><div id='child'>Child</div></div>", code: `alert(document.getElementById('child').parentNode.id);` },
            { title: "Child Nodes", html: "<div id='list'><p>1</p><p>2</p></div>", code: `alert(document.getElementById('list').children.length);` },
            { title: "Document Title", html: "", code: `document.title = "New Title"; alert(document.title);` }
        ]
    },
    chapter9: {
        title: "Service 3: Event Handling",
        examples: [
            { title: "OnClick Alert", html: "<button id='btn1'>Click Me</button>", init: () => { document.getElementById('btn1').onclick = () => alert('Clicked!'); } },
            { title: "OnMouseOver", html: "<div id='div2' style='background:#ccc;width:50px;height:50px;'></div>", init: () => { document.getElementById('div2').onmouseover = function () { this.style.background = PRIMARY_COLOR; }; } },
            { title: "OnMouseOut", html: `<div id='div3' style='background:${PRIMARY_COLOR};width:50px;height:50px;'>Hover Out</div>`, init: () => { document.getElementById('div3').onmouseout = function () { this.style.background = '#ccc'; }; } },
            { title: "OnDarkMode", html: "<button id='btn4'>Dark Mode</button>", init: () => { document.getElementById('btn4').onclick = () => { document.body.style.background = document.body.style.background == 'black' ? '#f0f7ff' : 'black'; }; } },
            { title: "OnInput", html: "<input id='in5' placeholder='Type...'> <span id='out5'></span>", init: () => { document.getElementById('in5').oninput = function () { document.getElementById('out5').innerText = this.value; }; } },
            { title: "OnChange", html: "<select id='sel6'><option>A</option><option>B</option></select>", init: () => { document.getElementById('sel6').onchange = function () { alert('Changed to ' + this.value); }; } },
            { title: "OnFocus", html: "<input id='in7'>", init: () => { document.getElementById('in7').onfocus = function () { this.style.outline = `2px solid ${PRIMARY_COLOR}`; }; } },
            { title: "OnBlur", html: "<input id='in8'>", init: () => { document.getElementById('in8').onblur = function () { this.style.outline = 'none'; }; } },
            { title: "OnKeyDown", html: "<input id='in9'>", init: () => { document.getElementById('in9').onkeydown = () => console.log('Key Down'); } },
            { title: "OnKeyUp", html: "<input id='in10'>", init: () => { document.getElementById('in10').onkeyup = () => alert('Key Up'); } },
            { title: "AddEventListener", html: "<button id='btn11'>Listener</button>", init: () => { document.getElementById('btn11').addEventListener("click", () => alert("Hello!")); } },
            { title: "RemoveEventListener", html: "<button id='btn12'>Run Once</button>", init: () => { function handler() { alert('Ran'); document.getElementById('btn12').removeEventListener('click', handler); } document.getElementById('btn12').addEventListener('click', handler); } },
            { title: "Event Object", html: "<button id='btn13'>Event Info</button>", init: () => { document.getElementById('btn13').onclick = (e) => alert(e.type); } },
            { title: "PreventDefault", html: "<a href='#' id='link14'>Blocked Link</a>", init: () => { document.getElementById('link14').onclick = (e) => { e.preventDefault(); alert('Blocked!'); }; } },
            { title: "StopPropagation", html: "<div id='p15' style='padding:10px;background:#ddd'><button id='btn15'>Click</button></div>", init: () => { document.getElementById('p15').onclick = () => alert('Div'); document.getElementById('btn15').onclick = (e) => { e.stopPropagation(); alert('Btn only'); }; } },
            { title: "OnDbClick", html: "<button id='btn16'>Double Click</button>", init: () => { document.getElementById('btn16').ondblclick = () => alert('Double Clicked!'); } },
            { title: "OnResize", html: "<p>Resize Window for console log</p>", init: () => { window.onresize = () => console.log('Resized'); } },
            { title: "OnLoad", html: "<img src='placeholder.jpg' id='img18'>", init: () => { document.getElementById('img18').onload = () => { console.log('Image Loaded'); }; } },
            { title: "OnSubmit", html: "<form id='f19'><button>Submit</button></form>", init: () => { document.getElementById('f19').onsubmit = (e) => { e.preventDefault(); alert('Submitted'); }; } },
            { title: "OnCopy", html: "<input value='Try copying me' id='in20'>", init: () => { document.getElementById('in20').oncopy = () => alert('Copied!'); } }
        ]
    }
};

function openService(chapterName) {
    try {
        h2.textContent = "";
        p.textContent = "";
        while (main.children.length > 3) {
            main.removeChild(main.lastChild);
        }

        const content = chapterContainer;
        content.innerHTML = "";

        if (servicesData[chapterName]) {
            const data = servicesData[chapterName];
            const backBtn = document.createElement("button");
            backBtn.textContent = "← Back to Services";
            backBtn.onclick = () => loadPage('services');
            backBtn.style.marginBottom = "15px";
            backBtn.style.cssText =
                `background:${SECONDARY_COLOR};color:${TEXT_COLOR};border:none;padding:8px 15px;cursor:pointer;border-radius:5px;font-weight:bold;`;
            content.appendChild(backBtn);

            const title = document.createElement("h2");
            title.textContent = data.title;
            title.style.color = PRIMARY_COLOR;
            title.style.borderBottom = `2px solid ${SECONDARY_COLOR}`;
            title.style.paddingBottom = "10px";
            content.appendChild(title);

            data.examples.forEach((ex, index) => {
                const exDiv = document.createElement("div");
                exDiv.style.cssText =
                    "border:1px solid #eee;padding:20px;margin-bottom:20px;background:white;border-radius:10px;box-shadow:0 2px 8px rgba(0,0,0,0.05);";

                const exTitle = document.createElement("h3");
                exTitle.textContent = `${index + 1}. ${ex.title}`;
                exTitle.style.color = TEXT_COLOR;
                exTitle.style.marginTop = "0";
                exDiv.appendChild(exTitle);

                if (ex.html) {
                    const demoContainer = document.createElement("div");
                    demoContainer.style.marginBottom = "15px";
                    demoContainer.style.padding = "15px";
                    demoContainer.style.border = `2px dashed ${SECONDARY_COLOR}`;
                    demoContainer.style.borderRadius = "8px";
                    demoContainer.style.background = "#fffafa";
                    demoContainer.innerHTML = ex.html;
                    exDiv.appendChild(demoContainer);

                    if (ex.init) {
                        setTimeout(() => {
                            ex.init();
                        }, 0);
                    }
                }

                if (ex.code && !ex.init) {
                    const pre = document.createElement("pre");
                    pre.style.cssText =
                        "background:#2d2d2d;color:#f8f8f2;padding:15px;border-radius:5px;overflow-x:auto;font-family:monospace;";
                    pre.textContent = ex.code;
                    exDiv.appendChild(pre);

                    const runBtn = document.createElement("button");
                    runBtn.textContent = "▶ Run Code";
                    runBtn.style.cssText =
                        `background:${PRIMARY_COLOR};color:white;border:none;padding:8px 15px;cursor:pointer;border-radius:5px;font-weight:bold;margin-right:10px;`;

                    const outputDiv = document.createElement("div");
                    outputDiv.style.marginTop = "15px";
                    outputDiv.style.fontFamily = "monospace";
                    outputDiv.style.padding = "10px";
                    outputDiv.style.background = "#f0f0f0";
                    outputDiv.style.borderRadius = "5px";
                    outputDiv.style.borderLeft = `4px solid ${PRIMARY_COLOR}`;

                    runBtn.onclick = () => {
                        try {
                            const func = new Function(ex.code);
                            const result = func();
                            if (result !== undefined) outputDiv.textContent = "Result: " + result;
                        } catch (err) {
                            outputDiv.textContent = "Error: " + err.message;
                        }
                    };
                    exDiv.appendChild(runBtn);
                    exDiv.appendChild(outputDiv);
                } else if (ex.init) {
                    const codeDisplay = document.createElement("pre");
                    codeDisplay.style.cssText =
                        "background:#2d2d2d;color:#f8f8f2;padding:15px;border-radius:5px;overflow-x:auto;";
                    codeDisplay.textContent =
                        ex.init.toString().split('\n').slice(1, -1).join('\n').trim();
                    exDiv.appendChild(codeDisplay);
                }

                content.appendChild(exDiv);
            });
        }
    } catch (err) {
        console.error("Error in openService:", err);
    }
}

// ===== NAVIGATION LINKS =====
Object.keys(pages).forEach(page => {
    const navLink = document.createElement("a");
    navLink.textContent = page.toUpperCase();
    navLink.href = "#";
    navLink.style.cssText =
        "color:white;padding:15px 25px;text-decoration:none;display:inline-block;transition:0.3s;";

    navLink.onmouseover = () => { navLink.style.background = "rgba(255,255,255,0.2)"; };
    navLink.onmouseout = () => { navLink.style.background = "transparent"; };

    navLink.onclick = (e) => {
        e.preventDefault();
        loadPage(page);
        navBar.querySelectorAll("a").forEach(link => link.style.background = "transparent");
        navLink.style.background = "rgba(255,255,255,0.2)";
    };
    navBar.appendChild(navLink);
});

// ===== TOGGLE MENU BUTTON =====
const menuToggleBtn = document.createElement("button");
menuToggleBtn.textContent = "☰";
menuToggleBtn.style.cssText =
    `position:fixed;top:15px;left:15px;background:${PRIMARY_COLOR};color:white;border:none;padding:10px 15px;cursor:pointer;z-index:1002;border-radius:5px;font-size:20px;box-shadow:0 2px 5px rgba(0,0,0,0.2);`;
menuToggleBtn.onclick = () => {
    if (nav.style.display === "none" || nav.style.display === "") {
        nav.style.display = "block";
        const overlay = document.createElement("div");
        overlay.id = "menuOverlay";
        overlay.style.cssText =
            "position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.5);z-index:1000;";
        overlay.onclick = () => { nav.style.display = "none"; overlay.remove(); };
        document.body.appendChild(overlay);
    } else {
        nav.style.display = "none";
        const ov = document.getElementById("menuOverlay");
        if (ov) ov.remove();
    }
};
document.body.appendChild(menuToggleBtn);

// ===== SIDEBAR LINKS =====
Object.keys(pages).forEach(page => {
    const item = document.createElement("div");
    item.textContent = page.toUpperCase();
    item.style.cssText =
        `padding:15px;cursor:pointer;background:white;color:${TEXT_COLOR};margin:10px 0;border-radius:8px;text-align:center;box-shadow:0 1px 3px rgba(0,0,0,0.1);transition:0.3s;`;
    item.onmouseover = () => {
        item.style.transform = "translateX(5px)";
        item.style.background = PRIMARY_COLOR;
        item.style.color = "white";
    };
    item.onmouseout = () => {
        item.style.transform = "translateX(0)";
        item.style.background = "white";
        item.style.color = TEXT_COLOR;
    };

    item.onclick = () => {
        loadPage(page);
        nav.style.display = "none";
        const ov = document.getElementById("menuOverlay");
        if (ov) ov.remove();
    };
    nav.appendChild(item);
});

// ===== FOOTER =====
const footer = document.createElement("footer");
footer.textContent = "© Kowsar Xasan Maxamed - Just University";
footer.style.cssText =
    `background:${TEXT_COLOR};color:white;text-align:center;padding:15px;margin-top:auto;font-size:14px;`;
document.body.appendChild(footer);

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
    loadPage("home");
    const firstLink = navBar.querySelector("a");
    if (firstLink) firstLink.style.background = "rgba(255,255,255,0.2)";
});