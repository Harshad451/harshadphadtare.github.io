// Global Variables
let isTyping = false;

// Resume Download Function
function downloadResume() {
    // Option 1: If PDF is hosted on GitHub
    // Replace 'YOUR-USERNAME' and 'YOUR-REPO' with your actual GitHub details
    const pdfUrl = 'https://raw.githubusercontent.com/YOUR-USERNAME/YOUR-REPO/main/Harshad-Phadtare-resume.pdf';
    
    // Create a temporary link and trigger download
    const a = document.createElement('a');
    a.href = pdfUrl;
    a.download = 'Harshad_Sahebrao_Phadtare_Resume.pdf';
    a.target = '_blank';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    
    // Show download notification
    showNotification('Resume downloaded successfully! 📄');
}

// Alternative: If you want to keep the PDF in the same folder as your website
// Uncomment the function below and comment out the one above
/*
function downloadResume() {
    // Assuming the PDF is in the root folder or a 'assets' folder
    const pdfUrl = './Harshad-Phadtare-resume.pdf'; // or './assets/Harshad-Phadtare-resume.pdf'
    
    const a = document.createElement('a');
    a.href = pdfUrl;
    a.download = 'Harshad_Sahebrao_Phadtare_Resume.pdf';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    
    showNotification('Resume downloaded successfully! 📄');
}
*/

// Notification function
function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 100px;
        right: 20px;
        background: linear-gradient(135deg, #818cf8 0%, #6366f1 100%);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(129, 140, 248, 0.4);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        font-weight: 600;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add notification animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Mobile Menu Toggle
function toggleMenu() {
    const navLinks = document.getElementById('navLinks');
    const menuToggle = document.querySelector('.menu-toggle');
    navLinks.classList.toggle('active');
    menuToggle.classList.toggle('active');
}

function closeMenu() {
    const navLinks = document.getElementById('navLinks');
    const menuToggle = document.querySelector('.menu-toggle');
    navLinks.classList.remove('active');
    menuToggle.classList.remove('active');
}

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Smooth Scrolling for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Chatbot Functions
function toggleChatbot() {
    const chatbot = document.getElementById('chatbot');
    chatbot.classList.toggle('active');
}

function openChatbot() {
    document.getElementById('chatbot').classList.add('active');
}

function sendQuickMessage(message) {
    document.getElementById('chatInput').value = message;
    sendMessage();
}

function addMessage(content, isUser = false) {
    const messagesContainer = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isUser ? 'user' : 'bot'}`;
    
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = isUser ? '👤' : '🤖';
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.textContent = content;
    
    messageDiv.appendChild(avatar);
    messageDiv.appendChild(contentDiv);
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function showTypingIndicator() {
    const messagesContainer = document.getElementById('chatMessages');
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message bot';
    typingDiv.id = 'typing-indicator';
    
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = '🤖';
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.innerHTML = `
        <div class="typing-indicator">
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
        </div>
    `;
    
    typingDiv.appendChild(avatar);
    typingDiv.appendChild(contentDiv);
    messagesContainer.appendChild(typingDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function removeTypingIndicator() {
    const indicator = document.getElementById('typing-indicator');
    if (indicator) {
        indicator.remove();
    }
}

function getAIResponse(message) {
    const lowerMessage = message.toLowerCase();
    
    // Experience-related responses
    if (lowerMessage.includes('experience') || lowerMessage.includes('work') || lowerMessage.includes('job') || lowerMessage.includes('responsibilities')) {
        return "Harshad is currently working as a Data Analyst at Asynk (Aug 2024 - Sep 2025) in Mumbai. He collects and analyzes large datasets from multiple sources, creates interactive dashboards using Power BI and Tableau, and conducts statistical analysis to drive business decisions. He's skilled at translating business requirements into analytical solutions!";
    }
    
    // Skills-related responses
    if (lowerMessage.includes('skill') || lowerMessage.includes('technology') || lowerMessage.includes('tech') || lowerMessage.includes('tools')) {
        return "Harshad's technical skills include Python, SQL, Power BI, and Excel. He's proficient in libraries like Pandas, NumPy, Matplotlib, and Scikit-learn. His soft skills include Communication, Presentation, Decision Making, Leadership, and Teamwork. He's well-rounded in both technical and interpersonal abilities!";
    }
    
    // Project-related responses
    if (lowerMessage.includes('project') || lowerMessage.includes('portfolio')) {
        return "Harshad has worked on exciting projects: 1) Customer Churn Prediction Dashboard - using machine learning (logistic regression & random forest) to predict customer churn and visualize insights in Power BI. 2) TrackItNow - a supply chain analytics system for monitoring delivery performance, identifying bottlenecks, and optimizing routes with real-time dashboards.";
    }
    
    // Education-related responses
    if (lowerMessage.includes('education') || lowerMessage.includes('college') || lowerMessage.includes('degree') || lowerMessage.includes('university') || lowerMessage.includes('qualification')) {
        return "Harshad is pursuing a BE in Electronics and Computer Science from Atharva College Of Engineering (Dec 2021 - May 2025) with an impressive CGPA of 8.64. He completed his HSC in Science from Shri TP Bhatia College of Science in May 2020 with 66.46%.";
    }
    
    // Contact-related responses
    if (lowerMessage.includes('contact') || lowerMessage.includes('reach') || lowerMessage.includes('email') || lowerMessage.includes('phone') || lowerMessage.includes('connect')) {
        return "You can reach Harshad at:\n📧 Email: phadtareharshad949@gmail.com\n📱 Phone: +91 8879713271\n💼 LinkedIn: linkedin.com/in/harshad-phadtare\n📍 Location: Mumbai, Maharashtra";
    }
    
    // Tool-specific responses
    if (lowerMessage.includes('python') || lowerMessage.includes('sql') || lowerMessage.includes('power bi') || lowerMessage.includes('excel')) {
        return "Yes! Harshad is skilled in Python for data analysis and machine learning, SQL for database queries and data manipulation, and Power BI for creating interactive dashboards and visualizations. He also works with Pandas, NumPy, and Matplotlib for data processing and visualization.";
    }
    
    // Machine Learning responses
    if (lowerMessage.includes('machine learning') || lowerMessage.includes('ml') || lowerMessage.includes('ai') || lowerMessage.includes('algorithm')) {
        return "Harshad has hands-on experience with machine learning! In his Customer Churn Prediction project, he implemented logistic regression and random forest algorithms using Scikit-learn to predict customer churn with high accuracy. He's passionate about using ML to solve real business problems.";
    }
    
    // Dashboard/BI responses
    if (lowerMessage.includes('dashboard') || lowerMessage.includes('visualization') || lowerMessage.includes('bi') || lowerMessage.includes('tableau')) {
        return "Harshad excels at creating interactive dashboards! He uses Power BI, Tableau, and Excel to build performance reports and visualizations that monitor KPIs and business trends. His dashboards help stakeholders make data-driven decisions quickly and effectively.";
    }
    
    // Language responses
    if (lowerMessage.includes('language') || lowerMessage.includes('speak')) {
        return "Harshad is multilingual! He speaks English, Hindi, Marathi, and Gujarati, which helps him communicate effectively with diverse teams and stakeholders.";
    }
    
    // Leadership responses
    if (lowerMessage.includes('leadership') || lowerMessage.includes('event') || lowerMessage.includes('ieee') || lowerMessage.includes('extracurricular')) {
        return "Harshad has strong leadership experience! He served as Event Head for IEEE Techithon'22, successfully coordinating a large-scale technical fest through strategic planning and team collaboration. He was also a Student Council Committee'23 Volunteer, where he streamlined registration processes.";
    }
    
    // HR-Style Interview Questions
    if (lowerMessage.includes('strength') || lowerMessage.includes('what are your strength')) {
        return "Harshad's key strengths include: Strong analytical thinking and problem-solving abilities, proficiency in data visualization and storytelling, ability to work with large datasets efficiently, excellent communication skills to present insights to non-technical stakeholders, and a collaborative team player mindset. His CGPA of 8.64 also demonstrates his dedication and academic excellence.";
    }
    
    if (lowerMessage.includes('weakness') || lowerMessage.includes('what are your weakness')) {
        return "Harshad believes in continuous improvement. While he's strong in data analysis, he's actively working on expanding his knowledge in advanced deep learning techniques and cloud technologies like AWS and Azure. He views every challenge as an opportunity to learn and grow professionally.";
    }
    
    if (lowerMessage.includes('why should we hire') || lowerMessage.includes('why hire you') || lowerMessage.includes('what makes you')) {
        return "Harshad brings a unique combination of technical expertise and business acumen. With hands-on experience at Asynk, he's proven his ability to deliver actionable insights that drive business decisions. His proficiency in Python, SQL, and Power BI, combined with strong communication skills and a CGPA of 8.64, makes him a valuable asset who can hit the ground running and contribute from day one.";
    }
    
    if (lowerMessage.includes('where do you see yourself') || lowerMessage.includes('5 years') || lowerMessage.includes('future goal') || lowerMessage.includes('career goal')) {
        return "Harshad sees himself growing as a senior data analyst or data scientist, leading analytics projects and mentoring junior team members. He aims to deepen his expertise in machine learning and AI while contributing to data-driven decision-making at an organizational level. He's committed to continuous learning and staying updated with the latest industry trends.";
    }
    
    if (lowerMessage.includes('why data analyst') || lowerMessage.includes('why this field') || lowerMessage.includes('why analytics')) {
        return "Harshad is passionate about data analytics because it combines his love for problem-solving with technology. He finds it incredibly rewarding to transform raw data into meaningful insights that can drive business impact. The field's dynamic nature and constant evolution keep him motivated to learn and grow continuously.";
    }
    
    if (lowerMessage.includes('available') || lowerMessage.includes('when can you join') || lowerMessage.includes('notice period') || lowerMessage.includes('joining')) {
        return "Harshad's current commitment at Asynk is until September 2025. However, he's open to discussing opportunities and transition timelines. He's also expected to graduate with his BE degree in May 2025. For specific joining dates, please contact him directly at phadtareharshad949@gmail.com or +91 8879713271.";
    }
    
    if (lowerMessage.includes('salary') || lowerMessage.includes('expectation') || lowerMessage.includes('compensation') || lowerMessage.includes('ctc')) {
        return "Harshad is open to discussing compensation based on the role, responsibilities, and growth opportunities. He values a competitive package that aligns with industry standards for data analysts with his skill set and experience. For detailed discussions, please reach out to him directly at phadtareharshad949@gmail.com.";
    }
    
    if (lowerMessage.includes('team') || lowerMessage.includes('teamwork') || lowerMessage.includes('collaborate')) {
        return "Harshad thrives in collaborative environments! At Asynk, he regularly works with cross-functional teams to translate business requirements into analytical solutions. His experience as IEEE Techithon'22 Event Head demonstrates his ability to coordinate with diverse team members. He values open communication, knowledge sharing, and collective problem-solving.";
    }
    
    if (lowerMessage.includes('handle pressure') || lowerMessage.includes('stressful') || lowerMessage.includes('deadline') || lowerMessage.includes('manage stress')) {
        return "Harshad handles pressure effectively by prioritizing tasks, breaking down complex problems into manageable steps, and maintaining clear communication with stakeholders. His experience managing large-scale events like IEEE Techithon'22 and working with multiple datasets at Asynk has taught him to stay calm and focused under tight deadlines while delivering quality results.";
    }
    
    if (lowerMessage.includes('conflict') || lowerMessage.includes('disagree') || lowerMessage.includes('difficult colleague')) {
        return "Harshad approaches conflicts professionally by listening actively, understanding different perspectives, and finding common ground. He believes in open communication and focusing on data-driven solutions rather than personal opinions. His collaborative approach and strong communication skills help him navigate challenging situations constructively.";
    }
    
    if (lowerMessage.includes('achievement') || lowerMessage.includes('accomplishment') || lowerMessage.includes('proud of')) {
        return "One of Harshad's proudest achievements is his Customer Churn Prediction project, where he built a machine learning model that helped identify at-risk customers, potentially improving retention strategies. Additionally, successfully leading IEEE Techithon'22 as Event Head and maintaining a CGPA of 8.64 while gaining practical work experience are accomplishments he's proud of.";
    }
    
    if (lowerMessage.includes('mistake') || lowerMessage.includes('failure') || lowerMessage.includes('learn from')) {
        return "Harshad views mistakes as learning opportunities. Early in his analytics journey, he learned the importance of data validation when he once overlooked data quality issues that affected initial analysis. Since then, he's implemented rigorous data cleaning and validation processes. This experience taught him the value of attention to detail and the importance of questioning assumptions.";
    }
    
    if (lowerMessage.includes('work style') || lowerMessage.includes('how do you work') || lowerMessage.includes('approach')) {
        return "Harshad follows a structured yet flexible approach to work. He starts by understanding business requirements, explores and cleans data thoroughly, conducts analysis using appropriate statistical methods, and presents findings through clear visualizations. He believes in iterative improvement, welcomes feedback, and maintains documentation for reproducibility. He's comfortable working both independently and collaboratively.";
    }
    
    if (lowerMessage.includes('relocate') || lowerMessage.includes('relocation') || lowerMessage.includes('move')) {
        return "Harshad is currently based in Mumbai, Maharashtra and is open to discussing relocation opportunities based on the role and growth prospects. He's flexible and willing to explore opportunities in other locations for the right opportunity.";
    }
    
    // Limitations and boundaries
    if (lowerMessage.includes('weather') || lowerMessage.includes('temperature') || lowerMessage.includes('forecast') || lowerMessage.includes('rain')) {
        return "I apologize, but I don't have access to real-time information like weather forecasts or current conditions. I'm specifically designed to answer questions about Harshad's professional background, skills, experience, and qualifications. Is there anything about his data analytics expertise or career that I can help you with?";
    }
    
    if (lowerMessage.includes('time') || lowerMessage.includes('what time') || lowerMessage.includes('clock')) {
        return "I don't have access to current time information. I'm here to help you learn about Harshad's data analyst profile, his projects, skills, and experience. What would you like to know about his professional background?";
    }
    
    if (lowerMessage.includes('news') || lowerMessage.includes('current events') || lowerMessage.includes('latest') || lowerMessage.includes('today')) {
        return "I don't have access to real-time news or current events. My purpose is to provide information about Harshad Phadtare's professional experience, skills, projects, and qualifications as a data analyst. How can I assist you with information about his career?";
    }
    
    if (lowerMessage.includes('stock') || lowerMessage.includes('market') || lowerMessage.includes('price')) {
        return "I can't provide stock market information or financial data. However, I can tell you that Harshad has strong analytical skills that are valuable in financial analysis contexts! Would you like to know more about his data analysis capabilities or projects?";
    }
    
    if (lowerMessage.includes('joke') || lowerMessage.includes('funny')) {
        return "I'm focused on professional conversations about Harshad's career! 😊 But here's a data analyst one: Why do data analysts prefer dark mode? Because the light attracts bugs in their code! Now, what would you like to know about Harshad's experience and skills?";
    }
    
    if (lowerMessage.includes('calculate') || lowerMessage.includes('solve') || lowerMessage.includes('math')) {
        return "While I can't perform calculations directly, I can tell you that Harshad excels at statistical analysis and data-driven problem solving using Python, SQL, and various analytical tools! Would you like to know more about his analytical capabilities?";
    }
    
    // Greeting responses
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
        return "Hello! 👋 Great to chat with you! I'm here to answer questions about Harshad's experience, skills, projects, and education. What would you like to know?";
    }
    
    // Thank you responses
    if (lowerMessage.includes('thank') || lowerMessage.includes('thanks')) {
        return "You're very welcome! If you have any other questions about Harshad's background or would like to get in touch with him, feel free to ask! 😊";
    }
    
    // Help responses
    if (lowerMessage.includes('help') || lowerMessage.includes('what can you')) {
        return "I can help you with:\n✨ Professional experience and work history\n🎯 Technical and soft skills\n📊 Data analytics projects\n🎓 Education background\n📧 Contact information\n💡 Career achievements\n💼 HR interview questions\n\nJust ask me anything about Harshad's profile!";
    }
    
    // Generic out-of-scope responses
    if (lowerMessage.includes('who are you') || lowerMessage.includes('what are you')) {
        return "I'm an AI assistant specifically designed to help you learn about Harshad Phadtare's professional profile. I can answer questions about his experience as a Data Analyst, his technical skills, projects, education, and career goals. What would you like to know?";
    }
    
    // Default response for unclear queries
    return "That's an interesting question! I'm specifically designed to discuss Harshad's professional profile including his experience as a Data Analyst, skills in Python/SQL/Power BI, projects, education, and career information. Could you please rephrase your question about his professional background, or ask something specific about his qualifications?";
}

async function sendMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    
    if (!message || isTyping) return;
    
    // Add user message
    addMessage(message, true);
    input.value = '';
    
    // Set typing state
    isTyping = true;
    document.getElementById('sendBtn').disabled = true;
    
    // Show typing indicator
    showTypingIndicator();
    
    // Simulate AI thinking time
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000));
    
    // Remove typing indicator
    removeTypingIndicator();
    
    // Get and add AI response
    const response = getAIResponse(message);
    addMessage(response);
    
    // Reset typing state
    isTyping = false;
    document.getElementById('sendBtn').disabled = false;
}

// Handle Enter key in chat input
document.addEventListener('DOMContentLoaded', function() {
    const chatInput = document.getElementById('chatInput');
    
    if (chatInput) {
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
            }
        });

        // Auto-resize textarea
        chatInput.addEventListener('input', function() {
            this.style.height = 'auto';
            this.style.height = Math.min(this.scrollHeight, 100) + 'px';
        });
    }
});

// Scroll animations for sections
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sections for scroll animations
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(section);
    });
});

function downloadResume() {
       const a = document.createElement('a');
       a.href = 'Harshad-Phadtare resume.pdf';
       a.download = 'Harshad-Phadtare resume.pdf';
       a.click();
       showNotification('Resume downloaded successfully! 📄');
   }