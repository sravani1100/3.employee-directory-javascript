
import sheet from '../styles/styles.css' with { type: 'css'};

class SearchBar extends HTMLElement {
    constructor () {
        super();
        this.attachShadow({mode: 'open'});
        this.shadowRoot.adoptedStyleSheets = [sheet];
    }
    async connectedCallback() {
        const response = await fetch('searchbar.html');
        const html = await response.text();
        this.shadowRoot.innerHTML = html;
    }
}
window.customElements.define('search-bar', SearchBar);

class SideBar extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.adoptedStyleSheets = [sheet];
    }

    async connectedCallback() {
        try {
            const response = await fetch('sidebar.html');
            const html = await response.text();
            this.shadowRoot.innerHTML = html;

            // Wait a tiny bit for the browser to "parse" the new HTML
            setTimeout(() =>{
                this.initLogic();
                this.highlightActiveLink();
            } , 0);
        } catch (err) {
            console.error("Could not load sidebar.html:", err);
        }
    }

    initLogic() {
        // Look specifically INSIDE this shadowRoot
        const sidebar = this.shadowRoot.getElementById('sideBar');
        const collapseBtn = this.shadowRoot.getElementById('collapseSidebar');

        console.log('Sidebar found:', sidebar); // Should NOT be null
        console.log('Button found:', collapseBtn); // Should NOT be null

        if (collapseBtn && sidebar) {
            collapseBtn.onclick = () => {
                sidebar.classList.toggle('collapsed');
                console.log('Toggled! Current classes:', sidebar.className);
            };
        } else {
            console.error('Elements not found! Check IDs in sidebar.html');
        }
    }

    highlightActiveLink() {
        const currentPage = window.location.pathname.split("/").pop();
        this.shadowRoot.querySelectorAll(".menu-item").forEach(link => {
            if (link.getAttribute("href") === currentPage) {
                link.classList.add("active");
            }
        });
    }
}
window.customElements.define('side-bar', SideBar);


const alphabetList = document.getElementById('alphabetOrderList');
let activeBtn = null;
//Generates A-Z
for(let i = 65; i <= 90; i++){
    const button = document.createElement("button");
    button.classList = "alpha-btn";
    button.textContent = String.fromCharCode(i);

    //click event
    button.addEventListener("click", () => {
        if(activeBtn) {
            activeBtn.classList.remove("active");
        }
        button.classList.add("active");
        activeBtn = button;
    });
    alphabetList.appendChild(button);
}