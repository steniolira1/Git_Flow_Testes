document.getElementById('cadastro').addEventListener('submit',function(e) {
    e.preventDefault();
    const campos = ['nome','senha','celular'];
    let vaildo = true;

    campos.forEach(id => {
        if (!document.getElementById(id).value) vaildo = false;
    })

    if (vaildo) alert('Cadastro realizado com sucesso!');
    else alert('Preencha todos os campos!');
});
