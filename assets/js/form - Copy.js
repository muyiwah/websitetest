


/*
document.addEventListener('DOMContentLoaded', function() {
            const form = document.getElementById('studentRegistration');
            const sections = document.querySelectorAll('.form-section');
            const progressBar = document.querySelector('.progress');
            const prevBtn = document.getElementById('prevBtn');
            const nextBtn = document.getElementById('nextBtn');
            const submitBtn = document.getElementById('submitBtn');
            let currentSection = 0;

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

            function showSection(sectionIndex) {
                sections.forEach((section, index) => {
                    section.classList.toggle('active', index === sectionIndex);
                });
                updateButtons();
                updateProgress();
            }

            prevBtn.addEventListener('click', () => {
                if (currentSection > 0) {
                    currentSection--;
                    showSection(currentSection);
                }
            });

            nextBtn.addEventListener('click', () => {
                if (currentSection < sections.length - 1) {
                    currentSection++;
                    showSection(currentSection);
                }
            });

            form.addEventListener('submit', (e) => {
                e.preventDefault();
                // Add your form submission logic here
                alert('Form submitted successfully!');
            });

            // Initialize
            updateButtons();
            updateProgress();
        });

        */


/*
document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('studentRegistration');
    const allSections = document.querySelectorAll('.form-section');
    const sections = Array.from(allSections).filter(section => section.hasAttribute('data-section'));
    const progressBar = document.querySelector('.progress');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const submitBtn = document.getElementById('submitBtn');
    let currentSection = 0;

    const addSiblingBtnContainer = document.createElement('div');
    const siblingWrapper = document.createElement('div');
    siblingWrapper.id = 'siblingWrapper';

    // Insert below "childSibling" field
    const childSiblingField = document.getElementById('childSibling');
    childSiblingField.parentElement.appendChild(addSiblingBtnContainer);
    childSiblingField.parentElement.appendChild(siblingWrapper);

    // === IMAGE PREVIEW HANDLING ===
    function addImagePreviewHandler(inputId) {
        const input = document.getElementById(inputId);
        if (!input) return;

        input.type = 'file';
        input.accept = 'image/*';

        const preview = document.createElement('img');
        preview.style.maxWidth = '100px';
        preview.style.marginTop = '10px';
        input.parentElement.appendChild(preview);

        input.addEventListener('change', function () {
            const file = input.files[0];
            if (file) {
                preview.src = URL.createObjectURL(file);
                preview.style.display = 'block';
            } else {
                preview.style.display = 'none';
            }
        });
    }

    addImagePreviewHandler('childProfileImage');
    addImagePreviewHandler('childIDPhoto');

    // === MULTI-STEP NAVIGATION ===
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

    function showSection(index) {
        sections.forEach((section, i) => {
            section.classList.toggle('active', i === index);
        });
        updateButtons();
        updateProgress();
    }

    prevBtn.addEventListener('click', () => {
        if (currentSection > 0) {
            currentSection--;
            showSection(currentSection);
        }
    });

    nextBtn.addEventListener('click', () => {
        if (currentSection < sections.length - 1) {
            currentSection++;
            showSection(currentSection);
        }
    });

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        alert('Form submitted successfully!');
    });

    showSection(currentSection);

    // === HANDLE "DOES CHILD HAVE SIBLING" ===
    const siblingSelector = document.getElementById('doesChildHasSibling');

    const addSiblingBtn = document.createElement('button');
    addSiblingBtn.textContent = 'Add Sibling';
    addSiblingBtn.type = 'button';
    addSiblingBtn.className = 'btn-next'; // Use same styling
    addSiblingBtn.style.marginTop = '10px';
    addSiblingBtn.style.display = 'none';
    addSiblingBtnContainer.appendChild(addSiblingBtn);

    let siblingCount = 0;

    siblingSelector.addEventListener('change', function () {
        if (this.value === 'yes') {
            addSiblingBtn.style.display = 'block';
        } else {
            addSiblingBtn.style.display = 'none';
        }
    });

    function renumberSiblings() {
        const siblingForms = siblingWrapper.querySelectorAll('.sibling-form');
        siblingForms.forEach((form, index) => {
            const title = form.querySelector('h3');
            title.textContent = `Sibling ${index + 1}`;
        });
    }

    addSiblingBtn.addEventListener('click', function () {
        siblingCount++;

        // Clone the original child section
        const originalSection = document.querySelector('[data-section="1"]');
        const clone = originalSection.cloneNode(true);
        clone.classList.add('sibling-form');

        // Remove fields we don't want duplicated
        const siblingDropdown = clone.querySelector('#doesChildHasSibling');
        const addSiblingField = clone.querySelector('#childSibling');
        if (siblingDropdown) siblingDropdown.parentElement.remove();
        if (addSiblingField) addSiblingField.parentElement.remove();

        // Remove any "Next" buttons accidentally cloned
        const extraNextBtn = clone.querySelector('.btn-next');
        if (extraNextBtn) extraNextBtn.remove();

        // Add title and remove button
        const siblingTitle = document.createElement('h3');
        siblingTitle.textContent = `Sibling ${siblingCount}`;
        siblingTitle.style.marginBottom = '1rem';
        clone.prepend(siblingTitle);

        const removeBtn = document.createElement('button');
        removeBtn.textContent = 'Remove';
        removeBtn.type = 'button';
        removeBtn.style.marginBottom = '1rem';
        removeBtn.style.background = '#cf1f1f';
        removeBtn.style.color = 'white';
        removeBtn.style.border = 'none';
        removeBtn.style.padding = '5px 10px';
        removeBtn.style.borderRadius = '5px';
        removeBtn.style.cursor = 'pointer';
        removeBtn.addEventListener('click', function () {
            clone.remove();
            siblingCount--;
            renumberSiblings();
        });

        clone.insertBefore(removeBtn, clone.children[1]);

        // Clear input values
        const inputs = clone.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            if (input.type === 'file') {
                input.value = '';
                const preview = input.parentElement.querySelector('img');
                if (preview) preview.remove();
            } else {
                input.value = '';
            }
        });

        // Fix duplicate IDs
        const idMap = {};
        clone.querySelectorAll('[id]').forEach(el => {
            const oldId = el.id;
            const newId = `${oldId}_sibling_${siblingCount}`;
            idMap[oldId] = newId;
            el.id = newId;
        });

        clone.querySelectorAll('label[for]').forEach(label => {
            const oldFor = label.getAttribute('for');
            if (idMap[oldFor]) {
                label.setAttribute('for', idMap[oldFor]);
            }
        });

        // Handle image preview for cloned profile image and ID photo
        addImagePreviewHandler(`childProfileImage_sibling_${siblingCount}`);
        addImagePreviewHandler(`childIDPhoto_sibling_${siblingCount}`);

        siblingWrapper.appendChild(clone);
        renumberSiblings();
    });
});

*/



/*

document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('studentRegistration');
    const sections = document.querySelectorAll('.form-section');
    const progressBar = document.querySelector('.progress');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const submitBtn = document.getElementById('submitBtn');
    const addSiblingBtn = document.createElement('button');

    let currentSection = 0;
    let siblingIdCounter = 0;

    // Sibling container
    const siblingContainer = document.createElement('div');
    siblingContainer.id = 'siblingContainer';

    // Place it after the "doesChildHasSibling" question
    const originalSection = document.querySelector('.form-section[data-section="1"]');
    const doesHaveSiblingGroup = originalSection.querySelector('#doesChildHasSibling')?.closest('.form-group');
    if (doesHaveSiblingGroup) {
        doesHaveSiblingGroup.insertAdjacentElement('afterend', siblingContainer);
    }

    // Add "Add Sibling" button
    const siblingButtonWrapper = document.createElement('div');
    siblingButtonWrapper.id = 'addSiblingBtnWrapper';
    siblingButtonWrapper.classList.add('form-group');
    addSiblingBtn.textContent = 'Add Sibling';
    addSiblingBtn.type = 'button';
    addSiblingBtn.style.marginTop = '1rem';
    addSiblingBtn.className = 'btn-next';
    siblingButtonWrapper.appendChild(addSiblingBtn);
    siblingButtonWrapper.style.display = 'none';

    if (doesHaveSiblingGroup) {
        doesHaveSiblingGroup.insertAdjacentElement('afterend', siblingButtonWrapper);
    }

    // Show/hide sibling button
    const doesHaveSiblingSelect = document.getElementById('doesChildHasSibling');
    doesHaveSiblingSelect.addEventListener('change', function () {
        siblingButtonWrapper.style.display = this.value === 'yes' ? 'block' : 'none';
    });

    // Store sibling template
    const siblingTemplate = originalSection.cloneNode(true);
    const cleanSiblingTemplate = () => {
        const clone = siblingTemplate.cloneNode(true);

        // Remove 'doesChildHasSibling' and sibling button group
        const siblingSelectGroup = clone.querySelector('#doesChildHasSibling')?.closest('.form-group');
        if (siblingSelectGroup) siblingSelectGroup.remove();

        const siblingBtnGroup = clone.querySelector('#addSiblingBtnWrapper')?.closest('.form-group');
        if (siblingBtnGroup) siblingBtnGroup.remove();

        // Remove navigation buttons
        ['#nextBtn', '#prevBtn', '#submitBtn'].forEach(btnId => {
            const btn = clone.querySelector(btnId);
            if (btn) btn.remove();
        });

        // Remove existing previews
        clone.querySelectorAll('.image-preview').forEach(el => el.remove());

        return clone;
    };

    // Renumber siblings after add/remove
    const renumberSiblings = () => {
        const wrappers = siblingContainer.querySelectorAll('.sibling-wrapper');
        wrappers.forEach((wrapper, index) => {
            const label = wrapper.querySelector('h3');
            if (label) label.textContent = `Sibling ${index + 1}`;
        });
    };

    // Add Sibling
    addSiblingBtn.addEventListener('click', function () {
        siblingIdCounter++;
        const clone = cleanSiblingTemplate();

        // Clear values and remove required
        clone.querySelectorAll('input, select, textarea').forEach(input => {
            input.required = false;
            input.value = '';
        });

        // Assign unique IDs
        clone.querySelectorAll('[id]').forEach(el => {
            const oldId = el.id;
            el.id = `${oldId}_sibling_${siblingIdCounter}`;
        });

        // Add heading
        const label = document.createElement('h3');
        label.textContent = `Sibling X`; // will be renumbered later
        label.style.marginTop = '2rem';
        label.style.color = 'var(--primary)';

        // Remove button
        const removeBtn = document.createElement('button');
        removeBtn.type = 'button';
        removeBtn.textContent = 'Remove Sibling';
        removeBtn.className = 'btn-prev';
        removeBtn.style.marginTop = '1rem';

        // File upload preview
        const profileImageInput = clone.querySelector('[id^="childProfileImage"]');
        const idPhotoInput = clone.querySelector('[id^="childIDPhoto"]');

        const handlePreview = (inputEl) => {
            inputEl.type = 'file';
            inputEl.accept = 'image/*';
            const preview = document.createElement('img');
            preview.className = 'image-preview';
            preview.style.maxWidth = '150px';
            preview.style.display = 'block';
            preview.style.marginTop = '10px';

            inputEl.addEventListener('change', function () {
                const file = this.files[0];
                if (file) {
                    preview.src = URL.createObjectURL(file);
                    inputEl.after(preview);
                }
            });
        };

        if (profileImageInput) handlePreview(profileImageInput);
        if (idPhotoInput) handlePreview(idPhotoInput);

        // Create wrapper
        const wrapper = document.createElement('div');
        wrapper.className = 'sibling-wrapper';
        wrapper.style.border = '1px solid #ccc';
        wrapper.style.padding = '1rem';
        wrapper.style.marginTop = '1rem';
        wrapper.style.borderRadius = '10px';
        wrapper.style.backgroundColor = '#f9f9f9';

        wrapper.appendChild(label);
        wrapper.appendChild(clone);
        wrapper.appendChild(removeBtn);

        // Remove logic
        removeBtn.addEventListener('click', () => {
            siblingContainer.removeChild(wrapper);
            renumberSiblings();
        });

        siblingContainer.appendChild(wrapper);
        renumberSiblings();
    });

    // Navigation logic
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

    function showSection(sectionIndex) {
        sections.forEach((section, index) => {
            section.classList.toggle('active', index === sectionIndex);
        });
        updateButtons();
        updateProgress();
    }

    prevBtn.addEventListener('click', () => {
        if (currentSection > 0) {
            currentSection--;
            showSection(currentSection);
        }
    });

    nextBtn.addEventListener('click', () => {
        if (currentSection < sections.length - 1) {
            currentSection++;
            showSection(currentSection);
        }
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Form submitted successfully!');
    });

    // Initialize
    updateButtons();
    updateProgress();
});

*/



/*
document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('studentRegistration');
    const allSections = document.querySelectorAll('.form-section');
    const sections = Array.from(allSections).filter(section => section.hasAttribute('data-section'));
    const progressBar = document.querySelector('.progress');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const submitBtn = document.getElementById('submitBtn');
    let currentSection = 0;

    const addSiblingBtnContainer = document.createElement('div');
    const siblingWrapper = document.createElement('div');
    siblingWrapper.id = 'siblingWrapper';

    // Insert below "childSibling" field
    const childSiblingField = document.getElementById('childSibling');
    childSiblingField.parentElement.appendChild(addSiblingBtnContainer);
    childSiblingField.parentElement.appendChild(siblingWrapper);

    // === IMAGE PREVIEW HANDLING ===
    function addImagePreviewHandler(inputId) {
        const input = document.getElementById(inputId);
        if (!input) return;

        input.type = 'file';
        input.accept = 'image/*';

        const preview = document.createElement('img');
        preview.style.maxWidth = '100px';
        preview.style.marginTop = '10px';
        input.parentElement.appendChild(preview);

        input.addEventListener('change', function () {
            const file = input.files[0];
            if (file) {
                preview.src = URL.createObjectURL(file);
                preview.style.display = 'block';
            } else {
                preview.style.display = 'none';
            }
        });
    }

    addImagePreviewHandler('childProfileImage');
    addImagePreviewHandler('childIDPhoto');

    // === MULTI-STEP NAVIGATION ===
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

    function showSection(index) {
        sections.forEach((section, i) => {
            section.classList.toggle('active', i === index);
        });
        updateButtons();
        updateProgress();
    }

    prevBtn.addEventListener('click', () => {
        if (currentSection > 0) {
            currentSection--;
            showSection(currentSection);
        }
    });

    nextBtn.addEventListener('click', () => {
        if (currentSection < sections.length - 1) {
            currentSection++;
            showSection(currentSection);
        }
    });

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        alert('Form submitted successfully!');
    });

    showSection(currentSection);

    // === HANDLE "DOES CHILD HAVE SIBLING" ===
    const siblingSelector = document.getElementById('doesChildHasSibling');

    const addSiblingBtn = document.createElement('button');
    addSiblingBtn.textContent = 'Add Sibling';
    addSiblingBtn.type = 'button';
    addSiblingBtn.className = 'btn-next'; // Use same styling
    addSiblingBtn.style.marginTop = '10px';
    addSiblingBtn.style.display = 'none';
    addSiblingBtnContainer.appendChild(addSiblingBtn);

    let siblingCount = 0;

    siblingSelector.addEventListener('change', function () {
        if (this.value === 'yes') {
            addSiblingBtn.style.display = 'block';
        } else {
            addSiblingBtn.style.display = 'none';
        }
    });

    function renumberSiblings() {
        const siblingForms = siblingWrapper.querySelectorAll('.sibling-form');
        siblingForms.forEach((form, index) => {
            const title = form.querySelector('h3');
            title.textContent = `Sibling ${index + 1}`;
        });
    }

    addSiblingBtn.addEventListener('click', function () {
        siblingCount++;

        // Clone the original child section
        const originalSection = document.querySelector('[data-section="1"]');
        const clone = originalSection.cloneNode(true);
        clone.classList.add('sibling-form');

        // Remove fields we don't want duplicated
        const siblingDropdown = clone.querySelector('#doesChildHasSibling');
        const addSiblingField = clone.querySelector('#childSibling');
        if (siblingDropdown) siblingDropdown.parentElement.remove();
        if (addSiblingField) addSiblingField.parentElement.remove();

        // Remove any "Next" buttons accidentally cloned
        const extraNextBtn = clone.querySelector('.btn-next');
        if (extraNextBtn) extraNextBtn.remove();

        // Add title and remove button
        const siblingTitle = document.createElement('h3');
        siblingTitle.textContent = `Sibling ${siblingCount}`;
        siblingTitle.style.marginBottom = '1rem';
        clone.prepend(siblingTitle);

        const removeBtn = document.createElement('button');
        removeBtn.textContent = 'Remove';
        removeBtn.type = 'button';
        removeBtn.style.marginBottom = '1rem';
        removeBtn.style.background = '#cf1f1f';
        removeBtn.style.color = 'white';
        removeBtn.style.border = 'none';
        removeBtn.style.padding = '5px 10px';
        removeBtn.style.borderRadius = '5px';
        removeBtn.style.cursor = 'pointer';
        removeBtn.addEventListener('click', function () {
            clone.remove();
            siblingCount--;
            renumberSiblings();
        });

        clone.insertBefore(removeBtn, clone.children[1]);

        // Clear input values
        const inputs = clone.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            if (input.type === 'file') {
                input.value = '';
                const preview = input.parentElement.querySelector('img');
                if (preview) preview.remove();
            } else {
                input.value = '';
            }
        });

        // Fix duplicate IDs
        const idMap = {};
        clone.querySelectorAll('[id]').forEach(el => {
            const oldId = el.id;
            const newId = `${oldId}_sibling_${siblingCount}`;
            idMap[oldId] = newId;
            el.id = newId;
        });

        clone.querySelectorAll('label[for]').forEach(label => {
            const oldFor = label.getAttribute('for');
            if (idMap[oldFor]) {
                label.setAttribute('for', idMap[oldFor]);
            }
        });

        // Handle image preview for cloned profile image and ID photo
        addImagePreviewHandler(`childProfileImage_sibling_${siblingCount}`);
        addImagePreviewHandler(`childIDPhoto_sibling_${siblingCount}`);

        siblingWrapper.appendChild(clone);
        renumberSiblings();
    });
});

*/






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

    prevBtn.addEventListener('click', () => {
        if (currentSection > 0) {
            currentSection--;
            showSection(currentSection);
        }
    });

    nextBtn.addEventListener('click', () => {
        if (currentSection < sections.length - 1) {
            currentSection++;
            showSection(currentSection);
        }
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Form submitted successfully!');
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

    // === SIBLING LOGIC (Add / Remove / Renumber) ===

    const doesChildHasSibling = document.getElementById('doesChildHasSibling');
    // Create sibling container after the sibling question
    const siblingContainer = document.createElement('div');
    siblingContainer.id = 'siblingContainer';
    doesChildHasSibling.closest('.form-group').insertAdjacentElement('afterend', siblingContainer);

    const addSiblingBtnWrapper = document.createElement('div');
    addSiblingBtnWrapper.id = 'addSiblingBtnWrapper';
    addSiblingBtnWrapper.className = 'form-group';
    addSiblingBtnWrapper.style.display = 'none';
    const addSiblingBtn = document.createElement('button');
    addSiblingBtn.type = 'button';
    addSiblingBtn.textContent = 'Add Sibling';
    addSiblingBtn.className = 'btn-next';
    addSiblingBtnWrapper.appendChild(addSiblingBtn);
    siblingContainer.parentElement.insertBefore(addSiblingBtnWrapper, siblingContainer);

    doesChildHasSibling.addEventListener('change', function () {
        addSiblingBtnWrapper.style.display = (this.value === 'yes') ? 'block' : 'none';
        if (this.value !== 'yes') {
            // If user deselects sibling = yes, clear existing sibling forms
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
        // Remove sibling controls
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

    addSiblingBtn.addEventListener('click', function () {
        siblingCount++;
        const clone = cleanCloneForSibling();

        // Reset inputs
        clone.querySelectorAll('input, select, textarea').forEach(inp => {
            inp.required = false;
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

        // Add preview to cloned images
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




