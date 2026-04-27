console.log("hello???")

function init() {
    // set up family accordions
    let familyButtons = document.querySelectorAll('.family-section-toggle');

    familyButtons.forEach(el => el.addEventListener('click', () => {
        el.querySelector('.fa-caret-right').classList.toggle("expanded");
        el.nextElementSibling.classList.toggle("visible");
    }));

    // set up table of contents dropdown
    let tocButton = document.querySelector('.toggle-content-nav');
    tocButton.addEventListener('click', () => {
        tocButton.querySelector('.fa-chevron-down').classList.toggle("reverse");
        tocButton.nextElementSibling.classList.toggle("expanded");
    });

    FlexMasonry.init(
        '.gallery-container',
        {
            responsive: true,
            breakpointCols: {
                'min-width: 1000px': 2,
                'min-width: 918px': 1,
                'min-width: 550px': 2,
                'max-width: 549px': 1
            },
        }
    );
}

init();