const searchForm = document.getElementById("et-search-form");
const tripType = document.getElementById("trip-type");
const cabinPassenger = document.getElementById("cabin-passenger");
const originSelect = document.getElementById("origin");
const destinationSelect = document.getElementById("destination");
const departureDate = document.getElementById("departure-date");
const returnDate = document.getElementById("return-date");
const returnGroup = document.getElementById("return-group");
const searchOutput = document.getElementById("search-output");
const bookButtons = document.querySelectorAll(".btn-book");

function toggleReturnField() {
  if (tripType.value === "One Way") {
    returnGroup.style.display = "none";
    returnDate.value = "";
  } else {
    returnGroup.style.display = "flex";
    if (!returnDate.value) {
      returnDate.value = "2026-12-12";
    }
  }
}

tripType.addEventListener("change", toggleReturnField);

searchForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const type = tripType.value;
  const paxCabin = cabinPassenger.value;
  const fromVal = originSelect.value;
  const toVal = destinationSelect.value;
  const depVal = departureDate.value || "Not set";
  const retVal = type === "Round Trip" ? (returnDate.value || "Not set") : "N/A (One Way)";

  if (!fromVal || !toVal) {
    searchOutput.innerHTML =
      "<strong>Please select both From (Origin) and To (Destination).</strong>";
    return;
  }

  if (fromVal === toVal) {
    searchOutput.innerHTML =
      "<strong>Notice:</strong> Origin and Destination cannot be the same. Please pick another route.";
    return;
  }

  searchOutput.innerHTML = `
    <strong>Flight Search Result</strong><br />
    Trip Type: <strong>${type}</strong> | <strong>${paxCabin}</strong><br />
    Route: <strong>${fromVal}</strong> &rarr; <strong>${toVal}</strong><br />
    Departure: <strong>${depVal}</strong> | Return: <strong>${retVal}</strong>
  `;
});

bookButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    const dealFrom = btn.getAttribute("data-from");
    const dealTo = btn.getAttribute("data-to");
    const dealFare = btn.getAttribute("data-fare");

    originSelect.value = dealFrom;
    destinationSelect.value = dealTo;

    searchOutput.innerHTML = `
      <strong>Selected Deal</strong><br />
      Route: <strong>${dealFrom}</strong> &rarr; <strong>${dealTo}</strong><br />
      Starting Fare: <strong>${dealFare}</strong> (${cabinPassenger.value})
    `;

    searchOutput.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
});

toggleReturnField();