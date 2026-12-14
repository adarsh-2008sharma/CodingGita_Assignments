 let textInput = document.getElementById("textInput");
        let count = document.getElementById("count");

        textInput.addEventListener("input", function() {
            let length = textInput.value.length;

            count.innerText = length;

            if (length > 40) {
                count.style.color = "red";
            } else {
                count.style.color = "black";
            }
        });
