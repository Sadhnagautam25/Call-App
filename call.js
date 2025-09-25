// har har mahadev 🕉️ 🙏

let addBtn = document.querySelector("#add-btn");
let formContainer = document.querySelector(".form-container");
let closeBtn = document.querySelector("#close-btn");
let form = document.querySelector("form");
let imageURL = document.querySelector("#image-URL");
let fullName = document.querySelector("#fullName");
let homeTown = document.querySelector("#homeTown");
let purpose = document.querySelector("#purpose");
let submitBtn = document.querySelector("#submit-btn");
let allRadiobtns = document.querySelectorAll("input[name='category']");
let upBtn = document.querySelector("#up-btn");
let downBtn = document.querySelector("#down-btn");
let stack = document.querySelector(".stack-cards");

// single variable that holds current message receiver name
let currentReceiver = "";

function saveToLocalStorage(obj) {
  if (localStorage.getItem("task") === null) {
    let oldTasks = [];
    oldTasks.push(obj);
    localStorage.setItem("task", JSON.stringify(oldTasks));
  } else {
    let oldTasks = JSON.parse(localStorage.getItem("task"));
    oldTasks.push(obj);
    localStorage.setItem("task", JSON.stringify(oldTasks));
  }
}

addBtn.addEventListener("click", () => {
  formContainer.style.display = "initial";
});

closeBtn.addEventListener("click", () => {
  formContainer.style.display = "none";
});

form.addEventListener("submit", (dets) => {
  dets.preventDefault();

  let imageURLValue = imageURL.value.trim();
  let fullNameValue = fullName.value.trim();
  let homeTownValue = homeTown.value.trim();
  let purposeValue = purpose.value.trim();

  let isSelected = false;
  allRadiobtns.forEach((radio) => {
    if (radio.checked) {
      isSelected = radio.value;
    }
  });

  if (imageURLValue === "") {
    alert("⚠️ Please Enter an Image URL");
    return;
  }

  if (fullNameValue.length < 3 || fullNameValue === "") {
    alert(" ⚠️ Please Enter Your Valid Fullname");
    return;
  }

  if (homeTownValue === "") {
    alert("⚠️ Please Enter your Hometown");
    return;
  }

  if (purposeValue === "") {
    alert("⚠️ Please Enter your purpose");
    return;
  }

  if (!isSelected) {
    alert("⚠️ Please select atleast one variable");
    return;
  }

  saveToLocalStorage({
    imageURLValue,
    fullNameValue,
    homeTownValue,
    purposeValue,
    isSelected,
  });

  form.reset();
  formContainer.style.display = "none";
  showAllCards();
});

function showAllCards() {
  stack.innerHTML = "";

  // safe parse: if null => []
  const alltasks = JSON.parse(localStorage.getItem("task") || "[]");

  alltasks.forEach((task) => {
    // ===== Create main card =====
    const card = document.createElement("div");
    card.classList.add("card");

    // ===== Profile Image wrapper =====
    const profileImage = document.createElement("div");
    profileImage.classList.add("profile-image");

    const img = document.createElement("img");
    img.classList.add("image");
    img.src = task.imageURLValue || ""; // fallback if needed
    img.alt = task.fullNameValue || "";

    profileImage.appendChild(img);
    card.appendChild(profileImage);

    // ===== Full Name =====
    const h1 = document.createElement("h1");
    h1.classList.add("fullName");
    h1.textContent = task.fullNameValue;
    card.appendChild(h1);

    // ===== Hometown content =====
    const hometownContent = document.createElement("div");
    hometownContent.classList.add("hometown-content");

    const homeTownLabel = document.createElement("div");
    homeTownLabel.classList.add("homeTownLabel");
    homeTownLabel.textContent = "Home town";

    const place = document.createElement("div");
    place.classList.add("place");
    place.textContent = task.homeTownValue;

    hometownContent.appendChild(homeTownLabel);
    hometownContent.appendChild(place);
    card.appendChild(hometownContent);

    // ===== Booking content =====
    const bookingContent = document.createElement("div");
    bookingContent.classList.add("booking-content");

    const purposeLabel = document.createElement("div");
    purposeLabel.classList.add("purpose");
    purposeLabel.textContent = "Purpose";

    const purposeContent = document.createElement("div");
    purposeContent.classList.add("purpose-content");
    purposeContent.textContent = task.purposeValue;

    bookingContent.appendChild(purposeLabel);
    bookingContent.appendChild(purposeContent);
    card.appendChild(bookingContent);

    // ===== Card buttons =====
    const cardBtnsWrapper = document.createElement("div");
    cardBtnsWrapper.classList.add("card-btns");

    // Call btn (use class, not repeated id)
    const callBtn = document.createElement("div");
    callBtn.classList.add("cardBtns", "call-btn");
    callBtn.innerHTML = `<i class="fa-solid fa-phone"></i> Call`;

    // Message btn (use class)
    const msgBtn = document.createElement("div");
    msgBtn.classList.add("cardBtns", "mess-btn");
    msgBtn.textContent = "Message";

    cardBtnsWrapper.appendChild(callBtn);
    cardBtnsWrapper.appendChild(msgBtn);

    card.appendChild(cardBtnsWrapper);

    // ===== Finally append card somewhere =====
    stack.appendChild(card);
  });
}

showAllCards();

// EVENT DELEGATION: open message box when any .mess-btn is clicked
stack.addEventListener("click", (e) => {
  const btn = e.target.closest(".mess-btn");
  if (!btn) return;

  const card = btn.closest(".card");
  if (!card) return;

  currentReceiver = card.querySelector(".fullName").textContent || "";

  const message = document.querySelector(".message");
  const addMess = document.querySelector(".add-mess");
  const inpMess = document.querySelector("#mess-inp");

  message.style.display = "initial";
  addMess.textContent = `Send Message to ${currentReceiver}`;
  addMess.style.color = "black";
  inpMess.value = "";
  inpMess.focus();
});

// SEND button: attach once globally
const sendBtn = document.querySelector("#send");
if (sendBtn) {
  sendBtn.addEventListener("click", () => {
    const inpMess = document.querySelector("#mess-inp");
    const addMess = document.querySelector(".add-mess");
    const inputValue = inpMess.value.trim();

    if (!currentReceiver) {
      addMess.textContent = "⚠️ No receiver selected";
      return;
    }

    if (inputValue) {
      addMess.textContent = `Send Message Successfully to ${currentReceiver}`;
      addMess.style.color = "#38b000";

      setTimeout(() => {
        addMess.textContent = `Send Message to ${currentReceiver}`;
        addMess.style.color = "black";
      }, 2000);

      inpMess.value = "";
      // optional: clear currentReceiver if you want:
      // currentReceiver = "";
    } else {
      addMess.textContent = `⚠️ Write Something...`;
      addMess.style.color = "black";
      setTimeout(() => {
        addMess.textContent = `Send Message to ${currentReceiver}`;
        addMess.style.color = "black";
      }, 2000);
    }
  });
}

// Cancel / close message box
let cencel = document.querySelector("#cencel");
cencel.addEventListener("click", () => {
  let message = document.querySelector(".message");
  message.style.display = "none";
  document.querySelector("#mess-inp").value = "";
  document.querySelector(".add-mess").textContent = "";
  // don't remove send listener — it stays single and works next time
});

upBtn.addEventListener("click", () => {
  let firstChild = stack.firstElementChild;
  let lastChild = stack.lastElementChild;
  if (lastChild) {
    stack.insertBefore(lastChild, firstChild);
  }
});

downBtn.addEventListener("click", () => {
  let firstChild = stack.firstElementChild;
  if (firstChild) {
    stack.appendChild(firstChild);
  }
});

// colors change card

const blackCircle = document.querySelector("#black");
const pinkCircle = document.querySelector("#pink");
const orangeCircle = document.querySelector("#orange");
const greenCircle = document.querySelector("#green");
const whiteCircle = document.querySelector("#white");
const card = document.querySelector(".card");

let AllCards = document.querySelectorAll(".stack-cards .card");

AllCards.forEach((card) => {
  blackCircle.addEventListener("click", () => {
    card.style.backgroundColor = "black";
    card.style.color = "white";
    document.querySelector(".cardBtns").style.backgroundColor = "white";
    document.querySelector(".cardBtns").style.color = "black";
    document.querySelector(".cardBtns").style.fontWeight = "700";
    document.querySelector(".cardBtns").style.textShadow = "none";
  });

  pinkCircle.addEventListener("click", () => {
    card.style.backgroundColor = "#9d4edd";
    card.style.color = "white";
    card.style.textShadow = "2px 2px 5px black";

    document.querySelector(".cardBtns").style.backgroundColor = "white";
    document.querySelector(".cardBtns").style.color = "black";
    document.querySelector(".cardBtns").style.fontWeight = "700";
    document.querySelector(".cardBtns").style.textShadow = "none";
    document.querySelector(".mess-btn").style.backgroundColor = "black";
  });

  orangeCircle.addEventListener("click", () => {
    card.style.backgroundColor = "#f4845f";
    card.style.color = "black";
    card.style.textShadow = "none";

    document.querySelector(".cardBtns").style.backgroundColor = "white";
    document.querySelector(".cardBtns").style.color = "black";
    document.querySelector(".cardBtns").style.fontWeight = "700";
    document.querySelector(".cardBtns").style.textShadow = "none";
    document.querySelector(".mess-btn").style.backgroundColor = "black";
  });

  greenCircle.addEventListener("click", () => {
    card.style.backgroundColor = "#52b788";
    card.style.color = "white";
    card.style.textShadow = "2px 2px 5px black";

    document.querySelector(".cardBtns").style.backgroundColor = "white";
    document.querySelector(".cardBtns").style.color = "black";
    document.querySelector(".cardBtns").style.fontWeight = "700";
    document.querySelector(".cardBtns").style.textShadow = "none";
    document.querySelector(".mess-btn").style.backgroundColor = "black";
  });

  whiteCircle.addEventListener("click", () => {
    card.style.backgroundColor = "white";
    card.style.color = "black ";
    card.style.textShadow = "none";
    document.querySelector(".cardBtns").style.backgroundColor = "black";
    document.querySelector(".cardBtns").style.color = "white";
    document.querySelector(".cardBtns").style.fontWeight = "400";
    document.querySelector(".mess-btn").style.backgroundColor = "gray";
  });
});
