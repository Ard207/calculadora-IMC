// Garante que o script só execute após o HTML estar completamente carregado
document.addEventListener('DOMContentLoaded', function() {
    // 1. Seleciona o formulário pelo ID
    const form = document.getElementById('imc-form');
    // 2. Seleciona a div de resultado para manipulação
    const resultadoDiv = document.getElementById('resultado');

    // Adiciona um "ouvinte" de evento para o SUBMIT (envio) do formulário
    if (form) {
        form.addEventListener('submit', function(event) {
            // ESSENCIAL: Impede o comportamento padrão do formulário (recarregar a página)
            event.preventDefault(); 
            
            calcularIMC(); // Chama a função principal de cálculo
        });
    }

    function calcularIMC() {
        // Obter os valores do HTML
        const peso = parseFloat(document.getElementById('peso').value);
        const altura = parseFloat(document.getElementById('altura').value);

        let corDoFundo = '';
        let corDoTexto = '#333'; // Cor padrão do texto

        // 3. Validação robusta
        if (isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
            resultadoDiv.innerHTML = '🚨 Por favor, insira valores válidos e positivos para peso e altura.';
            // Estilo de erro
            corDoFundo = '#f8d7da'; // Vermelho claro para erro
            corDoTexto = '#721c24'; // Texto escuro
            resultadoDiv.style.backgroundColor = corDoFundo;
            resultadoDiv.style.color = corDoTexto;
            return; // Sai da função
        }

        // 4. Cálculo do IMC
        const imc = peso / (altura * altura);

        // 5. Classificação (Lógica Completa e Cores)
        let classificacao = '';
        
        // Tabela de Classificação da OMS
        if (imc < 18.5) {
            classificacao = 'Abaixo do Peso';
            corDoFundo = '#cfe2ff'; // Azul claro
        } else if (imc < 24.9) { 
            classificacao = 'Peso Normal'; 
            corDoFundo = '#d4edda'; // Verde claro (Ideal)
        } else if (imc < 29.9) {
            classificacao = 'Sobrepeso'; 
            corDoFundo = '#fff3cd'; // Amarelo claro
        } else if (imc < 34.9) {
            classificacao = 'Obesidade Grau I'; 
            corDoFundo = '#f8d7da'; // Vermelho claro (Risco)
        } else if (imc < 39.9) {
            classificacao = 'Obesidade Grau II (Severa)'; 
            corDoFundo = '#f5c6cb'; // Vermelho
        } else { 
            classificacao = 'Obesidade Grau III (Mórbida)'; 
            corDoFundo = '#dc3545'; // Vermelho escuro forte
            corDoTexto = '#fff'; // Texto branco para fundo escuro
        }

        // 6. Exibir o resultado final e aplicar estilos
        
        const imcFormatado = imc.toFixed(2); 

        resultadoDiv.innerHTML = `
            Seu IMC é <strong>${imcFormatado}</strong> kg/m². 
            <br>
            Classificação: <strong>${classificacao}</strong>
        `;

        resultadoDiv.style.backgroundColor = corDoFundo; 
        resultadoDiv.style.color = corDoTexto; 
    }
});