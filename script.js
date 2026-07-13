let username=document.getElementById("textbox");
console.log(username);
function page(){
    let username=document.getElementById("textbox").value;
console.log(username);
let password=document.getElementById("passwordbox").value;
console.log(password);
if(username==""||password==""){
    console.log("invaild credentials");
}else{
    console.log("welcome to login");
    alert("welcome to instagram page");
}
}