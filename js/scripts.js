// fat function to add list items
let addLI = (list, message) => {
    let theList = document.querySelector(list);
    let myListItem = document.createElement('li');
    myListItem.textContent = message;
    theList.appendChild(myListItem);
} // end of addLI function

document.querySelector('#Calculate').addEventListener('click', () => {
    // clean out the existing lists
    document.querySelector('#paint').innerHTML = "";
    document.querySelector('#carpet').innerHTML = "";
    const width = Number(document.querySelector('#width').value);
    console.log(width);

    const depth = Number(document.querySelector('#depth').value);
    console.log(depth);

    const height = Number(document.querySelector('#height').value);
    console.log(height);

    const paintType = document.querySelector('#quality').selectedOptions[0].text;
    console.log(paintType);

    const quality = document.querySelector('#quality').selectedOptions[0].value;
    console.log(quality);

    let carpet = Math.ceil((width * depth) / 9);
    console.log(carpet + " Yards of Carpet");

    let tackstrip = width + depth + width + depth;
    console.log(tackstrip + " Feet of Tackstrip");

    let walls = ((width * height) + (depth * height)) * 2;
    walls = Math.ceil(walls / quality);
    console.log(walls + " Gallon(s) of semigloss Paint for the Walls");

    let ceiling = Math.ceil((width * depth) / quality);
    console.log(ceiling + " Gallon(s) of flat Paint for the Ceiling");

    let primer = ceiling + walls;
    console.log(primer + " Gallon(s) of Primer");

    let mydestul1 = document.querySelector('#paint')
    console.log(mydestul1);
    let listItem1 = document.createElement('li');
    listItem1.textContent = ceiling + " Gallon(s) of flat Paint for the Ceiling";
    mydestul1.appendChild(listItem1);

    addLI("#paint", `${primer} Gallon(s) of Primer Paint for the Walls and Ceiling`);
    addLI("#paint", `${walls} Gallon(s) of Semigloss Paint for the Walls (easy to clean)`);

    addLI("#carpet", `${carpet} Yards of Carpet Padding`);
    addLI("#carpet", `${tackstrip} Feet of Tackstrip for the carpet`);

}) // end of the calculate function