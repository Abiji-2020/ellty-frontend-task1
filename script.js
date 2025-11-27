document.addEventListener('DOMContentLoaded', () => {
    const allPagesCheckbox = document.getElementById('all-pages');
    const pageCheckboxes = document.querySelectorAll('.page-checkbox');

    function toggleCheckbox(row, checkbox) {
        row.addEventListener('click', (e) => {
            if (e.target === checkbox || e.target.closest('.custom-checkbox')) {
                return;
            }

            checkbox.checked = !checkbox.checked;
            checkbox.dispatchEvent(new Event('change'));
        });
    }

    const allPagesRow = document.querySelector('.header-row');
    toggleCheckbox(allPagesRow, allPagesCheckbox);

    allPagesCheckbox.addEventListener('change', (e) => {
        const isChecked = e.target.checked;
        pageCheckboxes.forEach(checkbox => {
            checkbox.checked = isChecked;
        });
    });

    const pageRows = document.querySelectorAll('.page-row');
    pageRows.forEach((row, index) => {
        const checkbox = pageCheckboxes[index];
        toggleCheckbox(row, checkbox);

        checkbox.addEventListener('change', () => {
            const allChecked = Array.from(pageCheckboxes).every(cb => cb.checked);
            const someChecked = Array.from(pageCheckboxes).some(cb => cb.checked);

            allPagesCheckbox.checked = allChecked;

            if (someChecked && !allChecked) {
                allPagesCheckbox.indeterminate = true;
            } else {
                allPagesCheckbox.indeterminate = false;
            }
        });
    });

    const doneButton = document.querySelector('.done-button');
    doneButton.addEventListener('click', () => {
        const selectedPages = [];
        pageCheckboxes.forEach((cb, index) => {
            if (cb.checked) {
                selectedPages.push(`Page ${index + 1}`);
            }
        });
        alert(`Selected: ${selectedPages.length > 0 ? selectedPages.join(', ') : 'None'}`);
    });
});
