// script.js - Main JavaScript functionality for HR Management Portal

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeModals();
    initializeSearch();
    initializeForms();
    initializeAnimations();
    checkAuthentication();
    initializeDashboard();
});

// Modal Management
function initializeModals() {
    // Create modal container if it doesn't exist
    if (!document.querySelector('.modal-overlay')) {
        const modalHTML = `
            <div class="modal-overlay" id="modalOverlay">
                <div class="modal" id="modal">
                    <div class="modal-header">
                        <h3 id="modalTitle">Modal Title</h3>
                        <button class="modal-close" id="modalClose">&times;</button>
                    </div>
                    <div class="modal-body" id="modalBody">
                        <!-- Modal content will be inserted here -->
                    </div>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHTML);
    }

    // Modal event listeners
    const modalOverlay = document.getElementById('modalOverlay');
    const modalClose = document.getElementById('modalClose');

    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', function(e) {
        if (e.target === modalOverlay) {
            closeModal();
        }
    });

    // Apply buttons
    document.querySelectorAll('.apply-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            openJobApplicationModal(this);
        });
    });

    // Enroll buttons
    document.querySelectorAll('.enroll-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            openEnrollmentModal(this);
        });
    });
}

function openModal(title, content) {
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalBody').innerHTML = content;
    document.getElementById('modalOverlay').style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('modalOverlay').style.display = 'none';
    document.body.style.overflow = 'auto';
}

function openJobApplicationModal(button) {
    const jobCard = button.closest('.job-card');
    const jobTitle = jobCard.querySelector('h4').textContent;
    const jobLocation = jobCard.querySelector('.job-location').textContent;

    const content = `
        <form id="jobApplicationForm" class="application-form">
            <div class="form-group">
                <label for="fullName">Full Name *</label>
                <input type="text" id="fullName" name="fullName" required>
            </div>
            <div class="form-group">
                <label for="email">Email Address *</label>
                <input type="email" id="email" name="email" required>
            </div>
            <div class="form-group">
                <label for="phone">Phone Number</label>
                <input type="tel" id="phone" name="phone">
            </div>
            <div class="form-group">
                <label for="experience">Years of Experience</label>
                <select id="experience" name="experience">
                    <option value="">Select experience level</option>
                    <option value="0-2">0-2 years</option>
                    <option value="3-5">3-5 years</option>
                    <option value="6-10">6-10 years</option>
                    <option value="10+">10+ years</option>
                </select>
            </div>
            <div class="form-group">
                <label for="resume">Resume/CV *</label>
                <input type="file" id="resume" name="resume" accept=".pdf,.doc,.docx" required>
            </div>
            <div class="form-group">
                <label for="coverLetter">Cover Letter</label>
                <textarea id="coverLetter" name="coverLetter" rows="4" placeholder="Tell us why you're interested in this position..."></textarea>
            </div>
            <div class="form-actions">
                <button type="button" class="btn-secondary" onclick="closeModal()">Cancel</button>
                <button type="submit" class="btn-primary">Submit Application</button>
            </div>
        </form>
    `;

    openModal(`Apply for ${jobTitle}`, content);

    // Add form submission handler
    document.getElementById('jobApplicationForm').addEventListener('submit', function(e) {
        e.preventDefault();
        handleJobApplication(jobTitle, jobLocation);
    });
}

function openEnrollmentModal(button) {
    const courseCard = button.closest('.course-card');
    const courseTitle = courseCard.querySelector('h4').textContent;
    const courseDetails = courseCard.querySelector('p').textContent;

    const content = `
        <form id="enrollmentForm" class="application-form">
            <div class="form-group">
                <label for="employeeId">Employee ID *</label>
                <input type="text" id="employeeId" name="employeeId" required>
            </div>
            <div class="form-group">
                <label for="employeeName">Full Name *</label>
                <input type="text" id="employeeName" name="employeeName" required>
            </div>
            <div class="form-group">
                <label for="employeeEmail">Email Address *</label>
                <input type="email" id="employeeEmail" name="employeeEmail" required>
            </div>
            <div class="form-group">
                <label for="department">Department</label>
                <select id="department" name="department">
                    <option value="">Select department</option>
                    <option value="engineering">Engineering</option>
                    <option value="marketing">Marketing</option>
                    <option value="sales">Sales</option>
                    <option value="hr">Human Resources</option>
                    <option value="finance">Finance</option>
                    <option value="operations">Operations</option>
                </select>
            </div>
            <div class="form-group">
                <label for="enrollmentReason">Why are you interested in this course?</label>
                <textarea id="enrollmentReason" name="enrollmentReason" rows="3" placeholder="Please explain your interest and how this course will benefit your role..."></textarea>
            </div>
            <div class="form-actions">
                <button type="button" class="btn-secondary" onclick="closeModal()">Cancel</button>
                <button type="submit" class="btn-primary">Submit Enrollment</button>
            </div>
        </form>
    `;

    openModal(`Enroll in ${courseTitle}`, content);

    // Add form submission handler
    document.getElementById('enrollmentForm').addEventListener('submit', function(e) {
        e.preventDefault();
        handleCourseEnrollment(courseTitle, courseDetails);
    });
}

// Search Functionality
function initializeSearch() {
    // Add search bar to careers page
    if (document.querySelector('.job-listings')) {
        addSearchBar('job-listings', 'jobs-container', 'job-card', 'h4');
    }

    // Add search bar to training page
    if (document.querySelector('.training-courses')) {
        addSearchBar('training-courses', 'courses-grid', 'course-card', 'h4');
    }
}

function addSearchBar(sectionClass, containerClass, cardClass, titleSelector) {
    const section = document.querySelector(`.${sectionClass}`);
    if (!section) return;

    const searchHTML = `
        <div class="search-container">
            <input type="text" id="searchInput" placeholder="Search..." class="search-input">
            <button id="searchBtn" class="search-btn">🔍</button>
        </div>
    `;

    section.insertAdjacentHTML('afterbegin', searchHTML);

    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');

    function performSearch() {
        const query = searchInput.value.toLowerCase();
        const cards = document.querySelectorAll(`.${cardClass}`);

        cards.forEach(card => {
            const title = card.querySelector(titleSelector).textContent.toLowerCase();
            const text = card.textContent.toLowerCase();

            if (title.includes(query) || text.includes(query)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    }

    searchInput.addEventListener('input', performSearch);
    searchBtn.addEventListener('click', performSearch);
}

// Form Handling
function initializeForms() {
    // Contact form (if exists)
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }

    // Login form (if exists)
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLoginForm);
    }
}

function handleJobApplication(jobTitle, jobLocation) {
    // Simulate form submission
    showNotification('Application submitted successfully!', 'success');
    closeModal();

    // In a real application, this would send data to a server
    console.log('Job application submitted for:', jobTitle, jobLocation);
}

function handleCourseEnrollment(courseTitle, courseDetails) {
    // Simulate form submission
    showNotification('Enrollment request submitted successfully!', 'success');
    closeModal();

    // In a real application, this would send data to a server
    console.log('Course enrollment submitted for:', courseTitle, courseDetails);
}

function handleContactForm(e) {
    e.preventDefault();

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);

    // Simulate form submission
    showNotification('Message sent successfully! We\'ll get back to you soon.', 'success');
    e.target.reset();

    // In a real application, this would send data to a server
    console.log('Contact form submitted:', data);
}

function handleLoginForm(e) {
    e.preventDefault();

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);

    // Simple demo authentication
    if (data.employeeId === 'demo123' && data.password === 'demo123') {
        // Store login state (in a real app, this would be a secure token)
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('employeeId', data.employeeId);

        showNotification('Login successful! Redirecting to dashboard...', 'success');

        // Redirect to dashboard after a short delay
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1500);
    } else {
        showNotification('Invalid credentials. Please try again.', 'error');
    }
}

// Notifications
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());

    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;

    document.body.appendChild(notification);

    // Show notification
    setTimeout(() => notification.classList.add('show'), 100);

    // Hide notification after 5 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

// Animations
function initializeAnimations() {
    // Add intersection observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe cards and sections
    document.querySelectorAll('.feature-card, .job-card, .course-card, .staff-card, .benefit-category').forEach(card => {
        observer.observe(card);
    });
}

// Utility functions
function debounce(func, wait) {
    let timeout;
    return;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Authentication
function checkAuthentication() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const currentPage = window.location.pathname.split('/').pop();

    if (currentPage === 'dashboard.html' && !isLoggedIn) {
        window.location.href = 'login.html';
    }

    if (currentPage === 'login.html' && isLoggedIn) {
        window.location.href = 'dashboard.html';
    }

    // Update employee name in dashboard
    if (currentPage === 'dashboard.html' && isLoggedIn) {
        const employeeId = localStorage.getItem('employeeId');
        const employeeNameElement = document.getElementById('employeeName');
        if (employeeNameElement) {
            employeeNameElement.textContent = `Demo User (${employeeId})`;
        }
    }
}

function initializeDashboard() {
    // Logout functionality
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            localStorage.removeItem('isLoggedIn');
            localStorage.removeItem('employeeId');
            window.location.href = 'index.html';
        });
    }
}

// Dashboard Modal Functions
function showProfileModal() {
    const content = `
        <div class="profile-info">
            <h4>Employee Information</h4>
            <div class="info-grid">
                <div class="info-item">
                    <label>Employee ID:</label>
                    <span>DEMO123</span>
                </div>
                <div class="info-item">
                    <label>Full Name:</label>
                    <span>Demo User</span>
                </div>
                <div class="info-item">
                    <label>Department:</label>
                    <span>Engineering</span>
                </div>
                <div class="info-item">
                    <label>Position:</label>
                    <span>Software Developer</span>
                </div>
                <div class="info-item">
                    <label>Email:</label>
                    <span>demo.user@company.com</span>
                </div>
                <div class="info-item">
                    <label>Phone:</label>
                    <span>(555) 123-4567</span>
                </div>
            </div>
            <div class="modal-actions">
                <button class="btn-secondary" onclick="closeModal()">Close</button>
                <button class="btn-primary" onclick="showNotification('Profile update feature coming soon!', 'info')">Update Profile</button>
            </div>
        </div>
    `;

    openModal('My Profile', content);
}

function showPayrollModal() {
    const content = `
        <div class="payroll-info">
            <h4>Payroll Information - November 2026</h4>
            <div class="payroll-summary">
                <div class="pay-item">
                    <span>Gross Pay:</span>
                    <span>$5,000.00</span>
                </div>
                <div class="pay-item">
                    <span>Federal Tax:</span>
                    <span>-$750.00</span>
                </div>
                <div class="pay-item">
                    <span>State Tax:</span>
                    <span>-$250.00</span>
                </div>
                <div class="pay-item">
                    <span>Health Insurance:</span>
                    <span>-$150.00</span>
                </div>
                <div class="pay-item">
                    <span>401(k) Contribution:</span>
                    <span>-$300.00</span>
                </div>
                <hr>
                <div class="pay-item total">
                    <span>Net Pay:</span>
                    <span>$3,550.00</span>
                </div>
            </div>
            <div class="modal-actions">
                <button class="btn-secondary" onclick="closeModal()">Close</button>
                <button class="btn-primary" onclick="showNotification('Full payroll history coming soon!', 'info')">View History</button>
            </div>
        </div>
    `;

    openModal('Pay & Benefits', content);
}

function showTimeOffModal() {
    const content = `
        <div class="time-off-info">
            <h4>Time Off Balance</h4>
            <div class="time-off-grid">
                <div class="time-off-item">
                    <h5>Vacation Days</h5>
                    <div class="balance">12 / 15 days used</div>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: 80%"></div>
                    </div>
                </div>
                <div class="time-off-item">
                    <h5>Sick Days</h5>
                    <div class="balance">2 / 10 days used</div>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: 20%"></div>
                    </div>
                </div>
                <div class="time-off-item">
                    <h5>Personal Days</h5>
                    <div class="balance">0 / 3 days used</div>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: 0%"></div>
                    </div>
                </div>
            </div>
            <div class="modal-actions">
                <button class="btn-secondary" onclick="closeModal()">Close</button>
                <button class="btn-primary" onclick="showNotification('Time off request form coming soon!', 'info')">Request Time Off</button>
            </div>
        </div>
    `;

    openModal('Time Off Management', content);
}

function showDocumentsModal() {
    const content = `
        <div class="documents-info">
            <h4>HR Documents</h4>
            <div class="documents-list">
                <div class="document-item">
                    <span class="doc-icon">📄</span>
                    <div class="doc-info">
                        <h5>Employee Handbook</h5>
                        <p>Company policies and procedures</p>
                    </div>
                    <button class="btn-small" onclick="showNotification('Document download coming soon!', 'info')">Download</button>
                </div>
                <div class="document-item">
                    <span class="doc-icon">📄</span>
                    <div class="doc-info">
                        <h5>Benefits Guide</h5>
                        <p>Complete benefits overview</p>
                    </div>
                    <button class="btn-small" onclick="showNotification('Document download coming soon!', 'info')">Download</button>
                </div>
                <div class="document-item">
                    <span class="doc-icon">📄</span>
                    <div class="doc-info">
                        <h5>Tax Forms</h5>
                        <p>W-2 and other tax documents</p>
                    </div>
                    <button class="btn-small" onclick="showNotification('Document download coming soon!', 'info')">Download</button>
                </div>
            </div>
            <div class="modal-actions">
                <button class="btn-secondary" onclick="closeModal()">Close</button>
            </div>
        </div>
    `;

    openModal('HR Documents', content);
}