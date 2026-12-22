const insertMain = document.querySelector('main')
    , insertButtons = document.querySelector('footer');

const CreateContainer = document.createElement("div");
CreateContainer.id = "container";
insertMain.insertAdjacentElement('beforeend', CreateContainer);


const CreateLeftButton = document.createElement("button");
CreateLeftButton.id = "left";
CreateLeftButton.innerHTML = 
`<svg viewBox="0 0 10 10" width="100%" height="100%">
    <polygon points="
    10,0
    1,5
    10,10
    "
    stroke="blue"
    fill="blue"
    stroke-linejoin="round"
    />
</svg>`;
insertButtons.insertAdjacentElement('beforeend', CreateLeftButton);


const CreateRightButton = document.createElement("button");
CreateRightButton.id = "right";
CreateRightButton.innerHTML = 
`<svg viewBox="0 0 10 10" width="100%" height="100%">
    <polygon points="
    0,0
    9,5
    0,10
    "
    stroke="blue"
    fill="blue"
    stroke-linejoin="round"
    />
</svg>`;
insertButtons.insertAdjacentElement('beforeend', CreateRightButton);