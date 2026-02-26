const input = document.getElementById("inputField");
const output = document.getElementById("output");

input.addEventListener("input", function() {
    let text = input.value;
    let modifiedText = text.replace(/ /g, "_");
    output.textContent = modifiedText;
});