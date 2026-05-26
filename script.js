const button = document.querySelector("button");
const heading = document.querySelector("h1");

// 1. Take the button and wait for a prompt using the addEventListner
button.addEventListener("click", function () {
    // 2. Waiting on the prompt to be triggered using "Click"
    // 3. When the prompt is triggered, a name will be asked
    const name = prompt("What is your name?");
    //4. The heading will change due to the textContent
    heading.textContent = `Hi ${name}, Welcome!`;
    button.textContent = "Clicked";
    //console.log allows us to see the output in the console via inspect
    console.log("The Button has clicked");
    console.log("The name is " + name);
})