function generateCard(){

let name = document.getElementById("name").value;
let course = document.getElementById("course").value;
let idnum = document.getElementById("idnum").value;
let college = document.getElementById("college").value;
let year = document.getElementById("year").value;
let blood = document.getElementById("blood").value;

document.getElementById("cardName").innerText = name;
document.getElementById("cardCourse").innerText = course;
document.getElementById("cardId").innerText = idnum;
document.getElementById("cardCollege").innerText = college;
document.getElementById("cardYear").innerText = year;
document.getElementById("cardBlood").innerText = blood;

let file = document.getElementById("photo").files[0];

if(file){
    let reader = new FileReader();

    reader.onload = function(e){
        document.getElementById("preview").src = e.target.result;
    };

    reader.readAsDataURL(file);
}
}