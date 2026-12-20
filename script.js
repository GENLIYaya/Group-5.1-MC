
// js for horror's pop up window to read more info

function openModal(id) {
    document.getElementById("modal-" + id).style.display = "block";
}
function closeModal(id) {
    document.getElementById("modal-" + id).style.display = "none";
}

//for click animals and tools click function

function toggleInfo(card) {
    const info = card.querySelector('.TDetails');
    info.classList.toggle('active');
}


//for structures pop up
function openModalstr(id) {
    document.getElementById("modalstr-" + id).style.display = "block";
    }
    function closeModalstr(id) {
    document.getElementById("modalstr-" + id).style.display = "none";
    }

// reference hide and show js, if click, it can show the refrence list

//   const referenceBtn = document.getElementById("RefButton");
//   const refContent = document.getElementById("referenceContent");

//   referenceBtn.addEventListener("click", () => {
//     const itCanLook = refContent.style.display === "block";
//     refContent.style.display = itCanLook ? "none" : "block";
//     referenceBtn.textContent = itCanLook ? "Show References" : "Hide References";
//   }); 
// the first js code cant work on the screen, because the website is not load the whole screen element yet.
//so it cant find the id name and element for the button

// for that, we have to include it into the DOM function, when content loaded, it can implement the function of refrence

document.addEventListener("DOMContentLoaded", function () {
    const referenceBtn = document.getElementById("RefButton");
    const refContent = document.getElementById("referenceContent");
  
    referenceBtn.addEventListener("click", () => {
      const itCanLook = refContent.style.display === "block";
      refContent.style.display = itCanLook ? "none" : "block";
      referenceBtn.textContent = itCanLook ? "Show References" : "Hide References";
    });
  });





//   all js for quiz
// yoki java script 
// keep answer
let tool1Answer = null;
let tool2Answer = null;

// choice question interaction
document.querySelectorAll('#question1 .toolOptions').forEach(option => {
    // Add click event listeners for each option.
    option.addEventListener('click', () => {
        // If it is exactly the same as the answer and is "true", it indicates that the user has selected the correct answer.
        document.querySelectorAll('#question1 .toolOptions').forEach(opt => opt.classList.remove('selected'));
        option.classList.add('selected');
        // To give users the opportunity to correct their answers, the newly selected option will overwrite the original one.
        tool1Answer = option.dataset.answer === "true";
    });
});

document.querySelectorAll('#question2 .toolOptions').forEach(option => {
    option.addEventListener('click', () => {
        document.querySelectorAll('#question2 .toolOptions').forEach(opt => opt.classList.remove('selected'));
        option.classList.add('selected');
        tool2Answer = option.dataset.answer === "true";
    });
});


const draggables = document.querySelectorAll('.toolDraggable');
const dropzones = document.querySelectorAll('.toolDropzone');

draggables.forEach(draggable => {
    draggable.addEventListener('dragstart', e => {
        e.dataTransfer.setData('tChoosen', draggable.id);
        // When the dragging begins, the id name that is being dragged is retained in the database.
    });
});

dropzones.forEach(zone => {
    zone.addEventListener('dragover', e => {
        e.preventDefault();
        // (Allow placement), and at the same time change the border color to indicate that it can be placed.
        zone.style.borderColor = '#62FF1E';
    });

    zone.addEventListener('dragleave', e => {
        // zone.style.borderColor = '#c66c04';
        // When dragging out of the placement area, the border reverts to its default color.
    });

    zone.addEventListener('drop', e => {
        e.preventDefault();
        const toolId = e.dataTransfer.getData('tChoosen');
        const draggedTool = document.getElementById(toolId);
        if (zone.children.length > 0) {
            zone.innerHTML = '';
        }
        // To ensure one-to-one matching, if there are already elements in the dropzone, clear them.
        zone.appendChild(draggedTool);
        zone.style.borderColor = '#c66c04';
    });
});



// submit and check
function checkAllAnswers() {
    let score = 0;


    // const toolTextOutput = document.getElementById("final-Result");
    // //make text content blank
    // textOutput.textContent = "";


    // //find input
    // const userResponse = document.getElementById('toolQuiz').value.trim();
    // if ( userResponse === "") {
    //     //if response is blank return please answer all questions before submission
    //     textOutput.textContent = "Please answer all questions before submitting.";
    //     textOutput.style.color = "red";
    //     return;
    // }




    // (1)
    const result1 = document.getElementById('tool-Result1');
    if (tool1Answer === true) {
        result1.textContent = "✅ Correct! It is axe.";
        result1.style.color = "green";
        score++;
    } else {
        result1.textContent = "❌ Wrong! The correct answer is B.";
        result1.style.color = "red";
    }

    // (2)
    const result2 = document.getElementById('tool-Result2');
    if (tool2Answer === true) {
        result2.textContent = "✅ Correct! Flint and Steel can ignite blocks and activate portals.";
        result2.style.color = "green";
        score++;
    } else {
        result2.textContent = "❌ Wrong! The correct answer is C.";
        result2.style.color = "red";
    }

    // (3)
    const input = document.getElementById('answerInput').value.trim().toLowerCase();
    // Convert to lowercase and remove Spaces
    const result3 = document.getElementById('tool-Result3');
    if (input === "tilling" || input === "preparing") {
        // Other similar answer maybe ok, but just obay the original one in the information page.
        result3.textContent = "✅ Correct! The hoe is used for tilling soil.";
        result3.style.color = "green";
        score++;
    } else {
        result3.textContent = "❌ Wrong! The correct word is 'tilling' or 'preparing'.";
        result3.style.color = "red";
    }


    // (4)
    let allCorrect = true;
    dropzones.forEach(zone => {
        const correctTool = zone.dataset.tool;
        const placedTool = zone.querySelector('img') ? zone.querySelector('img').id : '';
        // Since only when the entire matching question is correct will points be awarded, users may not be clear about which option was selected wrongly. Therefore, I have added the background color of right and wrong on each dragzone in css.
        if (correctTool === placedTool) {
            zone.classList.add('correct');
            zone.classList.remove('wrong');
        } else {
            zone.classList.add('wrong');
            zone.classList.remove('correct');
            allCorrect = false;
        }
    });
    if (allCorrect) {
        score++;
    }

    // feeedback
    const finalResult = document.getElementById('final-Result');
    //   finalResult.textContent = score === 4
    //     ? `🎉 Perfect! You scored ${score}/4!`
    //     : `👍 You scored ${score}/4. Keep practicing!`;

    //   finalResult.style.color = score === 4 ? 'green' : 'orange';
    // }

    // After the final submission, the background and border colors of the entire box, including the four questions, will change. If the score is full, the background will turn light green; if not, it will turn light red
    const quizContainer = document.querySelector('#toolQuiz');
    if (score === 4) {
        finalResult.textContent = `🎉 Perfect! You scored ${score}/4!`;
        finalResult.style.color = '#158002';

        quizContainer.classList.remove('wrong');
        quizContainer.classList.add('correct');
        quizContainer.style.borderColor = '#00F034';
        quizContainer.style.outlineColor = '#158002';
    } else {
        finalResult.textContent = `👍 You scored ${score}/4. Keep practicing!`;
        finalResult.style.color = '#F0412B';

        quizContainer.classList.remove('correct');
        quizContainer.classList.add('wrong');
        quizContainer.style.borderColor = '#F56337';
        quizContainer.style.outlineColor = '#F01A00';
    }
}






















//chinmay java script

function strucutresAnswer() {
    const sec4radio1 = document.querySelector('input[name="netherStructure"]:checked');
    let target1 = document.createElement("p")

    if (!sec4radio1) {
        target1.textContent = "Please choose an option";
        target1.style.color = "red";
        target1.style.fontSize = "1.5em";
        target1.style.fontWeight = "Bold";
        target1.style.marginBottom = "-20px";
        target1.style.marginTop = "20px";
    } else if (sec4radio1.value != "fortress") {
        target1.textContent = "Wrong Choice, please choose again!";
        target1.style.color = "red";
        target1.style.fontSize = "1.5em";
        target1.style.fontWeight = "Bold";
        target1.style.marginBottom = "-20px";
        target1.style.marginTop = "20px";
    } else {
        target1.textContent = "Correct Choice!";
        target1.style.color = "green";
        target1.style.fontSize = "1.5em";
        target1.style.fontWeight = "Bold";
        target1.style.marginBottom = "-20px";
        target1.style.marginTop = "20px";
    }

    document.querySelector('div[name="firstBoolStructure"]').appendChild(target1)

    const feedbackContainer = document.querySelector('div[name="firstBoolStructure"]');
    if (feedbackContainer) {
        feedbackContainer.innerHTML = '';
        feedbackContainer.appendChild(target1);
    }

    const correctCheckboxQ2 = ["desert", "plains"];
    let checkedBoxQ2 = document.querySelectorAll('input[name="village"]:checked');

    let count = 0;

    for (let i of checkedBoxQ2) {
        for (let correct of correctCheckboxQ2) {
            if (i.value === correct) {
                count += 1;
            }
        }
    }

    let target2 = document.createElement("p");
    target2.textContent = "You have " + count + "/2 correct!";
    target2.style.color = "red";
    target2.style.fontSize = "1.5em";
    target2.style.fontWeight = "Bold";
    target2.style.marginBottom = "-20px";
    target2.style.marginTop = "20px";

    let container = document.querySelector('div[name="SecondStructureQ"]');
    if (container) {
        container.innerHTML = "";
        container.appendChild(target2);
    }


    let userQ3Input = document.querySelector('#quantity')
    let target3 = document.createElement("p")

    if (userQ3Input.value === "4") {
        target3.textContent = "Correct! There are only 4 nether strucutres!"
        target3.style.color = "green";
        target3.style.fontSize = "1.5em";
        target3.style.fontWeight = "Bold";
        target3.style.marginBottom = "-20px";
        target3.style.marginTop = "20px";
    } else {
        target3.textContent = "Incorrect :("
        target3.style.color = "red";
        target3.style.fontSize = "1.5em";
        target3.style.fontWeight = "Bold";
        target3.style.marginBottom = "-20px";
        target3.style.marginTop = "20px";
    }

    let cont = document.querySelector('div[name="sec4Q3"]');
    if (cont) {
        cont.innerHTML = "";
        cont.appendChild(target3);
    }

    let userQ4Input = document.querySelector('#end');
    let target4 = document.createElement("p");

    if (userQ4Input.value.toLowerCase().trim() === "stronghold") {
        target4.textContent = "Correct!";
        target4.style.color = "green";
        target4.style.fontSize = "1.5em";
        target4.style.fontWeight = "Bold";
        target4.style.marginBottom = "-20px";
        target4.style.marginTop = "20px";
    } else {
        target4.textContent = "Incorrect";
        target4.style.color = "red";
        target4.style.fontSize = "1.5em";
        target4.style.fontWeight = "Bold";
        target4.style.marginBottom = "-20px";
        target4.style.marginTop = "20px";
    }

    let erase = document.querySelector('div[name="Sec4Q4"]');
    if (erase) {
        erase.innerHTML = "";
        erase.appendChild(target4);
    }



    // Background changes are acceptable when submitting the final answer
    const quizBox = document.getElementById("StructrueQuiz");
    quizBox.classList.remove("correct", "wrong");


    const selected1 = document.querySelector("input[name='netherStructure']:checked");
    const q1Correct = selected1 && selected1.value === "fortress";

    const correctCheckboxes = ["desert", "plains"];
    const selectedCheckboxes = document.querySelectorAll("input[name='village']:checked");


    let correctCount = 0;
    selectedCheckboxes.forEach((box) => {
        if (correctCheckboxes.includes(box.value))
            correctCount++;
    });

    const q2Correct = correctCount === 2;

    const inputQ3 = document.getElementById("quantity");
    const q3Correct = inputQ3.value === "4";

    const inputQ4 = document.getElementById("end");
    const q4Correct = inputQ4.value.toLowerCase().trim() === "stronghold";


    if (q1Correct && q2Correct && q3Correct && q4Correct) {
        quizBox.classList.add("correct");

    } else {
        quizBox.classList.add("wrong");

    }

    // Add calculation
    let totalScore = 0;
    if (q1Correct) totalScore++;
    if (q2Correct) totalScore++;
    if (q3Correct) totalScore++;
    if (q4Correct) totalScore++;


    let scoreMessage = document.createElement("p");
    scoreMessage.textContent = "👍Your total score is: " + totalScore + "/4";
    scoreMessage.style.fontWeight = "bold";
    scoreMessage.style.fontSize = "1.25em";
    scoreMessage.style.color = totalScore === 4 ? "green" : "red";


    let scoreContainer = document.querySelector("#structure-Result");
    scoreContainer.appendChild(scoreMessage);



}



















//Yaya code

document.getElementById("submitBtn").addEventListener("click", function () {
    const answers = {
        q1: "B",
        q2: "C",
        q3: "A",
        q4: "False",
        q5: "True"
    };

    let allCorrect = true;
    let scoreYaya = 0;

    for (let i = 1; i <= 5; i++) {
        const radioYaya = document.getElementsByName("q" + i);
        let selected = null;

        for (let radio of radioYaya) {
            if (radio.checked) {
                selected = radio.value;
                break;
            }
        }

        const resultFeedback = document.getElementById("result" + i);
        if (selected === null) {
            resultFeedback.innerHTML = "❗No answer";
            resultFeedback.className = "tool-Result incorrect";
            allCorrect = false;
        } else if (selected === answers["q" + i]) {
            resultFeedback.innerHTML = "✅ Correct";
            resultFeedback.className = "tool-Result correct";
            scoreYaya++;
        } else {
            resultFeedback.innerHTML = `❌ Wrong! The answer is：${answers["q" + i]}`;
            resultFeedback.className = "tool-Result incorrect";
            allCorrect = false;
        }
    }
    document.getElementById("showSMscore").textContent = `👍You got ${scoreYaya} out of 5 correct!`
    // Background changes are acceptable when submitting the final answer
    const quizBox = document.getElementById("SQQuiz");
    quizBox.classList.remove("correct", "wrong");
    if (allCorrect) {
        quizBox.classList.add("correct");
    } else {
        quizBox.classList.add("wrong");
    }

});

























// catrin java script 

function processLevel1(event) {

    event.preventDefault()

    let animalScore = 0; // initialise a score of zero for the ANIMAL section

    // Don't allow users to submit if a question is unanswered
    //find place where score is returned
    const textOutput = document.getElementById("animalScorePlace");

    const animalContainer = document.getElementById("AQuiz");
    //make text content blank
    textOutput.textContent = "";

    // 1. Textbox (animal not spawning)
    //find input
    const spawnResponse = document.getElementById('spawner').value.trim();
    if (spawnResponse === "") {
        //if response is blank return please answer all questions before submission
        textOutput.textContent = "❌Please answer all questions before submitting.";
        textOutput.style.color = "red";
        textOutput.style.fontSize = "1.8em";
        animalContainer.style.backgroundColor = "#f8d7da";
        animalContainer.style.borderColor = '#F56337';
        animalContainer.style.outlineColor = '#F01A00';
        return;
    }

    // 2. Checkboxes (breeding animals)
    //find breeding input
    const breedingSelected = document.querySelectorAll('input[name="breeding"]:checked');
    if (breedingSelected.length === 0) {
        //if length of submission is 0 create alert
        scoreOutput.textContent = "❌Please answer all questions before submitting.";
        scoreOutput.style.color = "red";
        textOutput.style.fontSize = "1.8em";
        animalContainer.style.backgroundColor = "#f8d7da";
        animalContainer.style.borderColor = '#F56337';
        animalContainer.style.outlineColor = '#F01A00';
        return;
    }

    // 3. Radio button (eggChance)
    //find input
    const eggChanceSelected = document.querySelector('input[name="eggChance"]:checked');
    if (!eggChanceSelected) {
        //if eggChance is not selected print alert
        scoreOutput.textContent = "❌Please answer all questions before submitting.";
        scoreOutput.style.color = "red";
        textOutput.style.fontSize = "1.8em";
        animalContainer.style.backgroundColor = "#f8d7da";
        animalContainer.style.borderColor = '#F56337';
        animalContainer.style.outlineColor = '#F01A00';
        return;
    }

    // 4. Radio button (catPatterns)
    const catPatternSelected = document.querySelector('input[name="catPatterns"]:checked');
    if (!catPatternSelected) {
        //if cat pattern is not selected print alert
        scoreOutput.textContent = "❌Please answer all questions before submitting.";
        scoreOutput.style.color = "red";
        textOutput.style.fontSize = "1.8em";
        animalContainer.style.backgroundColor = "#f8d7da";
        animalContainer.style.borderColor = '#F56337';
        animalContainer.style.outlineColor = '#F01A00';
        return;
    }

    // 5. Dropdown (meat)
    const meatResponse = document.getElementById("meat").value;
    if (!meatResponse) {
        //if meat is not selected print alert
        scoreOutput.textContent = "❌Please answer all questions before submitting.";
        scoreOutput.style.color = "red";
        textOutput.style.fontSize = "1.8em";
        animalContainer.style.backgroundColor = "#f8d7da";
        animalContainer.style.borderColor = '#F56337';
        animalContainer.style.outlineColor = '#F01A00';
        return;
    }


    //what animal can't spawn naturally? (textbox JS)
    //get user input
    let inputSpawner = document.getElementById('spawner');
    let spawnAnswer = inputSpawner.value;
    //define correct answer
    let correctSpawn = "mule";
    //if input is same as correct answer
    if (spawnAnswer.trim().toLowerCase() === correctSpawn) {
        document.getElementById("spawnFeedback").textContent = 'Correct, dont you just wish we could have Mules spawning everywhere! ';
        spawnFeedback.classList.remove("wrong");
        spawnFeedback.classList.add("correct");
        animalScore++;
    } else {
        // The answer is incorrect
        document.getElementById("spawnFeedback").textContent = 'Incorrect, the correct answer is' + ' ' + correctSpawn;
        spawnFeedback.classList.remove("correct");
        spawnFeedback.classList.add("wrong");
        inputSpawner.value = 'mule';
    }

    //what animals can be bred using wheat? (checkbox JS)
    //create an array of correct answers
    let correctBreeding = ["Sheep", "Cow"]

    //find user input (the checked checkbox answers) and assign to variable selectedBreeding
    //create an array from input
    let selectedBreeding = Array.from(document.querySelectorAll('input[name="breeding"]:checked'))
        .map(checkbox => checkbox.value);

    //identify an empty paragraph to put in feedback and assign to variable breeding response
    let breedingFeedback = document.querySelector("p#breedingFeedback");

    //an input is == to a correct answer, when the array is the same length and it includes the correct animals
    let allCorrect = selectedBreeding.length === correctBreeding.length &&
        selectedBreeding.every(animal => correctBreeding.includes(animal));

    //if user input is correct or incorrect add suitable text.
    if (allCorrect) {
        breedingFeedback.textContent = "Correct! These two animals love some tasty wheat.";
        breedingFeedback.classList.remove("wrong");
        breedingFeedback.classList.add("correct");
        animalScore++;
    } else {
        breedingFeedback.textContent = "Incorrect. Its sheep and cows that can be bred using wheat.";
        breedingFeedback.classList.remove("correct");
        breedingFeedback.classList.add("wrong");
    }


    //What is the probability of hatching a chicken (radio button)

    //gather user input through name : eggChance - what answers have been checked
    let selectedProbability = document.querySelector('input[name="eggChance"]:checked');
    //locate empty paragraph for feedback
    let probabilityFeedback = document.getElementById('probabilityFeedback');


    // assign the correct answer (1/8)
    let probabilityAnswer = "1/8";

    //create a loop to correct answer
    if (selectedProbability) {
        if (selectedProbability.value === probabilityAnswer) { //if user input is == to answer; give positive message
            probabilityFeedback.textContent = "Correct! Wishing you luck on your next egg throw.";
            probabilityFeedback.classList.remove("wrong");
            probabilityFeedback.classList.add("correct");
            animalScore++;
        } else { //if not provide feedback
            probabilityFeedback.textContent = "Incorrect! The correct answer is 1/8.";
            probabilityFeedback.classList.remove("correct");
            probabilityFeedback.classList.add("wrong")
        }

    }

    //How many patterns do minecraft cats have? (radio button)

    //gather user input through name : cattPatterns - what answers have been checked
    let selectedPatternNumber = document.querySelector('input[name="catPatterns"]:checked');
    //locate empty paragraph for feedback
    let patternFeedback = document.getElementById('patternFeedback');

    // assign the correct answer (11)
    let patternAnswer = "11";

    //create a loop to correct answer
    if (selectedPatternNumber) {
        if (selectedPatternNumber.value === patternAnswer) { //if user input is == to answer; give positive message
            patternFeedback.textContent = "Correct! So many amazing pattern options.";
            patternFeedback.classList.remove("wrong");
            patternFeedback.classList.add("correct");
            animalScore++;
        } else { //if not provide feedback
            patternFeedback.textContent = "Incorrect! The correct answer is 11 options.";
            patternFeedback.classList.remove("correct");
            patternFeedback.classList.add("wrong");
        }
    }



    //What meat is best for hunger restoration ?
    let meatInput = document.getElementById("meat");
    let meatFeedback = document.getElementById("meatFeedback");
    let correctMeat = "S"; // Steak

    if (meatInput.value === correctMeat) {
        meatFeedback.textContent = "Correct! Get farming some cows because steak is the best meat for hunger restoration.";
        meatFeedback.classList.remove("wrong");
        meatFeedback.classList.add("correct");
        animalScore++;
    } else {
        meatFeedback.textContent = "Incorrect. Steak is the best meat for hunger restoration.";
        meatFeedback.classList.remove("correct");
        meatFeedback.classList.add("wrong");
    }


    let animalScorePlace = document.getElementById('animalScorePlace') //find place to record score in html
    // Show a congratulations gif if score is greater than or equal too 5
    if (animalScore >= 5) {
        document.getElementById("goodjob").style.display = "flex"; //make gif visibile
        document.getElementById("badjob").style.display = "none"; //make bad gif invisible
        animalScorePlace.textContent = "👍You scored " + animalScore + "out of 5! Congratulations on being a minecraft expert"; //append congratulatory text content
        animalScorePlace.classList.remove("wrong");
        animalScorePlace.classList.add("correct");
    } else { //If score is below 5 show a sad gif
        document.getElementById("badjob").style.display = "flex"; //make bad gif visible
        document.getElementById("goodjob").style.display = "none"; //make good gif invisible
        animalScorePlace.textContent = "👍You scored " + animalScore + "out of 5, better go study some minecraft..."; //append negative text content
        animalScorePlace.classList.remove("wrong");
        animalScorePlace.classList.add("correct");
    }


    let resultContainer = document.getElementById("AQuiz");
    if (animalScore >= 5) {
        resultContainer.style.backgroundColor = "#d4edda";
    } else {

        resultContainer.style.backgroundColor = "#f8d7da";
    }

}







// add for section 123's radio box select question
document.querySelectorAll('input[type="radio"]').forEach(input => {
    input.addEventListener('change', function () {
        // Find all the options for the same question
        let options = this.closest('.toolChoose').querySelectorAll('.toolOptions');
        // clear the selected styles of all options
        options.forEach(opt => opt.classList.remove('selected'));
        // add styles for the selected box 
        this.closest('.toolOptions').classList.add('selected');
    });
});

// （checkbox）
document.querySelectorAll('input[type="checkbox"]').forEach(input => {
    input.addEventListener('change', function () {
        if (this.checked) {
            this.closest('.toolOptions').classList.add('selected');
        } else {
            this.closest('.toolOptions').classList.remove('selected');
        }
    });


});