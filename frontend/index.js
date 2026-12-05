const users = [
    {
        "name" : "john doe",
        "image" : "john.png",
        "gender" : "male"
    },
    {
        "name" : "jane",
        "image" : "jane.png",
        "gender" : "female"
    },
]
var currid=0;
function toggleUser(){
    if(currid==0) currid=1;
    else currid=0;
    const userName=document.getElementById("user-name");
    const userImage=document.getElementById("user-image");
    const userGender=document.getElementById("user-gender");

    userName.innerText = users[currid].name;
    userImage.src = users[currid].image;
    userGender.innerText = users[currid].gender

}
function randomUser(){
    fetch("https://randomuser.me/api")
     .then(function(res){
        return res.json();
     })
     .then(function(data){
        const userGender = document.getElementById("user-gender");
        userGender.innerText = data.results[0].gender;
        const userName = document.getElementById("user-name");
        userName.innerText = data.results[0].name.first+" "+data.results[0].name.last;
        const userImage = document.getElementById("user-image");
        userImage.src=data.results[0].picture.medium;
  })
}