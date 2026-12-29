
//TEXTO DEL POSTDATA
if(true){
    Text = document.getElementById("PostData_text")
    texto = [
        '¡Te recomiendo el libro "Cuando raya el alba"!¡ES MUY EMOTIVO!',
        '¡Todo fue hecho por una persona en su casa!',
        'Vas a oir "patata" mucho',
        '¡ACTUALIZACIONES CADA POCO!',
        '¿Te gustaría una encuesa para poder decirle al creador lo que quieres?',
        '¿Te gusta los colores de la web?',
        '¿Cres que esta web mola?',
        'Y tú, ¿cúal es tu videojuego de ensueño?',
        'PATATA',
        'NADA POR AQUI',
        'Si presionas "BETA 0.0" y escribes "TONG TONG 312" pasan cosas...'
    ]
    Text.textContent = texto[Math.floor(Math.random() * texto.length)]
}

function codes() {
    code = prompt("Escribá un código")

    if(code == "1234"){
        alert("¿ME VES CARA DE TONTO")
        alert("NO VOY A PONERLO TAN FÁCIL")
    }else if(code == "67" || code == "six seven"){
        alert("6️⃣SIX SEVEN7️⃣")
    }else if(code == "TONG TONG 312"){
        alert("Active modifier, patata's tsunami activate")
        if(true){
            const elements = document.body.getElementsByTagName("*")

            for(let i = 0; i < elements.length; i++){
                const element = elements[i]
                if(element.tagName == "SCRIPT" || element.tagName == "STYLE"){continue}

                for( let J = 0; J < element.childNodes.length; J++){
                    const nodo = element.childNodes[J]

                    if(nodo.nodeType == 3){
                        nodo.nodeValue = '🥔'
                    }
                };
            };
        }
    }else{
        alert("INVALID CODE")
    }
}