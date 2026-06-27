let members = [];
let editIndex = -1;

function saveMember(){

    let name = document.getElementById("memberName").value;
    let trainer = document.getElementById("trainer").value;
    let duration = document.getElementById("duration").value;
    let fees = document.getElementById("fees").value;

    if(name=="" || trainer=="" || duration=="" || fees==""){
        alert("Please fill all fields");
        return;
    }

    let member = {
        name:name,
        trainer:trainer,
        duration:duration,
        fees:fees
    };

    if(editIndex==-1){
        members.push(member);
    }else{
        members[editIndex]=member;
        editIndex=-1;
    }

    clearForm();
    displayMembers();
}

function displayMembers(){

    let search=document.getElementById("search").value.toLowerCase();

    let list=[...members];

    if(document.getElementById("sort").value=="name"){
        list.sort(function(a,b){
            return a.name.localeCompare(b.name);
        });
    }

    let data="";

    for(let i=0;i<list.length;i++){

        if(list[i].name.toLowerCase().includes(search)){

            let originalIndex=members.indexOf(list[i]);

            data+=`
            <tr>
                <td>${list[i].name}</td>
                <td>${list[i].trainer}</td>
                <td>${list[i].duration}</td>
                <td>${list[i].fees}</td>
                <td>
                    <button class="editBtn" onclick="editMember(${originalIndex})">Edit</button>
                    <button class="deleteBtn" onclick="deleteMember(${originalIndex})">Delete</button>
                </td>
            </tr>
            `;
        }
    }

    document.getElementById("tableBody").innerHTML=data;
    document.getElementById("count").innerHTML=members.length;
}

function editMember(index){

    document.getElementById("memberName").value=members[index].name;
    document.getElementById("trainer").value=members[index].trainer;
    document.getElementById("duration").value=members[index].duration;
    document.getElementById("fees").value=members[index].fees;

    editIndex=index;
}

function deleteMember(index){

    members.splice(index,1);
    displayMembers();
}

function clearForm(){

    document.getElementById("memberName").value="";
    document.getElementById("trainer").value="";
    document.getElementById("duration").value="";
    document.getElementById("fees").value="";
}