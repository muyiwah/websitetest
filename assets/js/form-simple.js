// Simple Form Management
let currentStep = 1;
const totalSteps = 11;

// Initialize the form
document.addEventListener('DOMContentLoaded', function() {
    console.log('=== FORM INITIALIZATION STARTED ===');
    
    try {
        setupEventListeners();
        updateStepCounter();
        console.log('=== FORM INITIALIZATION COMPLETE ===');
    } catch (error) {
        console.error('Error during form initialization:', error);
    }
});

function setupEventListeners() {
    console.log('=== SETTING UP EVENT LISTENERS ===');
    
    // Next buttons (only for steps 1-10, step 11 has submit button)
    for (let i = 1; i <= 10; i++) {
        const nextBtn = document.getElementById(`nextBtn${i}`);
        if (nextBtn) {
            console.log('Added event listener for nextBtn' + i);
            nextBtn.addEventListener('click', function(e) {
                e.preventDefault();
                console.log('Next button clicked for step:', i);
                goToNextStep(i);
            });
        } else {
            console.log('Could not find nextBtn' + i);
        }
    }

    // Previous buttons
    for (let i = 2; i <= 11; i++) {
        const prevBtn = document.getElementById(`prevBtn${i}`);
        if (prevBtn) {
            console.log('Added event listener for prevBtn' + i);
            prevBtn.addEventListener('click', function(e) {
                e.preventDefault();
                goToPreviousStep(i);
            });
        } else {
            console.log('Could not find prevBtn' + i);
        }
    }

    // Submit button
    const submitBtn = document.getElementById('submitBtn');
    if (submitBtn) {
        submitBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Submit button clicked - calling submitRegistrationForm');
            // Call the submitRegistrationForm function that's defined in the HTML
            if (typeof window.submitRegistrationForm === 'function') {
                window.submitRegistrationForm();
            } else {
                console.error('submitRegistrationForm function not found');
                // Fallback to simple submit
                submitForm();
            }
        });
        console.log('Added event listener for submit button');
    } else {
        console.log('Could not find submit button');
    }

    // Sibling checkbox
    const hasSiblings = document.getElementById('hasSiblings');
    if (hasSiblings) {
        hasSiblings.addEventListener('change', function() {
            const siblingSection = document.getElementById('siblingSection');
            if (siblingSection) {
                if (this.checked) {
                    siblingSection.classList.remove('hidden');
                } else {
                    siblingSection.classList.add('hidden');
                }
            }
        });
    }

    // Add sibling button
    const addSibling = document.getElementById('addSibling');
    if (addSibling) {
        addSibling.addEventListener('click', addSiblingEntry);
    }

    // Image upload handlers
    setupImageUpload('idPhotoUpload', 'idPhoto', 'idPhotoPreview');
    setupImageUpload('profileImageUpload', 'profileImage', 'profileImagePreview');
    setupImageUpload('passportPhotoUpload', 'passportPhoto', 'passportPhotoPreview');
}

function goToNextStep(step) {
    console.log('=== GOING TO NEXT STEP ===');
    console.log('Current step:', step);
    
    // Simple validation - just check if we can proceed
    if (canProceedFromStep(step)) {
        const nextStep = step + 1;
        if (nextStep <= totalSteps) {
            goToStep(nextStep);
        } else {
            console.log('Reached end of form - should submit');
            // If we're at the last step, submit the form
            submitForm();
        }
    } else {
        console.log('Cannot proceed from step:', step);
    }
}

function goToPreviousStep(step) {
    console.log('=== GOING TO PREVIOUS STEP ===');
    const prevStep = step - 1;
    if (prevStep >= 1) {
        goToStep(prevStep);
    }
}

function canProceedFromStep(step) {
    console.log('Checking if can proceed from step:', step);
    
    // Define required fields for each step
    const stepRequirements = {
        1: ['firstName', 'lastName', 'dateOfBirth', 'gender', 'nationality', 'languagesSpokenAtHome'],
        2: ['streetNumber', 'streetName', 'city', 'state', 'country', 'postalCode', 'phone', 'email'],
        3: ['desiredClass', 'academicYear', 'admissionDate', 'studentType'],
        4: ['fatherFirstName', 'fatherLastName', 'fatherPhone', 'fatherEmail', 'motherFirstName', 'motherLastName', 'motherPhone', 'motherEmail'],
        5: ['emergencyContactName', 'emergencyContactRelationship', 'emergencyContactPhone'],
        6: [], // SEN - no required fields
        7: ['emergencyMedicalTreatment', 'firstAidConsent'], // Checkboxes
        8: ['requestedStartDate', 'daysOfAttendance'],
        9: [], // Background - no required fields
        10: ['parentSignature', 'signatureDate'],
        11: ['agreementToPayFees'] // Checkbox - this is the final step
    };
    
    const requiredFields = stepRequirements[step] || [];
    
    if (requiredFields.length === 0) {
        console.log('No required fields for step:', step);
        return true;
    }
    
    let canProceed = true;
    
    requiredFields.forEach(fieldId => {
        const element = document.getElementById(fieldId);
        if (!element) {
            console.error('Required field not found:', fieldId);
            canProceed = false;
        } else if (element.type === 'checkbox') {
            if (!element.checked) {
                console.log('Checkbox not checked:', fieldId);
                canProceed = false;
            }
        } else {
            if (!element.value || !element.value.trim()) {
                console.log('Field is empty:', fieldId);
                canProceed = false;
            }
        }
    });
    
    console.log('Can proceed from step', step, ':', canProceed);
    return canProceed;
}

function goToStep(step) {
    console.log('=== GOING TO STEP:', step, '===');
    
    // Hide current step
    const currentStepElement = document.getElementById(`step${currentStep}`);
    if (currentStepElement) {
        currentStepElement.classList.remove('active');
        console.log('Hidden step:', currentStep);
    }
    
    // Show new step
    const newStepElement = document.getElementById(`step${step}`);
    if (newStepElement) {
        newStepElement.classList.add('active');
        console.log('Showed step:', step);
    } else {
        console.error('Could not find step element:', `step${step}`);
        return;
    }
    
    // Update current step
    currentStep = step;
    console.log('Updated current step to:', currentStep);
    
    // Update step counter
    updateStepCounter();
    
    // Scroll to top
    window.scrollTo(0, 0);
    
    console.log('=== STEP CHANGE COMPLETE ===');
}

function updateStepCounter() {
    console.log('=== UPDATING STEP COUNTER ===');
    
    const currentStepElement = document.getElementById('currentStepNumber');
    const totalStepsElement = document.getElementById('totalStepsNumber');
    
    if (currentStepElement) {
        currentStepElement.textContent = currentStep;
        console.log('Updated step counter to:', currentStep);
    } else {
        console.error('Could not find currentStepNumber element');
    }
    
    if (totalStepsElement) {
        totalStepsElement.textContent = totalSteps;
        console.log('Updated total steps to:', totalSteps);
    } else {
        console.error('Could not find totalStepsNumber element');
    }
    
    console.log('=== STEP COUNTER UPDATE COMPLETE ===');
}

function addSiblingEntry() {
    const siblingContainer = document.getElementById('siblingContainer');
    if (!siblingContainer) return;
    
    const siblingCount = siblingContainer.children.length + 1;
    
    const siblingEntry = document.createElement('div');
    siblingEntry.className = 'sibling-entry';
    siblingEntry.innerHTML = `
        <div class="form-row">
            <div class="form-group">
                <label for="siblingName${siblingCount}">Name</label>
                <input type="text" id="siblingName${siblingCount}" name="siblingName[]">
            </div>
            <div class="form-group">
                <label for="siblingAge${siblingCount}">Age</label>
                <input type="number" id="siblingAge${siblingCount}" name="siblingAge[]" min="0" max="25">
            </div>
            <div class="form-group">
                <label for="siblingSchool${siblingCount}">School</label>
                <input type="text" id="siblingSchool${siblingCount}" name="siblingSchool[]">
            </div>
            <div class="form-group">
                <label for="siblingRelationship${siblingCount}">Relationship</label>
                <input type="text" id="siblingRelationship${siblingCount}" name="siblingRelationship[]">
            </div>
        </div>
    `;
    
    siblingContainer.appendChild(siblingEntry);
}

function submitForm() {
    console.log('=== SUBMITTING FORM ===');
    
    // Collect form data
    const formData = collectFormData();
    
    // Show success message
    const successMessage = document.getElementById('successMessage');
    if (successMessage) {
        successMessage.style.display = 'block';
        window.scrollTo(0, 0);
    }
    
    console.log('Form submitted successfully');
    console.log('Form data:', formData);
}

function collectFormData() {
    console.log('=== COLLECTING FORM DATA ===');
    
    // This is a simplified version - collect the essential data
    const data = {
        personalInfo: {
            firstName: getFieldValue('firstName'),
            lastName: getFieldValue('lastName'),
            middleName: getFieldValue('middleName'),
            dateOfBirth: getFieldValue('dateOfBirth'),
            gender: getFieldValue('gender'),
            nationality: getFieldValue('nationality'),
            // ... add other fields as needed
        },
        contactInfo: {
            address: {
                streetNumber: getFieldValue('streetNumber'),
                streetName: getFieldValue('streetName'),
                city: getFieldValue('city'),
                state: getFieldValue('state'),
                country: getFieldValue('country'),
                postalCode: getFieldValue('postalCode')
            },
            phone: getFieldValue('phone'),
            email: getFieldValue('email')
        }
        // ... add other sections as needed
    };
    
    return data;
}

function getFieldValue(fieldId) {
    const element = document.getElementById(fieldId);
    return element ? element.value : '';
}

// Test function
window.testFormElements = function() {
    console.log('=== TESTING ALL FORM ELEMENTS ===');
    
    // Test all step containers
    for (let i = 1; i <= 11; i++) {
        const stepElement = document.getElementById(`step${i}`);
        console.log(`Step ${i} container:`, !!stepElement);
    }
    
    // Test all next buttons
    for (let i = 1; i <= 11; i++) {
        const nextBtn = document.getElementById(`nextBtn${i}`);
        console.log(`Next button ${i}:`, !!nextBtn);
    }
    
    console.log('=== TEST COMPLETE ===');
};

// Global validation function for use by submitRegistrationForm
window.validateStep = function(step) {
    return canProceedFromStep(step);
};

// Global success message function for use by submitRegistrationForm
window.showSuccessMessage = function(responseData) {
    // Create a modal popup with the response data
    const modal = document.createElement('div');
    modal.className = 'success-modal-overlay';
    modal.innerHTML = `
        <div class="success-modal">
            <div class="success-modal-header">
                <i class="fas fa-check-circle success-icon"></i>
                <h3>Application Submitted Successfully!</h3>
            </div>
            <div class="success-modal-content">
                <div class="success-details">
                    <div class="detail-row">
                        <span class="detail-label">Application ID:</span>
                        <span class="detail-value">${responseData.data.admissionId}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Student Name:</span>
                        <span class="detail-value">${responseData.data.studentName}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Desired Class:</span>
                        <span class="detail-value">${responseData.data.desiredClass}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Academic Year:</span>
                        <span class="detail-value">${responseData.data.academicYear}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Status:</span>
                        <span class="detail-value status-${responseData.data.status}">${responseData.data.status.toUpperCase()}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Submitted:</span>
                        <span class="detail-value">${new Date(responseData.data.submittedAt).toLocaleString()}</span>
                    </div>
                </div>
                <div class="success-message">
                    <p><strong>${responseData.message}</strong></p>
                    <p>Your application has been received and is being processed. You will be contacted soon with further instructions.</p>
                </div>
            </div>
            <div class="success-modal-footer">
                <button type="button" class="btn btn-primary" onclick="closeSuccessModal()">Close</button>
                <button type="button" class="btn btn-secondary" onclick="printApplication()">Print Application</button>
            </div>
        </div>
    `;
    
    // Add modal to page
    document.body.appendChild(modal);
    
    // Add CSS for the modal
    if (!document.getElementById('success-modal-styles')) {
        const style = document.createElement('style');
        style.id = 'success-modal-styles';
        style.textContent = `
            .success-modal-overlay {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.5);
                display: flex;
                justify-content: center;
                align-items: center;
                z-index: 10000;
                animation: fadeIn 0.3s ease;
            }
            
            .success-modal {
                background: white;
                border-radius: 12px;
                max-width: 500px;
                width: 90%;
                max-height: 80vh;
                overflow-y: auto;
                box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
                animation: slideIn 0.3s ease;
            }
            
            .success-modal-header {
                background: linear-gradient(135deg, #28a745, #20c997);
                color: white;
                padding: 20px;
                text-align: center;
                border-radius: 12px 12px 0 0;
            }
            
            .success-icon {
                font-size: 48px;
                margin-bottom: 10px;
                display: block;
            }
            
            .success-modal-header h3 {
                margin: 0;
                font-size: 24px;
                font-weight: 600;
            }
            
            .success-modal-content {
                padding: 20px;
            }
            
            .success-details {
                background: #f8f9fa;
                border-radius: 8px;
                padding: 15px;
                margin-bottom: 20px;
            }
            
            .detail-row {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 8px 0;
                border-bottom: 1px solid #e9ecef;
            }
            
            .detail-row:last-child {
                border-bottom: none;
            }
            
            .detail-label {
                font-weight: 600;
                color: #495057;
            }
            
            .detail-value {
                color: #212529;
                text-align: right;
            }
            
            .status-pending {
                background: #fff3cd;
                color: #856404;
                padding: 4px 8px;
                border-radius: 4px;
                font-size: 12px;
                font-weight: 600;
            }
            
            .status-approved {
                background: #d4edda;
                color: #155724;
                padding: 4px 8px;
                border-radius: 4px;
                font-size: 12px;
                font-weight: 600;
            }
            
            .status-rejected {
                background: #f8d7da;
                color: #721c24;
                padding: 4px 8px;
                border-radius: 4px;
                font-size: 12px;
                font-weight: 600;
            }
            
            .success-message {
                text-align: center;
                color: #495057;
            }
            
            .success-message p {
                margin: 10px 0;
            }
            
            .success-modal-footer {
                padding: 20px;
                border-top: 1px solid #e9ecef;
                display: flex;
                gap: 10px;
                justify-content: center;
            }
            
            .success-modal-footer .btn {
                padding: 10px 20px;
                border: none;
                border-radius: 6px;
                cursor: pointer;
                font-weight: 500;
                transition: all 0.3s ease;
            }
            
            .btn-primary {
                background: #007bff;
                color: white;
            }
            
            .btn-primary:hover {
                background: #0056b3;
            }
            
            .btn-secondary {
                background: #6c757d;
                color: white;
            }
            
            .btn-secondary:hover {
                background: #545b62;
            }
            
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
            
            @keyframes slideIn {
                from { 
                    opacity: 0;
                    transform: translateY(-50px) scale(0.9);
                }
                to { 
                    opacity: 1;
                    transform: translateY(0) scale(1);
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    // Scroll to top of page
    window.scrollTo(0, 0);
};

// Function to close the success modal
window.closeSuccessModal = function() {
    const modal = document.querySelector('.success-modal-overlay');
    if (modal) {
        modal.remove();
    }
};

// Function to print the application (placeholder)
window.printApplication = function() {
    alert('Print functionality will be implemented soon!');
    // You can implement actual print functionality here
};

// Image upload functionality
let uploadedImages = {}; // Store Cloudinary URLs

function setupImageUpload(uploadElementId, fileInputId, previewElementId) {
    const uploadElement = document.getElementById(uploadElementId);
    const fileInput = document.getElementById(fileInputId);
    const previewElement = document.getElementById(previewElementId);

    if (!uploadElement || !fileInput || !previewElement) {
        console.warn(`Image upload elements not found for ${fileInputId}`);
        return;
    }

    uploadElement.addEventListener('click', () => fileInput.click());

    fileInput.addEventListener('change', function() {
        if (this.files && this.files[0]) {
            const file = this.files[0];

            // Check file size (400KB max)
            if (file.size > 400 * 1024) {
                alert('Image size must be less than 400KB. Please choose a smaller image.');
                this.value = '';
                return;
            }

            // Show upload progress
            showUploadProgress(previewElement, fileInputId);

            // Upload to Cloudinary
            uploadToCloudinary(file, fileInputId, previewElement);
        }
    });
}

function showUploadProgress(previewElement, fileInputId) {
    previewElement.innerHTML = `
        <div class="upload-progress">
            <div class="upload-progress-bar" style="width: 0%"></div>
        </div>
        <div class="upload-status upload-info">Uploading...</div>
    `;
    previewElement.style.display = 'block';
}

async function uploadToCloudinary(file, fileInputId, previewElement) {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', 'school_management'); // Your Cloudinary upload preset
    formData.append('folder', 'student_registration'); // Optional: organize uploads in folders

    try {
        const response = await fetch('https://api.cloudinary.com/v1_1/dor0zvihv/image/upload', {
            method: 'POST',
            body: formData
        });

        if (!response.ok) {
            throw new Error('Upload failed');
        }

        const result = await response.json();

        // Store the Cloudinary URL
        uploadedImages[fileInputId] = result.secure_url;

        // Show success and preview
        previewElement.innerHTML = `
            <img src="${result.secure_url}" alt="Preview" style="max-width: 100%; max-height: 150px; border-radius: 6px; border: 1px solid #ddd;">
            <div class="upload-status upload-success">✓ Upload successful</div>
            <div class="file-info">
                <div>File: ${file.name}</div>
                <div>Size: ${(file.size / 1024).toFixed(1)} KB</div>
                <div>Format: ${result.format}</div>
            </div>
        `;

    } catch (error) {
        console.error('Upload error:', error);

        // Fallback to base64 if Cloudinary fails
        const reader = new FileReader();
        reader.onload = function(e) {
            uploadedImages[fileInputId] = e.target.result;
            previewElement.innerHTML = `
                <img src="${e.target.result}" alt="Preview" style="max-width: 100%; max-height: 150px; border-radius: 6px; border: 1px solid #ddd;">
                <div class="upload-status upload-warning">⚠ Local storage (Cloudinary failed)</div>
            `;
        };
        reader.readAsDataURL(file);
    }
}

// Make uploadedImages available globally for form submission
window.uploadedImages = uploadedImages;
