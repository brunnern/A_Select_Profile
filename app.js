// 1. Include the .js file for jQuery, so that you can access the jQuery object locally
// 2. Add your JavaScript in an external file
// 3. Assign text of your name, your major and your year (freshman etc) to the level 3 headings, using calls to jQuery
// 4. Use the jQuery html method to bold your home state or country and use this as the content for the level 4 heading (instead of .text, use .html, and include the <em> ... </em> tags
// 5. Make sure to declare and call a function. Do not use an anonymous function in completing the exercise

const setUp = () => {
    $("#name").text("Nathan Brunner");
    $("#major").text("Computer Information Technology Networking");
    $("#year").text("Senior");
    $("h4").html("<em>Indiana</em>");
}

$(document).ready(setUp);