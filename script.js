// Select billing buttons
const billingButtons = document.querySelectorAll(".billing-btn");

// Select all price amounts
const amounts = document.querySelectorAll(".amount");

// Select all billing periods
const periods = document.querySelectorAll(".period");

// Function to change pricing
function updatePricing(cycle) {

    // Update prices
    amounts.forEach((amount) => {

        amount.style.opacity = "0";

        setTimeout(() => {

            if (cycle === "monthly") {
                amount.textContent = amount.dataset.monthly;
            } 
            else {
                amount.textContent = amount.dataset.yearly;
            }

            amount.style.opacity = "1";

        }, 200);

    });

    // Update billing period
    periods.forEach((period) => {

        period.textContent = "/month";

    });

    // Update active button
    billingButtons.forEach((button) => {

        button.classList.remove("active");

        if (button.dataset.cycle === cycle) {
            button.classList.add("active");
        }

    });

}

// Add click event to buttons
billingButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const selectedCycle = button.dataset.cycle;

        updatePricing(selectedCycle);

    });

});

// Plan button functionality
const planButtons = document.querySelectorAll(".plan-btn");

planButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const planName = button.closest(".pricing-card")
            .querySelector("h2").textContent;

        alert("You selected the " + planName + " Plan!");

    });

});

// Initial pricing
updatePricing("monthly");