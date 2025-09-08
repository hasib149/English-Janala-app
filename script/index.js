const loadLessons = () => {
  fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((res) => res.json())
    .then((json) => displayLesson(json.data));
};

const removeActive = () => {
  const lessonButtons = document.querySelectorAll(".lesson-btn");
  lessonButtons.forEach((btn) => btn.classList.remove("active"));
};

const loadWordDetails = async (id) => {
  const url = `https://openapi.programming-hero.com/api/word/${id}`;
  const res = await fetch(url);
  const details = await res.json();
  displayWordDetails(details.data);
};

const displayWordDetails = (word) => {
  const detailsBox = document.getElementById("details-contsiner");
  detailsBox.innerHTML = `
        <div class="">
        <h2 class="text-2xl font-semibold">${word.word}(  <i class="fa-solid fa-microphone-lines"></i>   :${word.pronunciation})</h2>
      </div>
      <div class="">
        <h2 class=" font-bold">Meaning</h2>
        <p>${word.meaning}</p>
      </div>
      <div class="">
        <h2 class=" font-bold">Example</h2>
        <p>${word.sentence}</p>
       
      </div>
      <div class="">
        <h2 class=" font-bold">সমার্থক শব্দ গুলো</h2>
        <span class="btn">syn1</span>
        <span class="btn">syn1</span>
        <span class="btn">syn1</span>
      </div>

  
  `;
  document.getElementById("my_modal_5").showModal();
};
const loadLevelWord = (id) => {
  const url = `https://openapi.programming-hero.com/api/level/${id}`;
  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      removeActive();
      const clickBtn = document.getElementById(`lessson-btn-${id}`);
      clickBtn.classList.add("active");

      displayLevelWord(data.data);
    });
};

const displayLevelWord = (word) => {
  const wordContainer = document.getElementById("word-container");
  wordContainer.innerHTML = "";

  if (word.length == 0) {
    wordContainer.innerHTML = `

            <div class="text-center  col-span-full rounded-xl py-10 space-y-6 font-bangla">
              <img class="mx-auto " src="./assets/alert-error.png" alt="">

          <p class="text-lg font-medium text-gray-500">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
          <p class="font-bold text-4xl">নেক্সট Lesson এ যান</p>
        </div>

    `;
    return;
  }

  //   {
  // "id": 82,
  // "level": 1,
  // "word": "Car",
  // "meaning": "গাড়ি",
  // "pronunciation": "কার"
  // },

  word.forEach((word) => {
    const card = document.createElement(`div`);
    card.innerHTML = `
          <div class="bg-white rounded-xl shadow-sm text-center py-15 px-5 space-y-4">
        <h2 class="font-bold text-2xl">${
          word.word ? word.word : "No Word Found"
        }</h2>
        <p class="font-semibold ">Meaning/Pronunciation</p>
        <div class="font-medium text-2xl font-bangla">"${
          word.meaning ? word.meaning : "No Meaning Found"
        }/${
      word.pronunciation ? word.pronunciation : "No Prounciation Found"
    }"</div>
        <div class="flex justify-between items-center "> 
          <button onclick="loadWordDetails(${
            word.id
          })" class="btn bg-[#1A91FF20] hover:bg-[#1A91FF90]"><i class="fa-solid fa-circle-info"></i></button>
          <button class="btn bg-[#1A91FF20] hover:bg-[#1A91FF90]"><i class="fa-solid fa-volume-high"></i></button>
        </div>
      </div>

    `;
    wordContainer.append(card);
  });
};

const displayLesson = (lessons) => {
  //1. get the container & empty
  const levelContainer = document.getElementById("level-container");
  levelContainer.innerHTML = "";

  //2. get into every lesson
  for (let lesson of lessons) {
    //3. create element
    const btnDiv = document.createElement("div");
    btnDiv.innerHTML = `
                      <button id="lessson-btn-${lesson.level_no}" 
                      onclick="loadLevelWord(${lesson.level_no})"
                      class="btn btn-soft btn-primary lesson-btn">
                      <i class="fa-solid fa-book-open"></i>Lesson - ${lesson.level_no}</button>
                      `;

    //4. append into container
    levelContainer.append(btnDiv);
  }
};
loadLessons();
