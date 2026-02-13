// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

const currentTheme = localStorage.getItem('theme') || 'light';
html.setAttribute('data-theme', currentTheme);
updateThemeIcon(currentTheme);

themeToggle.addEventListener('click', () => {
    const theme = html.getAttribute('data-theme');
    const newTheme = theme === 'light' ? 'dark' : 'light';
    
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
});

function updateThemeIcon(theme) {
    themeToggle.textContent = theme === 'light' ? '🌙' : '☀️';
}

// Tab Navigation - Bottom Nav
const tabs = document.querySelectorAll('.nav-tab');
const contents = document.querySelectorAll('.tab-content');

tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const targetTab = tab.getAttribute('data-tab');
        
        tabs.forEach(t => t.classList.remove('active'));
        contents.forEach(c => c.classList.remove('active'));
        
        tab.classList.add('active');
        document.getElementById(targetTab).classList.add('active');

        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});

// Profile Image Upload - Mobile Optimized
const imageUpload = document.getElementById('imageUpload');
const profileImage = document.getElementById('profileImage');
const headerProfileImage = document.getElementById('headerProfileImage');

if (imageUpload && profileImage && headerProfileImage) {
    const savedImage = localStorage.getItem('profileImage');
    if (savedImage) {
        profileImage.src = savedImage;
        headerProfileImage.src = savedImage;
    }

    // Both images trigger file picker
    headerProfileImage.addEventListener('click', () => {
        imageUpload.click();
    });

    imageUpload.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            // Validate file type
            if (!file.type.match('image.*')) {
                alert('Por favor, selecione uma imagem válida.');
                return;
            }

            // Validate file size (max 5MB)
            if (file.size > 5 * 1024 * 1024) {
                alert('A imagem deve ter no máximo 5MB.');
                return;
            }

            const reader = new FileReader();
            reader.onload = function(event) {
                const imageData = event.target.result;
                profileImage.src = imageData;
                headerProfileImage.src = imageData;
                localStorage.setItem('profileImage', imageData);
            };
            reader.onerror = function() {
                alert('Erro ao carregar a imagem. Tente novamente.');
            };
            reader.readAsDataURL(file);
        }
    });
}

// Highlight current day
function highlightCurrentDay() {
    const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    const today = new Date().getDay();
    const todayName = days[today];
    
    const scheduleDays = document.querySelectorAll('.schedule-day');
    scheduleDays.forEach(day => {
        if (day.getAttribute('data-day') === todayName) {
            day.classList.add('active');
        }
    });
}

highlightCurrentDay();

// Accordion Toggle - Mobile Optimized
function toggleAccordion(header) {
    const content = header.nextElementSibling;
    const isActive = header.classList.contains('active');
    
    // Close all accordions
    document.querySelectorAll('.accordion-header').forEach(h => {
        h.classList.remove('active');
        h.nextElementSibling.classList.remove('active');
    });
    
    // Open clicked accordion if it wasn't active
    if (!isActive) {
        header.classList.add('active');
        content.classList.add('active');
        
        // Scroll accordion into view on mobile
        setTimeout(() => {
            header.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 100);
    }
}

// BMI Calculator
function calculateBMI() {
    const weight = parseFloat(document.getElementById('weight').value);
    const height = parseFloat(document.getElementById('height').value);
    const resultDiv = document.getElementById('bmiResult');
    const bmiValue = document.getElementById('bmiValue');
    const bmiCategory = document.getElementById('bmiCategory');
    const bmiDescription = document.getElementById('bmiDescription');

    if (!weight || !height || weight <= 0 || height <= 0) {
        alert('Por favor, insira valores válidos para peso e altura.');
        return;
    }

    const heightInMeters = height / 100;
    const bmi = weight / (heightInMeters * heightInMeters);
    
    let category, description, color;
    
    if (bmi < 18.5) {
        category = 'Abaixo do Peso';
        description = 'Você está abaixo do peso ideal. Considere uma dieta hipercalórica.';
        color = '#3498db';
    } else if (bmi >= 18.5 && bmi < 25) {
        category = 'Peso Normal';
        description = 'Parabéns! Seu peso está na faixa saudável!';
        color = '#0a7c3a';
    } else if (bmi >= 25 && bmi < 30) {
        category = 'Sobrepeso';
        description = 'Foque em alimentação balanceada e exercícios regulares.';
        color = '#f39c12';
    } else {
        category = 'Obesidade';
        description = 'Procure orientação médica e nutricional.';
        color = '#e74c3c';
    }

    bmiValue.textContent = bmi.toFixed(1);
    bmiValue.style.color = color;
    bmiCategory.textContent = category;
    bmiCategory.style.color = color;
    bmiDescription.textContent = description;
    resultDiv.classList.add('show');

    localStorage.setItem('lastBMI', JSON.stringify({
        weight,
        height,
        bmi: bmi.toFixed(1),
        category,
        date: new Date().toLocaleDateString('pt-BR')
    }));

    // Scroll to result on mobile
    setTimeout(() => {
        resultDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 100);
}

// Load last BMI
window.addEventListener('load', () => {
    const lastBMI = localStorage.getItem('lastBMI');
    if (lastBMI) {
        const data = JSON.parse(lastBMI);
        document.getElementById('weight').value = data.weight;
        document.getElementById('height').value = data.height;
    }
});

// Prevent zoom on input focus (iOS)
document.querySelectorAll('input[type="number"]').forEach(input => {
    input.addEventListener('focus', function() {
        this.style.fontSize = '16px';
    });
});
