function validarFormulario() {
            let valido = true;

            // Limpa erros anteriores
            document.querySelectorAll('.error').forEach(e => e.textContent = '');

            // Regex
            const cpfRegex = /^\d{3}\.\d{3}\.\d{3}-\d{2}$/;
            const nomeRegex = /^[A-Za-zÀ-ú\s]{3,}$/;
            const salarioRegex = /^\d+(\.\d{2})?$/;
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            // CPF
            const cpf = document.getElementById('cpf').value;
            if (!cpfRegex.test(cpf)) {
                document.getElementById('cpfError').textContent = 'CPF inválido. Use o formato 000.000.000-00';
                valido = false;
            }

            // Nome
            const nome = document.getElementById('nome').value;
            if (!nomeRegex.test(nome)) {
                document.getElementById('nomeError').textContent = 'Nome deve ter pelo menos 3 letras.';
                valido = false;
            }

            // Endereço
            const endereco = document.getElementById('endereco').value;
            if (endereco.length < 5) {
                document.getElementById('enderecoError').textContent = 'Endereço muito curto.';
                valido = false;
            }

            // Cidade
            const cidade = document.getElementById('cidade').value;
            if (cidade.length < 2) {
                document.getElementById('cidadeError').textContent = 'Cidade inválida.';
                valido = false;
            }

            // Estado
            const estado = document.getElementById('estado').value;
            if (!estado) {
                document.getElementById('estadoError').textContent = 'Selecione um estado.';
                valido = false;
            }

            // Nascimento
            const nascimento = document.getElementById('nascimento').value;
            if (!nascimento) {
                document.getElementById('nascimentoError').textContent = 'Informe a data de nascimento.';
                valido = false;
            }

            // Salário
            const salario = document.getElementById('salario').value;
            if (!salarioRegex.test(salario)) {
                document.getElementById('salarioError').textContent = 'Salário inválido. Ex: 3500.00';
                valido = false;
            }

            // E-mail
            const email = document.getElementById('email').value;
            if (!emailRegex.test(email)) {
                document.getElementById('emailError').textContent = 'E-mail inválido.';
                valido = false;
            }

            return valido;
        }