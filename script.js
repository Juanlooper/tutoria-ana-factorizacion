const practiceData = {
    "practice-1": [ // Diferencia de cuadrados
        { q: "m^2 - 100", a: "(m - 10)(m + 10)" },
        { q: "9x^2 - 16", a: "(3x - 4)(3x + 4)" },
        { q: "49a^2 - 1", a: "(7a - 1)(7a + 1)" },
        { q: "64x^2 - 25y^2", a: "(8x - 5y)(8x + 5y)" },
        { q: "1 - 36b^2", a: "(1 - 6b)(1 + 6b)" },
        { q: "100m^4 - 81", a: "(10m^2 - 9)(10m^2 + 9)" },
        { q: "x^2 - 144", a: "(x - 12)(x + 12)" },
        { q: "4a^2 - 81b^2", a: "(2a - 9b)(2a + 9b)" },
        { q: "16x^6 - 9", a: "(4x^3 - 3)(4x^3 + 3)", step: "Paso a paso: Raíz cuadrada de $16x^6$ es $4x^3$. Raíz cuadrada de $9$ es $3$. Se suman y se restan en los paréntesis." },
        { q: "225 - y^2", a: "(15 - y)(15 + y)" }
    ],
    "practice-2": [ // Cubos
        { q: "a^3 + 8", a: "(a + 2)(a^2 - 2a + 4)" },
        { q: "x^3 - 1", a: "(x - 1)(x^2 + x + 1)" },
        { q: "27y^3 + 64", a: "(3y + 4)(9y^2 - 12y + 16)" },
        { q: "125m^3 - 8n^3", a: "(5m - 2n)(25m^2 + 10mn + 4n^2)" },
        { q: "343 - a^3", a: "(7 - a)(49 + 7a + a^2)" },
        { q: "8x^3 + 125y^3", a: "(2x + 5y)(4x^2 - 10xy + 25y^2)" },
        { q: "m^6 - 27", a: "(m^2 - 3)(m^4 + 3m^2 + 9)", step: "Paso a paso: Raíz cúbica de $m^6$ es $m^2$. El cuadrado del primero para el trinomio es $(m^2)^2 = m^4$." },
        { q: "64a^3 - 1", a: "(4a - 1)(16a^2 + 4a + 1)" },
        { q: "x^3y^3 + 8", a: "(xy + 2)(x^2y^2 - 2xy + 4)", step: "Paso a paso: Raíz cúbica de $x^3y^3$ es $xy$. El cuadrado es $(xy)^2 = x^2y^2$." },
        { q: "1000 - y^3", a: "(10 - y)(100 + 10y + y^2)" }
    ],
    "practice-3": [ // Trinomio x2
        { q: "x^2 + 8x + 15", a: "(x + 5)(x + 3)" },
        { q: "y^2 - 11y + 24", a: "(y - 8)(y - 3)" },
        { q: "m^2 + 2m - 35", a: "(m + 7)(m - 5)" },
        { q: "a^2 - 5a - 14", a: "(a - 7)(a + 2)" },
        { q: "x^2 + 10x + 16", a: "(x + 8)(x + 2)" },
        { q: "n^2 - 9n + 8", a: "(n - 8)(n - 1)" },
        { q: "x^2 + x - 42", a: "(x + 7)(x - 6)" },
        { q: "y^2 - 7y - 30", a: "(y - 10)(y + 3)" },
        { q: "p^2 + 12p + 20", a: "(p + 10)(p + 2)" },
        { q: "x^2 - 3x - 40", a: "(x - 8)(x + 5)", step: "Paso a paso: Los signos son distintos $(+, -)$. Buscamos dos números que multiplicados den $-40$ y restados den $-3$. Estos son $-8$ y $5$." }
    ],
    "practice-4": [ // Trinomio ax2
        { q: "2x^2 + 5x + 3", a: "(2x + 3)(x + 1)" },
        { q: "3a^2 - 7a + 2", a: "(3a - 1)(a - 2)" },
        { q: "5m^2 + 13m - 6", a: "(5m - 2)(m + 3)" },
        { q: "4x^2 - 15x - 4", a: "(4x + 1)(x - 4)" },
        { q: "6y^2 + 11y + 4", a: "(3y + 4)(2y + 1)" },
        { q: "2x^2 + 3x - 2", a: "(2x - 1)(x + 2)" },
        { q: "7a^2 - 10a + 3", a: "(7a - 3)(a - 1)" },
        { q: "8x^2 - 14x + 3", a: "(4x - 1)(2x - 3)", step: "Paso a paso (Aspa): Factores de $8x^2$ son $(4x, 2x)$. Factores de $3$ son $(-1, -3)$. Multiplicamos cruzado: $4x(-3) + 2x(-1) = -12x - 2x = -14x$." },
        { q: "3m^2 + 8m + 4", a: "(3m + 2)(m + 2)" },
        { q: "10x^2 - 11x - 6", a: "(5x + 2)(2x - 3)", step: "Paso a paso (Aspa): Factores de $10x^2$ son $(5x, 2x)$. Factores de $-6$ son $(2, -3)$. Multiplicamos cruzado: $5x(-3) + 2x(2) = -15x + 4x = -11x$." }
    ]
};

document.addEventListener("DOMContentLoaded", () => {
    // Generar problemas de práctica dinámicamente
    for (const [containerId, problems] of Object.entries(practiceData)) {
        const container = document.getElementById(containerId);
        if (!container) continue;

        problems.forEach((item, index) => {
            const el = document.createElement("div");
            el.className = "practice-item";
            
            // Usamos MathJax delimiters $$...$$
            let htmlContent = `
                <div class="practice-question">$$${item.q}$$</div>
                <button class="btn-show" onclick="toggleAnswer(this)">Mostrar Respuesta</button>
                <div class="practice-answer">
                    <div class="answer-final">$$${item.a}$$</div>
            `;
            
            if (item.step) {
                htmlContent += `<div class="answer-step">${item.step}</div>`;
            }
            
            htmlContent += `</div>`;
            el.innerHTML = htmlContent;
            container.appendChild(el);
        });
    }

    // Le decimos a MathJax que procese los nuevos elementos si ya está cargado
    if (window.MathJax) {
        MathJax.typesetPromise();
    }
});

// Función global para el botón
window.toggleAnswer = function(btn) {
    const answerDiv = btn.nextElementSibling;
    if (answerDiv.classList.contains('visible')) {
        answerDiv.classList.remove('visible');
        btn.textContent = "Mostrar Respuesta";
    } else {
        answerDiv.classList.add('visible');
        btn.textContent = "Ocultar Respuesta";
    }
};
