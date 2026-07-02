let list = document.querySelector(".to-do-list")
let searchInput = document.querySelector(".top-form input")
let addInput = document.querySelector(".bottom-form input")
let addBtn = document.querySelector(".add-btn")
let listEmptyMsg = document.createElement("div")
listEmptyMsg.style.textAlign = "center"
listEmptyMsg.style.color = "#666"
listEmptyMsg.innerText = "you don`t have any default item"
listEmptyMsg.id = "emptyMsg"

list.addEventListener("click", (e)=>{
    if (e.target.nodeName == "SPAN" && e.target.className == "delete-btn") {
        e.target.parentNode.remove()
        if (list.children.length == 1) {
            list.appendChild(listEmptyMsg)
        }
    }
})



addBtn.addEventListener("click", (e)=>{
    list.appendChild(newListItem(addInput.value))
    addInput.value = ""
})

function newListItem(data) {
    let item = document.createElement("LI")
    let title = document.createElement("SPAN")
    let btn = document.createElement("SPAN")
    item.className = "to-do-item"

    title.className = "title"
    title.innerText = data

    btn.className = "delete-btn"
    btn.innerText = "delete"

    item.appendChild(title)
    item.appendChild(btn)

    return item
}


searchInput.addEventListener("input", (e)=>{
    Array.from(list.children).forEach(element => {
        if(document.querySelector("#emptyMsg")){
            return;
        }
        
        if (element.innerText.includes(e.target.value)) {
            element.style.display = "flex"
        } else {
            element.style.display = "none"
        }
    })
})

