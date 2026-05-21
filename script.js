const gridContainer=document.querySelector("#gridContainer");

gridContainer.style.width="100%";
gridContainer.style.height="100%";

let gridSize=0;
console.log(gridSize);

const buttonDiv=document.querySelector("#buttonDiv");
const currentGridSize=document.createElement("h3");
buttonDiv.appendChild(currentGridSize);



function randomColor(){
    let color=0;
    color=(Math.random())*255;
    return color;
}


function gridMaker(gridSize){
    while(gridContainer.firstChild){
        gridContainer.removeChild(gridContainer.firstChild);
    }
    for (let i=0;i<gridSize;i++){
        for (let j=0;j<gridSize;j++){
            
            const gridSquare=document.createElement("div");
            gridContainer.appendChild(gridSquare)
            gridSquare.style.opacity="0.1";
            gridSquare.style.backgroundColor="white";
            gridSquare.style.boxSizing="border-box";
            gridSquare.style.outline="2px solid black"
            gridSquare.style.flexBasis=`calc(100%/${gridSize})`;
            gridSquare.style.aspectRatio="1/1";
            gridSquare.addEventListener("mouseenter",()=>{
                if (gridSquare.style.backgroundColor==="white"){
                    gridSquare.style.backgroundColor=`rgb(${randomColor()},${randomColor()},${randomColor()})`;
                }
                else{
                    gridSquare.style.opacity=`${Math.min(Number(gridSquare.style.opacity)+0.1,1)}`;
                }
        })
        }
    }
}


const gridSizeButton=document.querySelector("#gridSizeButton");
gridSizeButton.addEventListener("click",()=>{
    gridSize=Number(prompt("enter value of Grid Size"))
    if (gridSize>100 || gridSize<=0 || isNaN(gridSize)){
        alert("Please enter valid input (Numeric value between 1 to 100)");
        currentGridSize.textContent=`The Current Grid Size Entered is invalid. Please Re-enter correct value.`;
        return;
    }
    console.log(gridSize);
    currentGridSize.textContent=`The Current Grid Size Entered is: ${gridSize}. Click on Create Grid to Update.`;
})

gridSizeButton.addEventListener("mouseenter",()=>{
    gridSizeButton.style.backgroundColor="red";
})
gridSizeButton.addEventListener("mouseleave",()=>{
    gridSizeButton.style.backgroundColor="";
})



const createGridButton=document.querySelector("#createGridButton");
createGridButton.addEventListener("click",()=>{
    if (gridSize>100 || gridSize<=0 || isNaN(gridSize)){
        alert("Please re-enter a valid input (Numeric value between 1 to 100) to create grid");
        return;
    }
    gridMaker(gridSize);
})

createGridButton.addEventListener("mouseenter",()=>{
    createGridButton.style.backgroundColor="red";
})
createGridButton.addEventListener("mouseleave",()=>{
    createGridButton.style.backgroundColor="";
})

const resetGridButton=document.querySelector("#resetGridButton");
resetGridButton.addEventListener("click",()=>{
    gridMaker(gridSize);
})
resetGridButton.addEventListener("mouseenter",()=>{
    resetGridButton.style.backgroundColor="red";
})
resetGridButton.addEventListener("mouseleave",()=>{
    resetGridButton.style.backgroundColor="";
})

