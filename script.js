function addTask(){

    let date = document.getElementById("date").value;

    let subject = document.getElementById("subject").value;


    if(date == "" || subject == ""){

        alert("Please select date and enter subject");

        return;

    }



    let table = document.getElementById("taskList");


    let row = document.createElement("tr");



    row.innerHTML = `

    <td>${date}</td>

    <td>${subject}</td>

    <td>
    <button class="delete" onclick="deleteTask(this)">
    Delete
    </button>
    </td>

    `;



    table.appendChild(row);



    document.getElementById("subject").value="";

}




function deleteTask(button){

    button.parentElement.parentElement.remove();

}