const SECRET_PHRASE = "BARSZCZ CZERWONY";
const nameInput = document.getElementById("nameInput");
const submitButton = document.getElementById("submitButton");
const feedback = document.getElementById("feedback");
const gdriveLink = 'https://drive.google.com/file/d/1Sjpj5iuletq8of4gmJOjY8bBg_D9XMQ6/view?usp=sharing'
let enteredValue = "";

nameInput.addEventListener("input", () => {
	enteredValue = nameInput.value;
});

submitButton.addEventListener("click", () => {
	feedback.replaceChildren();
	feedback.classList.remove("is-error", "is-success");

	if (enteredValue.trim().toLowerCase() === SECRET_PHRASE.toLowerCase()) {
		const link = document.createElement("a");
		link.href = gdriveLink;
		link.target = "_blank";
		link.rel = "noopener noreferrer";
		link.textContent = "Otwórz niespodziankę";

		feedback.append("Hasło poprawne! ", link);
		feedback.classList.add("is-success");
	} else {
		feedback.textContent = "Złe hasło, próbuj dalej :)";
		feedback.classList.add("is-error");
	}
});
