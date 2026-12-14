let count = 0;

        let countDisplay = document.getElementById("count");

        document.getElementById("increase").addEventListener("click", function() {
            count++;
            updateCounter();
        });

        document.getElementById("decrease").addEventListener("click", function() {
            count--;
            updateCounter();
        });

        document.getElementById("reset").addEventListener("click", function() {
            count = 0;
            updateCounter();
        });

        function updateCounter() {
            countDisplay.innerText = count;

            if (count > 0) {
                countDisplay.style.color = "green";
            } 
            else if (count < 0) {
                countDisplay.style.color = "red";
            } 
            else {
                countDisplay.style.color = "black";
            }
        }
