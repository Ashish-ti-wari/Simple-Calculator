
function userclick (num){
document.getElementById("val").value += num;
}
function calc(){
    let solve = document.getElementById("val").value;
    let calcu = eval(solve);
    console.log(calcu);
    document.getElementById("val").value = calcu ;

}
function clr(){
     document.getElementById("val").value = '';

};
