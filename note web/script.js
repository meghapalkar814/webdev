const addBtn = document.getElementById("addBtn");
const modal = document.getElementById("modal");
const saveBtn = document.getElementById("saveBtn");
const cancelBtn = document.getElementById("cancelBtn");

const title = document.getElementById("title");
const description = document.getElementById("description");

const notesContainer = document.getElementById("notesContainer");
const search = document.getElementById("search");

let notes = JSON.parse(localStorage.getItem("notes")) || [];
let editIndex = -1;

function saveLocal(){
    localStorage.setItem("notes", JSON.stringify(notes));
}

function displayNotes(){

    notesContainer.innerHTML="";

    let keyword = search.value.toLowerCase();

    notes.forEach((note,index)=>{

        if(
            note.title.toLowerCase().includes(keyword) ||
            note.description.toLowerCase().includes(keyword)
        ){

            let card=document.createElement("div");
            card.className="note";

            card.innerHTML=`
                <h3>${note.title}</h3>
                <p>${note.description}</p>
                <small>${note.date}</small>

                <button class="edit" onclick="editNote(${index})">
                Edit
                </button>

                <button class="delete" onclick="deleteNote(${index})">
                Delete
                </button>
            `;

            notesContainer.appendChild(card);
        }

    });

}

addBtn.onclick=()=>{

    modal.style.display="flex";

    title.value="";
    description.value="";
    editIndex=-1;

}

cancelBtn.onclick=()=>{

    modal.style.display="none";

}

saveBtn.onclick=()=>{

    if(title.value==="" || description.value===""){
        alert("Please fill all fields.");
        return;
    }

    const note={
        title:title.value,
        description:description.value,
        date:new Date().toLocaleString()
    };

    if(editIndex==-1){

        notes.push(note);

    }else{

        notes[editIndex]=note;

    }

    saveLocal();
    displayNotes();

    modal.style.display="none";

}

function deleteNote(index){

    if(confirm("Delete this note?")){

        notes.splice(index,1);

        saveLocal();

        displayNotes();

    }

}

function editNote(index){

    modal.style.display="flex";

    title.value=notes[index].title;

    description.value=notes[index].description;

    editIndex=index;

}

search.addEventListener("keyup",displayNotes);

displayNotes();