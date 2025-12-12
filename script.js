// Test data - provided questions
const questions = [
  {
    id: 1,
    question: "Which option best defines SaaS?",
    options: [
      "An application that runs via the Internet",
      "An application that is installed on the physical computer",
      "An application provided by Microsoft",
      "A hybrid of web and local apps where applications are provided by a vendor",
    ],
    answer: 0,
  },
  {
    id: 2,
    question:
      "Which three statements are true about cellular phones? (Choose three)",
    options: [
      "Browsing the Internet requires a data plan.",
      "Receiving and making calls are free.",
      "All carrier plans include text messaging.",
      "The phone cannot send or receive calls without a carrier.",
      "Carrier plans do not guarantee you will have reception from any location.",
      "Generally, cellular phones have clearer reception than hardwired phones.",
    ],
    answer: [0, 3, 4],
  },
  {
    id: 3,
    question:
      "What component in most cellular-enabled tablets and smartphones contains the device's telephone number and identifies the device to its carrier?",
    options: ["SIM card", "Data plan", "Hard drive", "Flash drive"],
    answer: 0,
  },
  {
    id: 4,
    question:
      "What are at least two types of cell phone networks available today?",
    options: ["USB", "3G", "LTE/4G LTE", "Ethernet"],
    answer: [1, 2],
  },
  {
    id: 5,
    question:
      "Which of the following networks will allow you to connect your cellular-enabled tablet without incurring additional data costs?",
    options: [
      "Local carrier network",
      "Public wireless network",
      "Roaming network",
    ],
    answer: 1,
  },
  {
    id: 6,
    question: "What is a limitation of a tablet compared to a laptop computer?",
    options: [
      "Cannot access email",
      "Cannot make video calls",
      "Cannot install some applications on a tablet",
      "Cannot edit documents",
    ],
    answer: 2,
  },
  {
    id: 7,
    question:
      "Which two of the following businesses would benefit most from using Wi-Fi-only tablets rather than spending the extra money for cellular-enabled tablets? (Choose two)",
    options: [
      "Clothing store",
      "Carpet-cleaning business",
      "Real estate agent",
      "Flower-delivery service",
      "Small restaurant",
    ],
    answer: [0, 4],
  },
  {
    id: 8,
    question:
      "You are thinking about upgrading to a new cell phone and selling your old one. What are two things you should consider before selling your cell phone? (Choose two)",
    options: [
      "Don't delete anything on the memory card if there is one",
      "Remove the SIM card if applicable",
      "Perform a factory reset of the device",
      "Leave all of your personal information on the device",
    ],
    answer: [1, 2],
  },
  {
    id: 9,
    question:
      "Which three activities could you avoid on a cellular-enabled tablet in order to prevent using too much data? (Choose three)",
    options: [
      "Listen to a local copy of an audio book",
      "Stay logged in to Facebook even when not using it",
      "Edit a PowerPoint slide presentation",
      "Upload several lengthy HD videos",
      "Watch streaming movies",
    ],
    answer: [1, 3, 4],
  },
  {
    id: 10,
    question:
      "A smart phone can connect to the Internet using which three methods? (Choose three)",
    options: [
      "Wi-Fi",
      "Mobile app",
      "Mobile hotspot",
      "Data plan from a cellular carrier",
    ],
    answer: [0, 2, 3],
  },
  {
    id: 11,
    question:
      "You are buying a new cell phone but are comparing some models to see what will work best for you. What are two things you can do with a smartphone that you cannot do with a basic cellular phone? (Choose two)",
    options: [
      "Browse the Internet similarly to a computer",
      "Edit a document",
      "Send/receive text messages",
      "Access voicemail",
    ],
    answer: [0, 1],
  },
  {
    id: 12,
    question:
      "Which three elements should you include when leaving a business voicemail message? (Choose three)",
    options: [
      "A brief explanation of why you called",
      "The date and time you called",
      "Your call-back telephone number",
      "Your return email address",
      "Your name",
    ],
    answer: [0, 2, 4],
  },
  {
    id: 13,
    question:
      "Which three situations would be best for using Skype with video? (Choose three)",
    options: [
      "Coordinating with a group of people where to meet for lunch",
      "Interviewing for a job",
      "Demonstrating how to change the settings on a smartwatch",
      "Meeting team members who live in another country",
    ],
    answer: [1, 2, 3],
  },
  {
    id: 14,
    question:
      "Which three options are common ways to receive notifications on a smartphone? (Choose three)",
    options: ["Fax", "Vibration", "Sound", "Flashing screen or light"],
    answer: [1, 2, 3],
  },
  {
    id: 15,
    question:
      "You notice that your computer is full of old files and programs that you no longer need, and you want to clear up memory on your laptop. Which hardware component will have more storage after you delete a file?",
    options: [
      "DVD Drive",
      "Read Only Memory (ROM)",
      "Hard Drive",
      "Random Access Memory (RAM)",
    ],
    answer: 2,
  },
  {
    id: 16,
    question: "Which of the following files requires the most storage space?",
    options: ["Videos", "Photos", "Spreadsheets", "Text documents"],
    answer: 0,
  },
  {
    id: 17,
    question:
      "Which cable will allow you to connect a new LED television to your laptop computer?",
    options: ["HDMI", "Parallel", "Ethernet", "X.25"],
    answer: 0,
  },
  {
    id: 18,
    question:
      "Which three ways allow you to connect a keyboard to a computing device? (Choose three)",
    options: [
      "HDMI port",
      "USB",
      "Keyboard port",
      "VGA port",
      "Bluetooth",
      "Ethernet port",
    ],
    answer: [1, 2, 4],
  },
  {
    id: 19,
    question:
      "Which two connections are made using an Ethernet port on a laptop? (Choose two)",
    options: [
      "Connect to a printer",
      "Connect to a camera",
      "Connect to another computer",
      "Connect to a switch",
    ],
    answer: [2, 3],
  },
  {
    id: 20,
    question:
      "Which two components require drivers that occasionally need updating? (Choose two)",
    options: [
      "Power Supply",
      "Read Only Memory (ROM)",
      "Pointing Device",
      "Display",
    ],
    answer: [2, 3],
  },
  {
    id: 21,
    question:
      "Which two popular operating systems are Open Source operating systems? (Choose two)",
    options: ["Windows", "iOS", "Android", "Linux"],
    answer: [2, 3],
  },
  {
    id: 22,
    question:
      "What are two advantages of using a Wi-Fi network instead of a cellular network? (Choose two)",
    options: [
      "Costs less money to transfer data",
      "Has greater mobility",
      "Speed is faster",
      "Accessible from more places",
    ],
    answer: [0, 2],
  },
  {
    id: 23,
    question: "In what situation do you need an ISP?",
    options: [
      "When you need a data plan for your smartphone",
      "When connecting your home Wi-Fi to the Internet",
      "When connecting your cellular-enabled tablet to the Internet",
      "When making calls from a cellular phone",
    ],
    answer: 1,
  },
  {
    id: 24,
    question:
      "A friend accidentally deletes all of your favorite photos from your computer hard drive. What should you do?",
    options: [
      "Reformat your hard drive",
      "Restore from backup",
      "Create new photos",
      "Backup your computer",
    ],
    answer: 1,
  },
  {
    id: 25,
    question:
      "As you store personal data, it is important to keep backups available for recovery. What are two disadvantages of storing backups only on a local computer? (Choose two)",
    options: [
      "Backups are not accessible if traveling without the computer.",
      "Restoring files from a local computer is slower.",
      "Files are accessible from anywhere.",
      "If the computer is lost, stolen, or damaged, the files may be inaccessible.",
    ],
    answer: [0, 3],
  },
  {
    id: 26,
    question:
      "Which backup strategy provides the fastest creation of backups but the slowest recovery?",
    options: ["System State", "Incremental", "Full", "Differential"],
    answer: 1,
  },
  {
    id: 27,
    question:
      "What two statements are true about using external hard drives to store backups? (Choose two)",
    options: [
      "External hard drives are only useful for small amounts of data.",
      "External hard drives must be connected to the computer for each scheduled backup.",
      "Transferring data to an external hard drive is generally faster than transferring to a cloud service.",
      "Transferring data to an external hard drive is generally slower than transferring to a cloud service.",
    ],
    answer: [1, 2],
  },
  {
    id: 28,
    question: "Which online cloud storage option is provided by Microsoft?",
    options: ["OneDrive", "Dropbox", "Google Drive", "iCloud"],
    answer: 0,
  },
  {
    id: 29,
    question: "Which of the following would be the strongest password?",
    options: ["Plea$ed2Be", "1234ABCD", "Love-U", "pa$$w0rd"],
    answer: 0,
  },
  {
    id: 30,
    question: "In computing, which option best describes a Trojan?",
    options: [
      "Replicates itself to spread to other computers",
      "Malicious software that appears to be harmless or good",
      "Adware",
      "Collects personal information",
    ],
    answer: 1,
  },
  {
    id: 31,
    question: "What is a browser cookie?",
    options: [
      "Text file a website puts on your computer",
      "Type of virus",
      "Spyware",
      "A program that feeds your computer",
    ],
    answer: 0,
  },
  {
    id: 32,
    question:
      "How often should you log out of a social media account, like Facebook?",
    options: [
      "Each night",
      "Weekly",
      "Anytime you're not using it",
      "Never, if not required",
    ],
    answer: 2,
  },
  {
    id: 33,
    question:
      "You want to make a purchase online. What identifier indicates that the connection is secure for transmitting credit card information to the website?",
    options: [
      'The website\'s URL begins with "https"',
      "The website uses PayPal",
      'The website domain is ".biz"',
      'The website domain is ".com"',
    ],
    answer: 0,
  },
  {
    id: 34,
    question:
      'Which technology provides a "tunnel" through the Internet so you can securely connect from home to your office?',
    options: [
      "Wi-Fi",
      "Local Area Network (LAN)",
      "Virtual Private Network (VPN)",
      "Cellular",
    ],
    answer: 2,
  },
  {
    id: 35,
    question:
      "Your computing device supports several Wi-Fi encryption standards. Which of these Wi-Fi standards is the most secure?",
    options: ["WPA", "WPA2", "TKIP", "WEP"],
    answer: 1,
  },
  {
    id: 36,
    question:
      "Which of the following options can affect your Internet speed? (Choose three)",
    options: [
      "Hardware on your computer",
      "Width of your cable",
      "Router connections",
      "The subscription purchased from your Internet provider",
      "Brand of operating system",
    ],
    answer: [0, 2, 3],
  },
  {
    id: 37,
    question:
      "What is the default folder for files downloaded from the Internet?",
    options: ["Documents", "Users", "Pictures", "Downloads", "Temporary"],
    answer: 3,
  },
  {
    id: 38,
    question:
      "Which two apps can restore an iPhone, iPad, or iPod Touch from a backup? (Choose two)",
    options: ["iTunes", "OneDrive", "iCloud", "Backup/Restore", "Dropbox"],
    answer: [0, 2],
  },
  {
    id: 39,
    question:
      "You have a Windows 10 computer and are creating files in Microsoft Office. How can you put them in your OneDrive online storage?",
    options: [
      "Drag each file into your Google Drive",
      "Open a web browser and log in to Dropbox",
      "Save the files in your local OneDrive folder",
      "Place each file in your OneNote notebook",
    ],
    answer: 2,
  },
  {
    id: 40,
    question:
      "What are three common characteristics of a phishing website? (Choose three)",
    options: [
      "Has links connecting to legitimate websites",
      "Presents fake news",
      "Uses genuine-looking images",
      "Attempt to collect personal or financial information",
      "Uses authentic logos from a well-known company",
    ],
    answer: [2, 3, 4],
  },
  {
    id: 41,
    question:
      "Which options are two activities you should avoid when using a public Wi-Fi network? (Choose two)",
    options: [
      "Browsing the news",
      "Making an online purchase",
      "Watching a YouTube video",
      "Posting to your Facebook timeline",
      "Checking your bank account",
    ],
    answer: [1, 4],
  },
  {
    id: 42,
    question:
      "Which of the following are advantages of using a zip file? (Choose two)",
    options: [
      "Zipping a file prevents the file from being unintentionally corrupted.",
      "Zip files can be transferred to other computers more quickly.",
      "Zip files are smaller, so they take up less hard drive space.",
      "Zip files prevent anyone without the password from accessing them.",
    ],
    answer: [1, 2],
  },
  {
    id: 43,
    question:
      "When you copy a file, it will remain on your clipboard until it's overwritten by another copied file. (Yes/No)",
    options: ["Yes", "No"],
    answer: 0,
  },
  {
    id: 44,
    question:
      "You can only have one item copied to your clipboard at a time. (Yes/No)",
    options: ["Yes", "No"],
    answer: 1,
  },
  {
    id: 45,
    question:
      "Copying and pasting a file deletes the file from the original location and places it in the new location. (Yes/No)",
    options: ["Yes", "No"],
    answer: 1,
  },
  {
    id: 46,
    question:
      "To edit permissions for a specific user in a .docx file, first __.",
    options: [
      "Right-click the file",
      "Open the file in Word and choose File > Info",
      "Press Ctrl+P",
      "Share the file via email",
    ],
    answer: 0,
  },
  {
    id: 47,
    question:
      "Click the file. Navigate to the __ tab and select Edit to allow or deny permissions for any given user.",
    options: ["Home", "Insert", "Security", "Review"],
    answer: 2,
  },
  {
    id: 48,
    question:
      "Which of the following is a way to close a program that is not responding without using CTRL+ALT+DELETE?",
    options: [
      "Choosing End Task from the Security tab in the right-click menu",
      "Using the End Task feature in the Task Manager",
      "Pressing CTRL+F5 on your keyboard",
      "Pressing and holding ESC on your keyboard for 10 seconds",
    ],
    answer: 1,
  },
];

// Application state
let currentQuestionIndex = 0;
let userAnswers = new Array(questions.length).fill(null);
let userScores = new Array(questions.length).fill(null); // Store whether answer is correct (true/false)
let testStarted = false;
let startTime = null;
let timerInterval = null;
let showAnswers = false;
let isAnswerChecked = false; // Track if current question answer is checked

// DOM elements
const questionContainer = document.getElementById("questionContainer");
const questionList = document.getElementById("questionList");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const submitBtn = document.getElementById("submitBtn");
const checkAnswerBtn = document.getElementById("checkAnswerBtn");
const showAnswerBtn = document.getElementById("showAnswerBtn");
const nextAfterCheckBtn = document.getElementById("nextAfterCheck");
const progressBar = document.getElementById("progressBar");
const currentQuestionEl = document.getElementById("currentQuestion");
const totalQuestionsEl = document.getElementById("totalQuestions");
const scoreEl = document.getElementById("score");
const currentScoreEl = document.getElementById("currentScore");
const maxScoreEl = document.getElementById("maxScore");
const timerEl = document.getElementById("timer");
const resultsContainer = document.getElementById("resultsContainer");
const finalScoreEl = document.getElementById("finalScore");
const percentageEl = document.getElementById("percentage");
const correctCountEl = document.getElementById("correctCount");
const incorrectCountEl = document.getElementById("incorrectCount");
const unansweredCountEl = document.getElementById("unansweredCount");
const timeTakenEl = document.getElementById("timeTaken");
const answersList = document.getElementById("answersList");
const restartBtn = document.getElementById("restartBtn");
const showAnswersBtn = document.getElementById("showAnswersBtn");
const backToTestBtn = document.getElementById("backToTestBtn");
const checkAnswerSection = document.querySelector(".check-answer-section");
const correctTrackerEl = document.getElementById("correctTracker");
const incorrectTrackerEl = document.getElementById("incorrectTracker");
const unansweredTrackerEl = document.getElementById("unansweredTracker");
const scoreProgressEl = document.getElementById("scoreProgress");
const viewResultsBtn = document.getElementById("viewResultsBtn");
const restartQuickBtn = document.getElementById("restartQuickBtn");

// Initialize the application
function init() {
  totalQuestionsEl.textContent = questions.length;
  maxScoreEl.textContent = questions.length * 10;

  // Generate question list
  generateQuestionList();

  // Load the first question
  loadQuestion(currentQuestionIndex);

  // Update progress bar
  updateProgressBar();

  // Start timer
  startTimer();

  // Update score tracker
  updateScoreTracker();

  // Set up event listeners
  prevBtn.addEventListener("click", goToPreviousQuestion);
  nextBtn.addEventListener("click", goToNextQuestion);
  submitBtn.addEventListener("click", submitTest);
  checkAnswerBtn.addEventListener("click", checkCurrentAnswer);
  showAnswerBtn.addEventListener("click", showCorrectAnswer);
  nextAfterCheckBtn.addEventListener("click", goToNextAfterCheck);
  restartBtn.addEventListener("click", restartTest);
  showAnswersBtn.addEventListener("click", toggleAnswers);
  backToTestBtn.addEventListener("click", backToTest);
  viewResultsBtn.addEventListener("click", viewCurrentResults);
  restartQuickBtn.addEventListener("click", restartTest);
}

// Generate question list navigation
function generateQuestionList() {
  questionList.innerHTML = "";

  questions.forEach((question, index) => {
    const questionItem = document.createElement("div");
    questionItem.className = "question-item";
    if (index === currentQuestionIndex) {
      questionItem.classList.add("current");
    }

    // Check if answer is already checked for this question
    if (userScores[index] !== null) {
      if (userScores[index] === true) {
        questionItem.classList.add("answered");
      } else {
        questionItem.classList.add("incorrect-answered");
      }
    }

    questionItem.textContent = index + 1;
    questionItem.addEventListener("click", () => goToQuestion(index));

    questionList.appendChild(questionItem);
  });
}

// Load a specific question
function loadQuestion(index) {
  if (index < 0 || index >= questions.length) return;

  currentQuestionIndex = index;
  const question = questions[index];

  // Hide check answer section
  checkAnswerSection.classList.add("hidden");
  isAnswerChecked = false;

  // Update question number display
  currentQuestionEl.textContent = index + 1;

  // Update question list highlighting
  updateQuestionListHighlight();

  // Build question HTML with checkboxes/radio buttons
  let questionHTML = `
      <div class="question-text">${index + 1}. ${question.question}</div>
      <div class="options-container ${
        Array.isArray(question.answer)
          ? "multiple-selection"
          : "single-selection"
      }">
    `;

  const isMultiple = Array.isArray(question.answer);
  const inputType = isMultiple ? "checkbox" : "radio";
  const inputName = isMultiple ? `question-${index}` : "single-option";

  question.options.forEach((option, optionIndex) => {
    const isSelected =
      userAnswers[index] &&
      (isMultiple
        ? userAnswers[index].includes(optionIndex)
        : userAnswers[index] === optionIndex);

    // Check if this question has been checked and what the result was
    let optionClass = "";
    if (userScores[index] !== null) {
      const isCorrectAnswer = isMultiple
        ? question.answer.includes(optionIndex)
        : question.answer === optionIndex;

      if (isCorrectAnswer) {
        optionClass = "correct";
      } else if (isSelected && !isCorrectAnswer) {
        optionClass = "incorrect";
      }
    }

    questionHTML += `
        <div class="option ${optionClass} ${isSelected ? "selected" : ""}">
          <input type="${inputType}" 
                 name="${inputName}" 
                 value="${optionIndex}" 
                 ${isSelected ? "checked" : ""}
                 id="option-${index}-${optionIndex}">
          <label for="option-${index}-${optionIndex}">
            <span class="option-number">${String.fromCharCode(
              65 + optionIndex
            )}</span>
            ${option}
          </label>
        </div>
      `;
  });

  questionHTML += "</div>";

  questionContainer.innerHTML = questionHTML;

  // Add event listeners to options
  const options = document.querySelectorAll(".option");
  options.forEach((option) => {
    const input = option.querySelector("input");
    option.addEventListener("click", (e) => {
      // Don't trigger if clicking on the input itself (to avoid double toggling)
      if (e.target.tagName !== "INPUT") {
        input.checked = !input.checked;
        selectOption(input.value, input.type === "checkbox");
      }
    });

    // Also listen to input changes
    input.addEventListener("change", () => {
      selectOption(input.value, input.type === "checkbox");
    });
  });

  // Update button states
  updateButtonStates();

  // Update progress bar
  updateProgressBar();

  // Update check answer button state
  const hasAnswer =
    userAnswers[index] !== null &&
    (isMultiple ? userAnswers[index].length > 0 : true);
  checkAnswerBtn.disabled = !hasAnswer;
}

// Select an option (for both single and multiple selection)
function selectOption(optionIndex, isCheckbox) {
  const question = questions[currentQuestionIndex];
  const optionIndexNum = parseInt(optionIndex);

  if (isCheckbox) {
    // For multiple selection questions
    if (!userAnswers[currentQuestionIndex]) {
      userAnswers[currentQuestionIndex] = [];
    }

    const currentSelections = userAnswers[currentQuestionIndex];

    if (currentSelections.includes(optionIndexNum)) {
      // Remove if already selected
      const indexToRemove = currentSelections.indexOf(optionIndexNum);
      currentSelections.splice(indexToRemove, 1);
    } else {
      // Add if not selected
      currentSelections.push(optionIndexNum);
    }

    // Sort to maintain order
    currentSelections.sort((a, b) => a - b);
  } else {
    // For single selection questions
    userAnswers[currentQuestionIndex] = optionIndexNum;
  }

  // Reset score for this question since answer changed
  userScores[currentQuestionIndex] = null;

  // Update the UI without full reload to maintain checkbox state
  updateOptionSelectionUI();

  // Update score tracker
  updateScoreTracker();

  // Enable check answer button if there's an answer
  const hasAnswer =
    userAnswers[currentQuestionIndex] !== null &&
    (isCheckbox ? userAnswers[currentQuestionIndex].length > 0 : true);
  checkAnswerBtn.disabled = !hasAnswer;
}

// Update option selection UI without full reload
function updateOptionSelectionUI() {
  const question = questions[currentQuestionIndex];
  const isMultiple = Array.isArray(question.answer);
  const options = document.querySelectorAll(".option");

  options.forEach((option, index) => {
    const isSelected =
      userAnswers[currentQuestionIndex] &&
      (isMultiple
        ? userAnswers[currentQuestionIndex].includes(index)
        : userAnswers[currentQuestionIndex] === index);

    if (isSelected) {
      option.classList.add("selected");
      option.querySelector("input").checked = true;
    } else {
      option.classList.remove("selected");
      option.querySelector("input").checked = false;
    }

    // Remove any previous correct/incorrect styling since answer changed
    option.classList.remove("correct", "incorrect");
  });

  // Update question list highlighting
  updateQuestionListHighlight();
}

// Check current answer
function checkCurrentAnswer() {
  const question = questions[currentQuestionIndex];
  const userAnswer = userAnswers[currentQuestionIndex];

  if (
    userAnswer === null ||
    (Array.isArray(userAnswer) && userAnswer.length === 0)
  ) {
    alert("Please select an answer before checking.");
    return;
  }

  let isCorrect = false;

  if (Array.isArray(question.answer)) {
    // For multiple answer questions
    if (
      Array.isArray(userAnswer) &&
      userAnswer.length === question.answer.length &&
      userAnswer.every((val, idx) => val === question.answer[idx])
    ) {
      isCorrect = true;
    }
  } else {
    // For single answer questions
    if (userAnswer === question.answer) {
      isCorrect = true;
    }
  }

  // Store the result
  userScores[currentQuestionIndex] = isCorrect;

  // Update UI to show correct/incorrect answers
  const options = document.querySelectorAll(".option");
  const isMultiple = Array.isArray(question.answer);

  options.forEach((option, index) => {
    const input = option.querySelector("input");
    const isCorrectAnswer = isMultiple
      ? question.answer.includes(index)
      : question.answer === index;

    const isUserAnswer = isMultiple
      ? userAnswer.includes(index)
      : userAnswer === index;

    if (isCorrectAnswer) {
      option.classList.add("correct");
    } else if (isUserAnswer && !isCorrectAnswer) {
      option.classList.add("incorrect");
    }
  });

  // Show check answer feedback
  showAnswerFeedback(isCorrect);

  // Update score tracker
  updateScoreTracker();

  // Update question list highlighting
  updateQuestionListHighlight();

  // Disable check answer button after checking
  checkAnswerBtn.disabled = true;
  isAnswerChecked = true;
}

// Show answer feedback
function showAnswerFeedback(isCorrect) {
  const feedbackTitle = checkAnswerSection.querySelector(".feedback-title");
  const feedbackIcon = checkAnswerSection.querySelector(".correct-icon");
  const feedbackText = feedbackTitle.querySelector("span");

  if (isCorrect) {
    feedbackTitle.style.color = "var(--success-color)";
    feedbackIcon.className = "fas fa-check-circle correct-icon";
    feedbackText.textContent = "Your Answer is Correct!";
  } else {
    feedbackTitle.style.color = "var(--danger-color)";
    feedbackIcon.className = "fas fa-times-circle correct-icon";
    feedbackText.textContent = "Your Answer is Incorrect";
  }

  checkAnswerSection.classList.remove("hidden");
}

// Show correct answer without checking
function showCorrectAnswer() {
  const question = questions[currentQuestionIndex];
  const options = document.querySelectorAll(".option");
  const isMultiple = Array.isArray(question.answer);

  options.forEach((option, index) => {
    const isCorrectAnswer = isMultiple
      ? question.answer.includes(index)
      : question.answer === index;

    if (isCorrectAnswer) {
      option.classList.add("correct");
    }
  });

  // Disable inputs after showing answer
  const inputs = document.querySelectorAll(".option input");
  inputs.forEach((input) => {
    input.disabled = true;
  });

  // Disable check answer button
  checkAnswerBtn.disabled = true;
  showAnswerBtn.disabled = true;
}

// Go to next question after checking answer
function goToNextAfterCheck() {
  if (currentQuestionIndex < questions.length - 1) {
    goToNextQuestion();
  } else {
    // If last question, submit test
    submitTest();
  }
}

// Update question list highlighting
function updateQuestionListHighlight() {
  const questionItems = document.querySelectorAll(".question-item");
  questionItems.forEach((item, index) => {
    item.classList.remove("current", "answered", "incorrect-answered");

    if (index === currentQuestionIndex) {
      item.classList.add("current");
    }

    if (userScores[index] === true) {
      item.classList.add("answered");
    } else if (userScores[index] === false) {
      item.classList.add("incorrect-answered");
    } else if (
      userAnswers[index] !== null &&
      ((Array.isArray(userAnswers[index]) && userAnswers[index].length > 0) ||
        (!Array.isArray(userAnswers[index]) && userAnswers[index] >= 0))
    ) {
      // Answered but not checked yet
      item.classList.add("marked");
    }
  });
}

// Update button states
function updateButtonStates() {
  prevBtn.disabled = currentQuestionIndex === 0;
  nextBtn.disabled = currentQuestionIndex === questions.length - 1;

  // Disable show answer button if answer already checked
  const isChecked = userScores[currentQuestionIndex] !== null;
  showAnswerBtn.disabled = isChecked;
}

// Update progress bar
function updateProgressBar() {
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
  progressBar.style.width = `${progress}%`;
}

// Update score tracker
function updateScoreTracker() {
  let correctCount = 0;
  let incorrectCount = 0;
  let unansweredCount = 0;
  let totalScore = 0;

  questions.forEach((question, index) => {
    if (userScores[index] === true) {
      correctCount++;
      totalScore += 10;
    } else if (userScores[index] === false) {
      incorrectCount++;
    } else {
      unansweredCount++;
    }
  });

  // Update tracker elements
  correctTrackerEl.textContent = correctCount;
  incorrectTrackerEl.textContent = incorrectCount;
  unansweredTrackerEl.textContent = unansweredCount;
  currentScoreEl.textContent = totalScore;
  scoreEl.textContent = totalScore;

  // Update score progress bar
  const scoreProgress = (totalScore / (questions.length * 10)) * 100;
  scoreProgressEl.style.width = `${scoreProgress}%`;
}

// Go to previous question
function goToPreviousQuestion() {
  if (currentQuestionIndex > 0) {
    loadQuestion(currentQuestionIndex - 1);
  }
}

// Go to next question
function goToNextQuestion() {
  if (currentQuestionIndex < questions.length - 1) {
    loadQuestion(currentQuestionIndex + 1);
  }
}

// Go to specific question
function goToQuestion(index) {
  if (index >= 0 && index < questions.length) {
    loadQuestion(index);
  }
}

// Start timer
function startTimer() {
  if (!testStarted) {
    testStarted = true;
    startTime = new Date();

    timerInterval = setInterval(() => {
      const now = new Date();
      const diff = now - startTime;

      const minutes = Math.floor(diff / 60000);
      const seconds = Math.floor((diff % 60000) / 1000);

      timerEl.textContent = `${minutes.toString().padStart(2, "0")}:${seconds
        .toString()
        .padStart(2, "0")}`;
    }, 1000);
  }
}

// View current results without submitting
function viewCurrentResults() {
  // Calculate current statistics
  let correctCount = 0;
  let incorrectCount = 0;
  let unansweredCount = 0;
  let totalScore = 0;

  questions.forEach((question, index) => {
    if (userScores[index] === true) {
      correctCount++;
      totalScore += 10;
    } else if (userScores[index] === false) {
      incorrectCount++;
    } else {
      unansweredCount++;
    }
  });

  // Calculate percentage
  const percentage = Math.round((totalScore / (questions.length * 10)) * 100);

  // Update results display
  finalScoreEl.textContent = totalScore;
  percentageEl.textContent = `${percentage}%`;
  correctCountEl.textContent = correctCount;
  incorrectCountEl.textContent = incorrectCount;
  unansweredCountEl.textContent = unansweredCount;
  timeTakenEl.textContent = timerEl.textContent;

  // Update percentage circle
  const scoreCircle = document.querySelector(".score-circle");
  scoreCircle.style.background = `conic-gradient(var(--primary-color) ${percentage}%, #e2e8f0 ${percentage}%)`;

  // Generate answers review
  generateAnswersReview();

  // Hide test container and show results
  document.querySelector(".test-container").classList.add("hidden");
  document.querySelector(".right-panel").classList.add("hidden");
  resultsContainer.classList.remove("hidden");
}

// Submit test
function submitTest() {
  if (
    confirm(
      "Are you sure you want to submit the test? You won't be able to change your answers after submission."
    )
  ) {
    clearInterval(timerInterval);
    showFinalResults();
  }
}

// Show final results
function showFinalResults() {
  // Calculate final score and statistics
  let correctCount = 0;
  let incorrectCount = 0;
  let unansweredCount = 0;
  let totalScore = 0;

  questions.forEach((question, index) => {
    if (userScores[index] === true) {
      correctCount++;
      totalScore += 10;
    } else if (userScores[index] === false) {
      incorrectCount++;
    } else {
      unansweredCount++;

      // Check if there's an answer that wasn't checked
      if (
        userAnswers[index] !== null &&
        (Array.isArray(userAnswers[index])
          ? userAnswers[index].length > 0
          : true)
      ) {
        // Check the answer now
        let isCorrect = false;
        const userAnswer = userAnswers[index];

        if (Array.isArray(question.answer)) {
          if (
            Array.isArray(userAnswer) &&
            userAnswer.length === question.answer.length &&
            userAnswer.every((val, idx) => val === question.answer[idx])
          ) {
            isCorrect = true;
          }
        } else {
          if (userAnswer === question.answer) {
            isCorrect = true;
          }
        }

        if (isCorrect) {
          correctCount++;
          totalScore += 10;
          userScores[index] = true;
        } else {
          incorrectCount++;
          userScores[index] = false;
        }
      } else {
        unansweredCount++;
      }
    }
  });

  // Calculate percentage
  const percentage = Math.round((totalScore / (questions.length * 10)) * 100);

  // Update results display
  finalScoreEl.textContent = totalScore;
  percentageEl.textContent = `${percentage}%`;
  correctCountEl.textContent = correctCount;
  incorrectCountEl.textContent = incorrectCount;
  unansweredCountEl.textContent = unansweredCount;
  timeTakenEl.textContent = timerEl.textContent;

  // Update percentage circle
  const scoreCircle = document.querySelector(".score-circle");
  scoreCircle.style.background = `conic-gradient(var(--primary-color) ${percentage}%, #e2e8f0 ${percentage}%)`;

  // Generate answers review
  generateAnswersReview();

  // Hide test container and show results
  document.querySelector(".test-container").classList.add("hidden");
  document.querySelector(".right-panel").classList.add("hidden");
  resultsContainer.classList.remove("hidden");
}

// Generate answers review
function generateAnswersReview() {
  answersList.innerHTML = "";

  questions.forEach((question, index) => {
    const answerItem = document.createElement("div");
    answerItem.className = "answer-item";

    let status = "";
    let statusClass = "";
    let statusText = "";

    // Check if question was answered
    if (userScores[index] === true) {
      status = "correct";
      statusClass = "correct";
      statusText = "Correct";
    } else if (userScores[index] === false) {
      status = "incorrect";
      statusClass = "incorrect";
      statusText = "Incorrect";
    } else {
      status = "unanswered";
      statusClass = "unanswered";
      statusText = "Unanswered";
    }

    // Build options HTML for review
    let optionsHTML = "";
    question.options.forEach((option, optionIndex) => {
      let optionClass = "";

      // Check if this is the correct answer
      const isCorrectAnswer = Array.isArray(question.answer)
        ? question.answer.includes(optionIndex)
        : question.answer === optionIndex;

      // Check if this was the user's answer
      const isUserAnswer = Array.isArray(userAnswers[index])
        ? userAnswers[index] && userAnswers[index].includes(optionIndex)
        : userAnswers[index] === optionIndex;

      if (isCorrectAnswer && isUserAnswer) {
        optionClass = "correct-answer user-answer";
      } else if (isCorrectAnswer) {
        optionClass = "correct-answer";
      } else if (isUserAnswer) {
        optionClass = "user-incorrect";
      }

      optionsHTML += `
          <div class="answer-option ${optionClass}">
            <strong>${String.fromCharCode(65 + optionIndex)}.</strong> ${option}
            ${isCorrectAnswer ? ' <i class="fas fa-check"></i>' : ""}
            ${
              isUserAnswer && !isCorrectAnswer
                ? ' <i class="fas fa-times"></i>'
                : ""
            }
          </div>
        `;
    });

    answerItem.innerHTML = `
        <div class="answer-question">${index + 1}. ${question.question}</div>
        <div class="answer-status ${statusClass}">${statusText}</div>
        <div class="answer-options">
          ${optionsHTML}
        </div>
      `;

    // Only show incorrect and unanswered questions by default
    if (status === "correct" && !showAnswers) {
      answerItem.style.display = "none";
    }

    answersList.appendChild(answerItem);
  });
}

// Toggle answers visibility
function toggleAnswers() {
  showAnswers = !showAnswers;
  const answerItems = document.querySelectorAll(".answer-item");

  answerItems.forEach((item) => {
    if (showAnswers) {
      item.style.display = "block";
    } else {
      // Hide correct answers
      const statusEl = item.querySelector(".answer-status");
      if (statusEl && statusEl.classList.contains("correct")) {
        item.style.display = "none";
      }
    }
  });

  showAnswersBtn.innerHTML = showAnswers
    ? '<i class="fas fa-eye-slash"></i> Hide Correct Answers'
    : '<i class="fas fa-eye"></i> Show All Answers';
}

// Back to test from results
function backToTest() {
  resultsContainer.classList.add("hidden");
  document.querySelector(".test-container").classList.remove("hidden");
  document.querySelector(".right-panel").classList.remove("hidden");
}

// Restart test
function restartTest() {
  if (
    confirm(
      "Are you sure you want to restart the test? All your answers will be lost."
    )
  ) {
    // Reset state
    currentQuestionIndex = 0;
    userAnswers = new Array(questions.length).fill(null);
    userScores = new Array(questions.length).fill(null);
    testStarted = false;
    showAnswers = false;
    isAnswerChecked = false;

    // Clear timer
    clearInterval(timerInterval);
    timerEl.textContent = "00:00";

    // Reset UI
    scoreEl.textContent = "0";
    currentScoreEl.textContent = "0";
    correctTrackerEl.textContent = "0";
    incorrectTrackerEl.textContent = "0";
    unansweredTrackerEl.textContent = questions.length;
    scoreProgressEl.style.width = "0%";

    document.querySelector(".test-container").classList.remove("hidden");
    document.querySelector(".right-panel").classList.remove("hidden");
    resultsContainer.classList.add("hidden");
    checkAnswerSection.classList.add("hidden");

    // Restart
    init();
  }
}

// Initialize the app when DOM is loaded
document.addEventListener("DOMContentLoaded", init);
