const memories = {
  1: {
    title: "Happy Mother's Day Mumma",
    text: "Thank you for always fulfilling all our demands, and teaching us how to be brave. You are one of the strongest women I know—you've taught me and maadi how to be resilient and always speak when something looks wrong. Thank you for teaching us how to be independent.",
    image: "photo1.jpeg"
  },
  2: {
    title: "Garden Time",
    text: `Maa,thankyou for giving me this beautiful life and filling it with so much love and meaning.

If it weren't for you, I would never have understood what true love really feels like — the kind that sacrifices silently, forgives endlessly, and stays strong through every storm.

You taught me strength during difficult times, dedication through your endless hard work, and good values through the way you lived your life with kindness and honesty.

Every good part of who I am began with you, and I will spend my whole life being grateful for that.`,
    image: "photo2.jpeg"
  },
  3: {
    title: "Family Hugs",
    text: `I know there were moments when you felt tired, broken, and overwhelmed, but you still stood strong for us.

Thank you for making our childhood beautiful even when your own heart carried so much weight.

Your love became the foundation of everything good in our lives.

I love you more than words could ever explain`,
    image: "photo3.jpeg"
  },
  4: {
    title: "Sweet Moments",
    text: `Behind every achievement in my life is a mother who believed in me before anyone else did. I know I don't express it often but

Thank you for every sleepless night, every silent prayer, and every sacrifice nobody noticed.

You gave us love in its purest form — expecting nothing in return. I hope one day I can make you as proud as you have always made me feel loved`,
    image: "photo4.jpeg"
  },
  5: {
    title: "Strength and Grace",
    text: `you spent years taking care of everyone while forgetting to take care of yourself.

You carried responsibilities, heartbreaks, and worries so we wouldn't have to feel them.

Thank you for turning your struggles into strength for this family.

You are the purest soul I know, and I will love you forever`,
    image: "photo5.jpeg"
  },
  6: {
    title: "Forever Loved",
    text: `and lastly maa i know not everyone understands you or where you come from , i know you think people only see the anger in you , but I will always see what is behind that anger cause i know you. today is your day , though this year I may not be in a position to give you the best mothers day of your life but I promise the coming days I will fulfill for all the lost days. because you deserve every single one of them`,
    image: "photo6.jpeg"
  }
};

const balloons = document.querySelectorAll(".balloon");
const modal = document.getElementById("memoryModal");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalText = document.getElementById("modalText");
const closeModalButton = document.getElementById("closeModal");

function openModal(id) {
  const memory = memories[id];
  if (!memory) return;

  modalImage.src = memory.image;
  modalImage.classList.toggle("photo-align-up", id === "5");
  modalTitle.textContent = memory.title;
  modalText.textContent = memory.text;
  modal.classList.remove("hidden");
}

function closeModal() {
  modal.classList.add("hidden");
}

balloons.forEach((balloon) => {
  balloon.addEventListener("click", () => {
    openModal(balloon.dataset.id);
  });
});

closeModalButton.addEventListener("click", closeModal);

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    closeModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modal.classList.contains("hidden")) {
    closeModal();
  }
});
