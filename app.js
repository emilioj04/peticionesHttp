document.getElementById("btnGetOk").addEventListener("click", () => {
    realizarGet("https://jsonplaceholder.typicode.com/posts/1", "GET");
});

document.getElementById("btnGetFail").addEventListener("click", () => {
    realizarGet("https://badcors.com/api", "GET");  // Siempre falla por CORS
});


function realizarGet(url, metodo) {
    const inicio = performance.now();

    fetch(url, { method: metodo })
        .then(response => {
            const tiempo = (performance.now() - inicio).toFixed(2);

            console.log("URL solicitada:", url);
            console.log("Método usado:", metodo);
            console.log("Código de estado:", response.status);
            console.log("Tiempo de respuesta:", tiempo + " ms");

            return response.json();
        })
        .then(data => {
            document.getElementById("resultado").innerHTML =
                `<pre>${JSON.stringify(data, null, 2)}</pre>`;
        })
        .catch(error => {
            console.error("Error en la petición:", error);

            document.getElementById("resultado").innerHTML =
                `<p style="color:red;">Error al realizar la petición: ${error.message}<br>(Probablemente CORS fue bloqueado)</p>`;
        });
}
