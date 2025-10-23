// Common objects people think about
const commonObjects = [
    "a red apple", "a coffee mug", "a smartphone", "a book", "a pencil",
    "a water bottle", "a pair of glasses", "a watch", "a flower", "a lamp",
    "a computer mouse", "a pair of shoes", "a hat", "a backpack", "a window",
    "a door", "a chair", "a table", "a television", "a remote control"
];

// Psychological patterns for "analysis"
const psychologicalPatterns = [
    "Strong visual cortex activity detected",
    "Prefrontal cortex showing high engagement",
    "Temporal lobe patterns suggest object recognition",
    "Occipital lobe activity consistent with visual processing",
    "Neural oscillations in alpha band detected"
];

let isAnalyzing = false;
let thoughtInput = "";
let startTime = 0;

// DOM Elements
const startCameraBtn = document.getElementById('startCamera');
const webcam = document.getElementById('webcam');
const cameraStatus = document.getElementById('cameraStatus');
const thoughtInputField = document.getElementById('thoughtInput');
const resultsSection = document.getElementById('resultsSection');
const predictionResult = document.getElementById('predictionResult');
const confidenceFill = document.getElementById('confidenceFill');
const confidenceText = document.getElementById('confidenceText');
const resetButton = document.getElementById('resetButton');
const neuralActivity = document.getElementById('neuralActivity');
const ocularFocus = document.getElementById('ocularFocus');
const cognitiveLoad = document.getElementById('cognitiveLoad');

// Initialize the interface
function initializeInterface() {
    startCameraBtn.addEventListener('click', startCamera);
    resetButton.addEventListener('click', resetAnalysis);
    setupThoughtInput();
    updateTechDisplay();
}

// Start camera "neural scan"
async function startCamera() {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        webcam.srcObject = stream;
        cameraStatus.textContent = "🟢 NEURAL SCAN ACTIVE";
        cameraStatus.style.color = "#00ff88";
        startCameraBtn.textContent = "CALIBRATING SENSORS...";
        startCameraBtn.disabled = true;
        
        // Start the "analysis" process
        setTimeout(() => {
            startAnalysis();
        }, 2000);
        
    } catch (error) {
        cameraStatus.textContent = "🔴 CAMERA ACCESS DENIED";
        cameraStatus.style.color = "#ff4444";
        // Simulate camera for demo purposes
        simulateCameraFeed();
    }
}

// Simulate camera for when real camera isn't available
function simulateCameraFeed() {
    cameraStatus.textContent = "🟢 SIMULATED NEURAL SCAN";
    cameraStatus.style.color = "#00ff88";
    startCameraBtn.textContent = "CALIBRATING SENSORS...";
    startCameraBtn.disabled = true;
    
    setTimeout(() => {
        startAnalysis();
    }, 2000);
}

// Start the "thought analysis"
function startAnalysis() {
    isAnalyzing = true;
    startTime = Date.now();
    thoughtInputField.readOnly = false;
    thoughtInputField.placeholder = "Type anything to establish neural baseline patterns...";
    
    // Update tech display with "live data"
    startTechSimulation();
    
    // Show typing instruction after delay
    setTimeout(() => {
        document.querySelector('.typing-analysis').textContent = 
            "Analyzing keystroke dynamics and neural patterns...";
    }, 3000);
}

// Setup thought input listener
function setupThoughtInput() {
    thoughtInputField.addEventListener('input', (e) => {
        thoughtInput = e.target.value;
        
        // Simulate analysis based on typing
        if (thoughtInput.length > 3 && !resultsSection.style.display || resultsSection.style.display === 'none') {
            simulatePatternAnalysis();
        }
    });
}

// Simulate the pattern analysis
function simulatePatternAnalysis() {
    const analysisTime = Date.now() - startTime;
    
    // Only analyze if enough time has passed and text is entered
    if (analysisTime > 5000 && thoughtInput.length > 10 && !document.querySelector('.result-card').classList.contains('analyzed')) {
        document.querySelector('.result-card').classList.add('analyzed');
        
        // Random delay for "processing"
        setTimeout(() => {
            revealPrediction();
        }, Math.random() * 2000 + 1000);
    }
}

// Reveal the "prediction"
function revealPrediction() {
    const randomObject = commonObjects[Math.floor(Math.random() * commonObjects.length)];
    const randomPattern = psychologicalPatterns[Math.floor(Math.random() * psychologicalPatterns.length)];
    const confidence = Math.floor(Math.random() * 30) + 70; // 70-100%
    
    // Build dramatic prediction
    let predictionText = `NEURAL ANALYSIS SUGGESTS YOU ARE THINKING ABOUT:\n\n"${randomObject.toUpperCase()}"\n\n`;
    predictionText += `${randomPattern}. CEREBRAL ACTIVITY PATTERNS MATCH KNOWN OBJECT TEMPLATES WITH ${confidence}% CONFIDENCE.`;
    
    predictionResult.textContent = predictionText;
    confidenceFill.style.width = `${confidence}%`;
    confidenceText.textContent = `${confidence}% Confidence`;
    
    // Show results
    resultsSection.style.display = 'block';
    resultsSection.scrollIntoView({ behavior: 'smooth' });
    
    // Add dramatic effect
    document.querySelectorAll('.wave').forEach(wave => {
        wave.style.animation = 'none';
        setTimeout(() => {
            wave.style.animation = '';
        }, 100);
    });
}

// Reset analysis for another try
function resetAnalysis() {
    isAnalyzing = false;
    thoughtInput = "";
    thoughtInputField.value = "";
    thoughtInputField.readOnly = true;
    thoughtInputField.placeholder = "Type anything here to establish baseline patterns...";
    resultsSection.style.display = 'none';
    startCameraBtn.disabled = false;
    startCameraBtn.textContent = "REACTIVATE NEURAL SCAN";
    document.querySelector('.result-card').classList.remove('analyzed');
    document.querySelector('.typing-analysis').textContent = "Analyzing keystroke dynamics...";
    
    // Reset confidence meter
    confidenceFill.style.width = '0%';
}

// Simulate technical data display
function startTechSimulation() {
    const techValues = ['NEURAL ACTIVITY', 'OCULAR FOCUS', 'COGNITIVE LOAD'];
    const intervals = [];
    
    techValues.forEach((tech, index) => {
        intervals.push(setInterval(() => {
            const value = Math.floor(Math.random() * 40) + 60;
            document.getElementById(tech.toLowerCase().replace(' ', '')).textContent = `${value}%`;
        }, 800 + (index * 200)));
    });
}

function updateTechDisplay() {
    // Initial static display
    setInterval(() => {
        if (!isAnalyzing) {
            neuralActivity.textContent = '---';
            ocularFocus.textContent = '---';
            cognitiveLoad.textContent = '---';
        }
    }, 1000);
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', initializeInterface);

// Add some dramatic effects
document.addEventListener('mousemove', (e) => {
    if (Math.random() > 0.98) {
        const glitch = document.createElement('div');
        glitch.style.position = 'fixed';
        glitch.style.left = e.clientX + 'px';
        glitch.style.top = e.clientY + 'px';
        glitch.style.width = '100px';
        glitch.style.height = '2px';
        glitch.style.background = '#ff0080';
        glitch.style.pointerEvents = 'none';
        glitch.style.zIndex = '1000';
        glitch.style.animation = 'glitchLine 0.3s forwards';
        
        document.body.appendChild(glitch);
        setTimeout(() => {
            document.body.removeChild(glitch);
        }, 300);
    }
});

// Add glitch animation to CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes glitchLine {
        0% { transform: translateX(-10px) scaleX(0.1); opacity: 1; }
        100% { transform: translateX(100px) scaleX(1); opacity: 0; }
    }
`;
document.head.appendChild(style);