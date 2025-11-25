console.log("🍋", "🫑", "🍞", "🥩", "🥛", "🥣", "🦞", "🥪");

//add btn
const addBtn = document.querySelector("#add-btn");

//this function update the list by adding items to the cart
const updatelist = (event) => {
    const icon = event.target;
    icon.classList.toggle("in-cart");
    icon.classLsit.toggle("bi-bag");
    icon.classLsit.toggle("bi-bag-check");

}; // end of updateList

//this function will remove the entire item division from the list
const removeItem = (event) => {
    const icon = event.target;
    icon.parentElement.remove();
};// end of remove item



//listen for the click event
addBtn.addEventListener("click", () => {
    //get info from user
    const emojiSelect = document.querySelector("#department");
    const itemInput =  document.querySelector("#item");

    const emoji = emojiSelect.value;
    const item = itemInput.value.trim();

    if (item){
        //now let's build the component on the right side
        const itemDiv = buildItem(emoji, item);
        //add it to the page
        document.querySelector(".right").append(itemDiv);
    } else{    
        alert("please enter an item name");
    }

    //clear the "form"
    itemInput.value = "";
    itemInput.focus();
    emojiSelect.value = "🥣"; //the other option


});// end of addbtn listener


function buildItem(emoji, item){
    //create the HTML elements
    const itemDiv = document.createElement("div");
    const emojiSpan = document.createElement("span");
    const itemSpan = document.createElement("span");
    const bagIcon = document.createElement("i");
    const trashIcon = document.createElement("i");

    //add classes and text to the elements
    itemDiv.className = "item";
    emojiSpan.className = "emoji";
    emojiSpan.innerText = emoji;
    itemSpan.className = 'item-description';
    itemSpan.innerText = item;
    bagIcon.className = "bi bi-bag add-icon";
    bagIcon.addEventListener("click", updatelist);
    trashIcon.className = "bi bi-trash delete.icon";
    trashIcon.addEventListener("click", removeItem)

    //now add all elements 
    itemDiv.append(emojiSpan, itemSpan, bagIcon, trashIcon);

    return itemDiv;


};//end of build item

