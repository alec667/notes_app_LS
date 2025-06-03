const addBtn = document.getElementById("add")


function addNewNote() {
    const note = document.createElement("div")
    note.classList.add("note")

    note.innerHTML = `
    <div class="notes">
        <div class="tools">
           <button class="edit"><i class="fas fa-edit"></i></button>
            <button class="delete"><i class="fas fa-trash-alt"></i></button>
        </div>
        <div class="main hidden">
        </div>
        <textarea></textarea>
    </div>`

    const editBtn = note.querySelector(".edit")
    const deleteBtn = note.querySelector(".delete")

    const main = note.querySelector(".main")
    const textArea = note.querySelector("textarea")

    editBtn.addEventListener("click", function () {
        main.classList.toggle("hidden")
        textArea.classList.toggle("hidden")
    })

    deleteBtn.addEventListener("click", function () {
        note.remove()

    })

    textArea.addEventListener("input", function (e) {
        const {value} = e.target
        main.innerHTML = marked(value)
    })


    document.body.appendChild(note)
}

addBtn.addEventListener("click", function () {
    addNewNote()
})