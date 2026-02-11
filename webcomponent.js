
class CustomMonthYearPicker extends HTMLElement {

    constructor() {
        super();
        this._value = "";
        this.attachShadow({ mode: "open" });
    }

    connectedCallback() {
        this.render();
    }

    render() {
        const currentYear = new Date().getFullYear();

        this.shadowRoot.innerHTML = `
            <style>
                .container {
                    display: flex;
                    gap: 10px;
                    font-family: Arial, sans-serif;
                }
                select {
                    padding: 6px;
                    font-size: 14px;
                }
            </style>
            <div class="container">
                <select id="month">
                    ${[...Array(12)].map((_, i) => 
                        `<option value="${(i+1).toString().padStart(2,'0')}">
                            ${(i+1).toString().padStart(2,'0')}
                        </option>`).join("")}
                </select>

                <select id="year">
                    ${[...Array(21)].map((_, i) => 
                        `<option value="${currentYear - 10 + i}">
                            ${currentYear - 10 + i}
                        </option>`).join("")}
                </select>
            </div>
        `;

        this.shadowRoot.getElementById("month")
            .addEventListener("change", () => this.updateValue());

        this.shadowRoot.getElementById("year")
            .addEventListener("change", () => this.updateValue());

        this.updateValue();
    }

    updateValue() {
        const month = this.shadowRoot.getElementById("month").value;
        const year = this.shadowRoot.getElementById("year").value;
        this._value = `${month}.${year}`;

        this.dispatchEvent(new CustomEvent("onChange"));
    }

    getValue() {
        return this._value;
    }

    setValue(val) {
        if (!val) return;

        const parts = val.split(".");
        if (parts.length !== 2) return;

        this.shadowRoot.getElementById("month").value = parts[0];
        this.shadowRoot.getElementById("year").value = parts[1];

        this._value = val;
    }
}

customElements.define("custom-month-year-picker", CustomMonthYearPicker);
