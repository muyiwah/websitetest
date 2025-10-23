document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('studentRegistration');
    const allSections = document.querySelectorAll('.form-section');
    // Only take those with a valid data-section (the main steps)
    const sections = Array.from(allSections).filter(section => section.hasAttribute('data-section'));
    const progressBar = document.querySelector('.progress');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const submitBtn = document.getElementById('submitBtn');

    let currentSection = 0;
    let siblingCount = 0;

    console.log("DEBUG: Sections (main steps) count:", sections.length, sections);

    // Show a given section index
    function showSection(index) {
        console.log("DEBUG: showSection called with index:", index);
        sections.forEach((section, i) => {
            if (i === index) {
                section.classList.add('active');
            } else {
                section.classList.remove('active');
            }
        });
        updateButtons();
        updateProgress();
    }

    function updateButtons() {
        prevBtn.style.display = currentSection === 0 ? 'none' : 'block';
        if (currentSection === sections.length - 1) {
            nextBtn.style.display = 'none';
            submitBtn.style.display = 'block';
        } else {
            nextBtn.style.display = 'block';
            submitBtn.style.display = 'none';
        }
    }

    function updateProgress() {
        const progress = ((currentSection + 1) / sections.length) * 100;
        progressBar.style.width = `${progress}%`;
    }

    // VALIDATION FUNCTION
    function validateCurrentSection() {
        const currentSectionElement = sections[currentSection];
        const requiredFields = currentSectionElement.querySelectorAll('[required]');
        let isValid = true;
        
        // Remove previous error messages and styles
        currentSectionElement.querySelectorAll('.error-message').forEach(error => error.remove());
        currentSectionElement.querySelectorAll('.field-error').forEach(field => {
            field.classList.remove('field-error');
        });

        // Check each required field
        requiredFields.forEach(field => {
            const fieldWrapper = field.closest('.form-group');
            
            if (!field.value.trim()) {
                isValid = false;
                
                // Add error class to the field
                field.classList.add('field-error');
                
                // Add error message
                const errorMessage = document.createElement('div');
                errorMessage.className = 'error-message';
                errorMessage.textContent = 'This field is required';
                errorMessage.style.color = '#cf1f1f';
                errorMessage.style.fontSize = '0.8rem';
                errorMessage.style.marginTop = '5px';
                
                if (fieldWrapper) {
                    fieldWrapper.appendChild(errorMessage);
                } else {
                    field.parentNode.appendChild(errorMessage);
                }
            } else {
                field.classList.remove('field-error');
            }
            
            // Special validation for checkboxes in section 6
            if (currentSection === 5 && field.type === 'checkbox' && !field.checked) {
                isValid = false;
                
                const errorMessage = document.createElement('div');
                errorMessage.className = 'error-message';
                errorMessage.textContent = 'This consent is required';
                errorMessage.style.color = '#cf1f1f';
                errorMessage.style.fontSize = '0.8rem';
                errorMessage.style.marginTop = '5px';
                
                const checkboxItem = field.closest('.checkbox-item');
                if (checkboxItem) {
                    checkboxItem.appendChild(errorMessage);
                }
            }
        });

        return isValid;
    }

    prevBtn.addEventListener('click', () => {
        if (currentSection > 0) {
            currentSection--;
            showSection(currentSection);
        }
    });

    nextBtn.addEventListener('click', () => {
        if (currentSection < sections.length - 1) {
            // Validate current section before proceeding
            if (validateCurrentSection()) {
                currentSection++;
                showSection(currentSection);
            } else {
                // Scroll to first error
                const firstError = sections[currentSection].querySelector('.field-error');
                if (firstError) {
                    firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }
        }
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Validate all sections before final submission
        let allValid = true;
        
        // Check all sections for required fields
        sections.forEach((section, index) => {
            const requiredFields = section.querySelectorAll('[required]');
            requiredFields.forEach(field => {
                if (!field.value.trim() || (field.type === 'checkbox' && !field.checked)) {
                    allValid = false;
                }
            });
        });
        
        if (allValid) {
            alert('Form submitted successfully!');
            // Here you would typically send the form data to your server
            // form.submit(); // Uncomment this to actually submit the form
        } else {
            alert('Please fill all required fields before submitting.');
            // Find first section with errors and show it
            sections.forEach((section, index) => {
                const requiredFields = section.querySelectorAll('[required]');
                const hasError = Array.from(requiredFields).some(field => 
                    !field.value.trim() || (field.type === 'checkbox' && !field.checked)
                );
                if (hasError) {
                    currentSection = index;
                    showSection(currentSection);
                    validateCurrentSection(); // Show error messages
                    return;
                }
            });
        }
    });

    // === IMAGE PREVIEW for main child ===
    function setupPreviewFor(inputId) {
        const input = document.getElementById(inputId);
        if (!input) return;
        input.type = 'file';
        input.accept = 'image/*';
        const preview = document.createElement('img');
        preview.style.maxWidth = '150px';
        preview.style.display = 'none';
        preview.style.marginTop = '10px';
        input.parentElement.appendChild(preview);

        input.addEventListener('change', function () {
            const file = this.files[0];
            if (file) {
                preview.src = URL.createObjectURL(file);
                preview.style.display = 'block';
            } else {
                preview.style.display = 'none';
            }
        });
    }
    setupPreviewFor('childProfileImage');
    setupPreviewFor('childIDPhoto');

    // === SIBLING LOGIC - USING EXISTING HTML ELEMENTS ===
    const doesChildHasSibling = document.getElementById('doesChildHasSibling');
    const addSiblingBtnWrapper = document.getElementById('addSiblingBtnWrapper');
    const addSiblingBtn = document.getElementById('addSiblingBtn');
    const siblingContainer = document.getElementById('siblingFormsContainer');

    // Show/hide add sibling button based on selection
    doesChildHasSibling.addEventListener('change', function () {
        addSiblingBtnWrapper.style.display = (this.value === 'yes') ? 'block' : 'none';
        if (this.value !== 'yes') {
            // If user selects "no", clear existing sibling forms
            siblingContainer.innerHTML = '';
            siblingCount = 0;
        }
    });

    function renumberSiblings() {
        const wrappers = siblingContainer.querySelectorAll('.sibling-wrapper');
        wrappers.forEach((w, idx) => {
            const h3 = w.querySelector('h3');
            if (h3) h3.textContent = `Sibling ${idx + 1}`;
        });
    }

    // Create a clean template of the first section to clone
    const originalSection = document.querySelector('.form-section[data-section="1"]');
    const siblingTemplate = originalSection.cloneNode(true);

    function cleanCloneForSibling() {
        const clone = siblingTemplate.cloneNode(true);
        // Remove sibling controls from the clone
        const sgrp = clone.querySelector('#doesChildHasSibling')?.closest('.form-group');
        if (sgrp) sgrp.remove();
        const sibBtnGrp = clone.querySelector('#addSiblingBtnWrapper')?.closest('.form-group');
        if (sibBtnGrp) sibBtnGrp.remove();
        // Remove navigation buttons from clone
        ['#prevBtn', '#nextBtn', '#submitBtn'].forEach(sel => {
            const btn = clone.querySelector(sel);
            if (btn) btn.remove();
        });
        // Remove old previews
        clone.querySelectorAll('img').forEach(img => {
            if (!img.hasAttribute('src')) img.remove();
        });
        return clone;
    }

    // Add sibling functionality
    addSiblingBtn.addEventListener('click', function () {
        siblingCount++;
        const clone = cleanCloneForSibling();

        // Reset inputs and remove required attribute from sibling forms
        clone.querySelectorAll('input, select, textarea').forEach(inp => {
            inp.required = false; // Sibling forms are not required
            if (inp.type === 'file') {
                inp.value = '';
            } else {
                inp.value = '';
            }
        });

        // Fix IDs & labels
        const idMap = {};
        clone.querySelectorAll('[id]').forEach(el => {
            const old = el.id;
            const newid = `${old}_sib_${siblingCount}`;
            idMap[old] = newid;
            el.id = newid;
        });
        clone.querySelectorAll('label[for]').forEach(lab => {
            const oldfor = lab.getAttribute('for');
            if (idMap[oldfor]) lab.setAttribute('for', idMap[oldfor]);
        });

        // Add preview to cloned file inputs
        const prof = clone.querySelector(`[id^="childProfileImage"]`);
        if (prof) {
            prof.type = 'file';
            prof.accept = 'image/*';
            const prev = document.createElement('img');
            prev.style.maxWidth = '150px';
            prev.style.display = 'none';
            prev.style.marginTop = '10px';
            prof.parentElement.appendChild(prev);
            prof.addEventListener('change', function () {
                const file = this.files[0];
                if (file) {
                    prev.src = URL.createObjectURL(file);
                    prev.style.display = 'block';
                } else {
                    prev.style.display = 'none';
                }
            });
        }
        
        const idp = clone.querySelector(`[id^="childIDPhoto"]`);
        if (idp) {
            idp.type = 'file';
            idp.accept = 'image/*';
            const prev = document.createElement('img');
            prev.style.maxWidth = '150px';
            prev.style.display = 'none';
            prev.style.marginTop = '10px';
            idp.parentElement.appendChild(prev);
            idp.addEventListener('change', function () {
                const file = this.files[0];
                if (file) {
                    prev.src = URL.createObjectURL(file);
                    prev.style.display = 'block';
                } else {
                    prev.style.display = 'none';
                }
            });
        }

        // Create wrapper
        const wrapper = document.createElement('div');
        wrapper.className = 'sibling-wrapper';
        wrapper.style.border = '1px solid #ccc';
        wrapper.style.padding = '1rem';
        wrapper.style.marginTop = '1rem';
        wrapper.style.borderRadius = '8px';
        
        const heading = document.createElement('h3');
        heading.textContent = `Sibling ${siblingCount}`;
        wrapper.appendChild(heading);

        // Remove button
        const removeBtn = document.createElement('button');
        removeBtn.type = 'button';
        removeBtn.textContent = 'Remove Sibling';
        removeBtn.style.margin = '0.5rem 0';
        removeBtn.className = 'btn-prev';
        removeBtn.addEventListener('click', () => {
            wrapper.remove();
            siblingCount--;
            renumberSiblings();
        });

        wrapper.appendChild(removeBtn);
        wrapper.appendChild(clone);
        siblingContainer.appendChild(wrapper);
        renumberSiblings();
    });

    // Finally, after setting everything up, show the first section
    showSection(currentSection);
});