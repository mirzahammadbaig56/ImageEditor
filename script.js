let Filters = {
    brightness: {
        value: 100,
        min: 0,
        max: 200,
        unit: "%"
    },
    contrast: {
        value: 100,
        min: 0,
        max: 200,
        unit: "%"
    },
    saturation: {
        value: 100,
        min: 0,
        max: 200,
        unit: "%"
    },
    hueRotation: {
        value: 0,
        min: 0,
        max: 360,
        unit: "deg"
    },
    blur: {
        value: 0,
        min: 0,
        max: 20,
        unit: "px"
    },
    grayScale: {
        value: 0,
        min: 0,
        max: 100,
        unit: "%"
    },
    opacity: {
        value: 100,
        min: 0,
        max: 100,
        unit: "%"
    },
    sepia: {
        value: 0,
        min: 0,
        max: 100,
        unit: "%"
    },
    invert: {
        value: 0,
        min: 0,
        max: 100,
        unit: "%"
    }
}

const Presets = {
    Vintage: {
        brightness: 108,
        contrast: 92,
        saturation: 82,
        hueRotation: 8,
        blur: 0,
        grayScale: 8,
        opacity: 100,
        sepia: 35,
        invert: 0
    },
    Cinematic: {
        brightness: 95,
        contrast: 140,
        saturation: 85,
        hueRotation: 0,
        blur: 0,
        grayScale: 0,
        opacity: 100,
        sepia: 8,
        invert: 0
    },
    Vibrant: {
        brightness: 105,
        contrast: 115,
        saturation: 160,
        hueRotation: 0,
        blur: 0,
        grayScale: 0,
        opacity: 100,
        sepia: 0,
        invert: 0
    },
    Dreamy: {
        brightness: 112,
        contrast: 88,
        saturation: 125,
        hueRotation: 5,
        blur: 2,
        grayScale: 0,
        opacity: 100,
        sepia: 10,
        invert: 0
    },
    Warm: {
        brightness: 106,
        contrast: 105,
        saturation: 125,
        hueRotation: 18,
        blur: 0,
        grayScale: 0,
        opacity: 100,
        sepia: 12,
        invert: 0
    },
    Cool: {
        brightness: 98,
        contrast: 108,
        saturation: 115,
        hueRotation: 190,
        blur: 0,
        grayScale: 0,
        opacity: 100,
        sepia: 0,
        invert: 0
    },
    BlackWhite: {
        brightness: 102,
        contrast: 135,
        saturation: 0,
        hueRotation: 0,
        blur: 0,
        grayScale: 100,
        opacity: 100,
        sepia: 0,
        invert: 0
    },
    Antique: {
        brightness: 108,
        contrast: 90,
        saturation: 75,
        hueRotation: 12,
        blur: 0,
        grayScale: 15,
        opacity: 100,
        sepia: 55,
        invert: 0
    },
    Neon: {
        brightness: 115,
        contrast: 145,
        saturation: 190,
        hueRotation: 25,
        blur: 0,
        grayScale: 0,
        opacity: 100,
        sepia: 0,
        invert: 0
    },
    Soft: {
        brightness: 108,
        contrast: 90,
        saturation: 95,
        hueRotation: 0,
        blur: 1,
        grayScale: 0,
        opacity: 100,
        sepia: 5,
        invert: 0
    },
};

const DefaultFilters = JSON.parse(JSON.stringify(Filters));
const filtersContainer = document.querySelector(".filters");
const imageCanvas = document.querySelector("#image-canvas");
const canvasCTX = imageCanvas.getContext("2d");
const imgInput = document.querySelector("#img-input");
const reset = document.querySelector("#reset-btn");
const download = document.querySelector("#download-btn");
const presetsBtn = document.querySelector(".presets");
const modalOverlay = document.querySelector(".modal-overlay");
const modalContainer = document   .querySelector(".modal");

let file = null;
let image = null;

function createFilterElement(name, value, min, max, unit = "%") {
    let filter = document.createElement("div");
    filter.classList.add("filter");

    let labelRow = document.createElement("div");
    labelRow.classList.add("filter-label-row");

    let p = document.createElement("p");
    p.textContent = name;

    let valueDisplay = document.createElement("span");
    valueDisplay.classList.add("filter-value");
    valueDisplay.textContent = `${value}${unit}`;

    labelRow.appendChild(p);
    labelRow.appendChild(valueDisplay);

    let input = document.createElement("input");
    input.type = "range";
    input.value = value;
    input.min = min;
    input.max = max;

    filter.appendChild(labelRow);
    filter.appendChild(input);

    input.addEventListener("input", ev => {
        Filters[name].value = input.value;
        valueDisplay.textContent = `${input.value}${unit}`;
        applyFilters();
    })

    return filter;
}

function createFilters() {
    Object.keys(Filters).forEach(key => {
        let filter = createFilterElement(key, Filters[key].value, Filters[key].min, Filters[key].max, Filters[key].unit);
        filtersContainer.appendChild(filter);
    })
}

createFilters();

imgInput.addEventListener("change", event => {
    file = event.target.files[0];

    const placeholder = document.querySelector(".placeholder");
    placeholder.style.display = "none";
    imageCanvas.removeAttribute("hidden");

    const img = new Image();
    img.src = URL.createObjectURL(file);

    img.onload = () => {
        image = img;
        imageCanvas.height = img.height;
        imageCanvas.width = img.width;
        resetFilters();
        canvasCTX.drawImage(img, 0, 0);
    }
})

function applyFilters() {
    if (!image) return;
    canvasCTX.clearRect(0, 0, imageCanvas.width, imageCanvas.height);
    canvasCTX.filter = `
    brightness(${Filters.brightness.value}${Filters.brightness.unit})
    contrast(${Filters.contrast.value}${Filters.contrast.unit})
    saturate(${Filters.saturation.value}${Filters.saturation.unit})
    hue-rotate(${Filters.hueRotation.value}${Filters.hueRotation.unit})
    blur(${Filters.blur.value}${Filters.blur.unit})
    grayscale(${Filters.grayScale.value}${Filters.grayScale.unit})
    opacity(${Filters.opacity.value}${Filters.opacity.unit})
    sepia(${Filters.sepia.value}${Filters.sepia.unit})
    invert(${Filters.invert.value}${Filters.invert.unit})
`;
    canvasCTX.drawImage(image, 0, 0);
}

function resetFilters() {
    Object.keys(DefaultFilters).forEach(key => {
        Filters[key].value = DefaultFilters[key].value;
    });
    filtersContainer.innerHTML = "";
    createFilters();
}

reset.addEventListener("click", () => {
    resetFilters();
    applyFilters();
})

download.addEventListener("click", () => {
    let fileName = prompt("Enter file name:", "edited-image");

    if (!fileName) return;
    let link = document.createElement("a");
    link.download = fileName + ".png";
    link.href = imageCanvas.toDataURL();
    link.click();
})

presetsBtn.addEventListener("click", () => {
    modalOverlay.classList.add("active");
    modalContainer.innerHTML = "";

    Object.keys(Presets).forEach(key => {
        let btn = document.createElement("button");
        btn.textContent = key;
        modalContainer.appendChild(btn);

        btn.addEventListener("click", () => {
            const preset = Presets[key];
            Object.keys(preset).forEach(filterName => {
                Filters[filterName].value = preset[filterName];
            })
            applyFilters();
            filtersContainer.innerHTML = "";
            createFilters();
            modalOverlay.classList.remove("active");
        })
    })

    modalOverlay.addEventListener("click", () => {
        modalOverlay.classList.remove("active");
    })

})
