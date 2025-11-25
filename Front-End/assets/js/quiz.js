const quizData = {
    "api-rest": [
        {
            question: "What does REST stand for?",
            options: ["Representational State Transfer", "Remote Execution State Transfer", "Real State Transfer", "Rapid Execution Service Tool"],
            correct: 0
        },
        {
            question: "Which HTTP method is used to create a new resource?",
            options: ["GET", "PUT", "POST", "DELETE"],
            correct: 2
        },
        {
            question: "Which status code indicates a successful request?",
            options: ["200", "404", "500", "301"],
            correct: 0
        },
        {
            question: "What is the purpose of the PUT method?",
            options: ["To retrieve data", "To create a new resource", "To update an existing resource", "To delete a resource"],
            correct: 2
        }
    ],
    "js-dom": [
        {
            question: "What is the DOM?",
            options: ["Document Object Model", "Data Object Mode", "Document Oriented Model", "Digital Ordinance Model"],
            correct: 0
        },
        {
            question: "Which object represents the browser window?",
            options: ["document", "window", "screen", "navigator"],
            correct: 1
        },
        {
            question: "How do you select an element by its ID?",
            options: ["document.querySelector()", "document.getElementById()", "document.getElementsByClassName()", "All of the above"],
            correct: 1
        },
        {
            question: "What does BOM stand for?",
            options: ["Browser Object Model", "Basic Object Model", "Binary Object Model", "Browser Oriented Model"],
            correct: 0
        }
    ],
    "java-oop": [
        {
            question: "Which of these is NOT a pillar of OOP?",
            options: ["Encapsulation", "Polymorphism", "Compilation", "Inheritance"],
            correct: 2
        },
        {
            question: "What is a Class in Java?",
            options: ["A blueprint for creating objects", "A built-in data type", "A function", "A variable"],
            correct: 0
        },
        {
            question: "Which keyword is used to inherit a class?",
            options: ["implements", "extends", "inherits", "super"],
            correct: 1
        },
        {
            question: "What is Polymorphism?",
            options: ["Hiding data", "Multiple forms", "Creating copies", "Linking objects"],
            correct: 1
        }
    ],
    "aws": [
        {
            question: "Which service is best for auto-scaling virtual servers?",
            options: ["S3", "EC2 Auto Scaling", "RDS", "Lambda"],
            correct: 1
        },
        {
            question: "What does ELB stand for?",
            options: ["Elastic Load Balancer", "Extra Large Bucket", "Elastic Lambda Bridge", "External Link Base"],
            correct: 0
        },
        {
            question: "Which scaling type involves adding more instances?",
            options: ["Vertical Scaling", "Horizontal Scaling", "Diagonal Scaling", "Linear Scaling"],
            correct: 1
        },
        {
            question: "What is the main benefit of Auto Scaling?",
            options: ["Cheaper storage", "Better availability and fault tolerance", "Faster database queries", "Simpler code"],
            correct: 1
        }
    ]
};

document.addEventListener('DOMContentLoaded', () => {
    const topicSelection = document.getElementById('topic-selection');
    const quizInterface = document.getElementById('quiz-interface');
    const quizResults = document.getElementById('quiz-results');

    // Elements
    const topicTitle = document.getElementById('quiz-topic-title');
    const questionText = document.getElementById('question-text');
    const optionsContainer = document.getElementById('options-container');
    const nextBtn = document.getElementById('next-btn');
    const scoreDisplay = document.getElementById('score-display');
    const finalScore = document.getElementById('final-score');

    let currentQuestions = [];
    let currentQuestionIndex = 0;
    let score = 0;

    // Topic Selection
    document.querySelectorAll('.btn-topic').forEach(btn => {
        btn.addEventListener('click', () => {
            const topic = btn.getAttribute('data-topic');
            startQuiz(topic);
        });
    });

    function startQuiz(topic) {
        currentQuestions = quizData[topic];
        currentQuestionIndex = 0;
        score = 0;

        topicTitle.textContent = topic.toUpperCase().replace('-', ' ');
        scoreDisplay.textContent = `Score: ${score}`;

        topicSelection.classList.add('hidden');
        quizInterface.classList.remove('hidden');

        loadQuestion();
    }

    function loadQuestion() {
        const question = currentQuestions[currentQuestionIndex];
        questionText.textContent = question.question;
        optionsContainer.innerHTML = '';
        nextBtn.classList.add('hidden');

        question.options.forEach((option, index) => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.textContent = option;
            btn.addEventListener('click', () => selectOption(index, question.correct));
            optionsContainer.appendChild(btn);
        });
    }

    function selectOption(selectedIndex, correctIndex) {
        const buttons = optionsContainer.querySelectorAll('.option-btn');
        buttons.forEach((btn, index) => {
            btn.disabled = true; // Disable all buttons
            if (index === correctIndex) {
                btn.classList.add('correct');
            } else if (index === selectedIndex) {
                btn.classList.add('wrong');
            }
        });

        if (selectedIndex === correctIndex) {
            score++;
            scoreDisplay.textContent = `Score: ${score}`;
        }

        nextBtn.classList.remove('hidden');
    }

    nextBtn.addEventListener('click', () => {
        currentQuestionIndex++;
        if (currentQuestionIndex < currentQuestions.length) {
            loadQuestion();
        } else {
            showResults();
        }
    });

    function showResults() {
        quizInterface.classList.add('hidden');
        quizResults.classList.remove('hidden');
        finalScore.textContent = `${score} / ${currentQuestions.length}`;
    }
});

