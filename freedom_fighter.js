let mandelaPics = document.querySelectorAll("#pics img");
let favourites = document.getElementById("favourites");
let actions = document.getElementById("actions");
let counter = document.getElementById("counter");

let selectedCount = 0;

let originalPositions = {};

mandelaPics.forEach((pic, index) => {
    originalPositions[pic.src] = index; 

    pic.addEventListener('click', function(){
        if(favourites.contains(this)){
            let picsContainer = document.getElementById("pics");
            let position = originalPositions[this.src];
            let referenceNode = picsContainer.children[position];
            if(referenceNode){
                picsContainer.insertBefore(this, referenceNode);
            } else {
                picsContainer.appendChild(this);
            }

            let li = document.createElement('li');
            li.textContent = `Reverted ${this.src} back to the main list`;
            actions.appendChild(li);

            selectedCount--;
            counter.textContent = `Remaining: ${mandelaPics.length - selectedCount}`;
            this.classList.remove("selected");
        } else {
            favourites.appendChild(this);
            let li = document.createElement('li');
            li.textContent = `Moved ${this.src} to favorites`;
            actions.appendChild(li);

            selectedCount++;
            counter.textContent = `Remaining: ${mandelaPics.length - selectedCount}`;
            this.classList.add("selected");

            alert(`Image ${index+1} selected as favorite number ${selectedCount}`);
            if(selectedCount === mandelaPics.length){
                alert("All images have been selected!");
            }
        }
    });
});
