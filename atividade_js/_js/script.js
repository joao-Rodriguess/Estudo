function validarFormulario() {
            let valido = true;


            document.querySelectorAll('.error').forEach(e => e.textContent = '');

     
            const cpfRegex = /^\d{3}\.\d{3}\.\d{3}-\d{2}$/;
            const nomeRegex = /^[A-Za-zÀ-ú\s]{3,}$/;
            const salarioRegex = /^\d+(\.\d{2})?$/;
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

   
            const cpf = document.getElementById('cpf').value;
            if (!cpfRegex.test(cpf)) {
                document.getElementById('cpfError').textContent = 'CPF inválido. Use o formato 000.000.000-00';
                valido = false;
            }

        
            const nome = document.getElementById('nome').value;
            if (!nomeRegex.test(nome)) {
                document.getElementById('nomeError').textContent = 'Nome deve ter pelo menos 3 letras e APENAS LETRAS.';
                valido = false;
            }

            
            const salario = document.getElementById('salario').value;
            if (!salarioRegex.test(salario)) {
                document.getElementById('salarioError').textContent = 'Salário inválido. Ex: 3500.00';
                valido = false;
            }

            
            const email = document.getElementById('email').value;
            if (!emailRegex.test(email)) {
                document.getElementById('emailError').textContent = 'E-mail inválido.';
                valido = false;
            }

            return valido;
        }

        document.getElementById('toggleDark').addEventListener('click', function() {
    document.body.classList.toggle('dark-mode');
});