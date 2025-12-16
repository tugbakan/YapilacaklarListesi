export function newElement(){
    let input= document.querySelector("#task")
    let list = document.querySelector("#list")

    let liDOM= document.createElement("li")
    liDOM.innerHTML=input.innerHTML
    list.append(liDOM)
}