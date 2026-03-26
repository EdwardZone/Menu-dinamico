let menuDataInJs = [];
let currentId = 10;

function loadMenu(){
    fetch("menu.json")
    .then(response => response.json())
    .then(data => {
        menuDataInJs = data;
        const menu = document.getElementById("menu");
        if(menu) {
            menu.innerHTML = "";
            createMenu(data, menu);
        }
    })
    .catch(error => {console.error("Error cargando el menú", error)})
}

function createMenu(menuData, container){
    menuData.forEach(item =>{
        const li = document.createElement("li");
        
        const a = document.createElement("a");
        a.innerText = item.name;
        a.href = item.url || "#";

        if(item.url){
            a.target = "_blank";
            a.rel = "noopener noreferrer";
        }
        
        li.appendChild(a);

        if(item.subMenu){
            const ul = document.createElement("ul");
            createMenu(item.subMenu, ul);
            li.appendChild(ul);
        }
        container.appendChild(li);
    })
}

function generateId(){
    return currentId++;
}

function addMenuItem(menuData, category, newItem){
    for(let item of menuData){
        if(item.name === category){
            if(!item.subMenu){
                item.subMenu = [];
            }
            item.subMenu.push(newItem);
            return true;
        }

        if(item.subMenu){
            let found = addMenuItem(item.subMenu, category, newItem);
            if (found) return true;
        }
    }
    return false;
}

const categoryForm = document.getElementById("menuCategory");

if (categoryForm) {
    categoryForm.addEventListener("submit", function(e) {
        e.preventDefault();
        let categoryName = document.getElementById("categoryName").value.trim();

        let newCategory = {
            id: generateId(),
            name: categoryName,
            subMenu: [] 
        };

        menuDataInJs.push(newCategory);

        const menu = document.getElementById("menu");
        if(menu) {
                menu.innerHTML = "";
                createMenu(menuDataInJs, menu);
            }

        categoryForm.reset();
    });
}

const form = document.getElementById("menuForm");

if (form) {
    form.addEventListener("submit", function(e){
        e.preventDefault();

        let name = document.getElementById("name").value;
        let rawUrl = document.getElementById("url").value.trim();
        let url = undefined;
        let category = document.getElementById("category").value;

        if (rawUrl) {
            if (!rawUrl.startsWith("http://") && !rawUrl.startsWith("https://")) {
                url = "https://" + rawUrl;
            } else {
                url = rawUrl;
            }
        }

        let newItem = {
            id: generateId(),
            name: name,
            url: url || undefined
        };

        if(category){
            addMenuItem(menuDataInJs, category, newItem);
        }
        else {
            menuDataInJs.push(newItem);
        }
        const menu = document.getElementById("menu");
        if(menu) {
            menu.innerHTML = "";
            createMenu(menuDataInJs, menu);
        }

        form.reset();
    });
}

loadMenu();



