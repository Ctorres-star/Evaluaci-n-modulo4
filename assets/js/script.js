class Usuarios {

    constructor() {
        this.usuarios = [];
        let request = new XMLHttpRequest();
        request.open(
            "GET",
            "https://jsonplaceholder.typicode.com/users"
        );

        request.onload = () => {

            if(request.status == 200){
                this.usuarios = JSON.parse(request.responseText);
                console.log("Datos cargados");
            }
        };

        request.send();
    }

    listarNombres(){
        console.log("Lista de usuarios:");
        this.usuarios.forEach(usuario => {
            console.log(usuario.name);
        });
    }

    buscarInformacionBasica(){
        let nombre = prompt("Ingrese el nombre del usuario");
        let usuario = this.usuarios.find(
            u => u.name.toLowerCase() == nombre.toLowerCase()
        );

        if(usuario){
            console.log("Username:", usuario.username);
            console.log("Correo:", usuario.email);

        }else{
            console.log("Usuario no encontrado");
        }
    }

    buscarDireccion(){
        let nombre = prompt("Ingrese el nombre del usuario");
        let usuario = this.usuarios.find(
            u => u.name.toLowerCase() == nombre.toLowerCase()
        );

        if(usuario){
            console.log("Calle:", usuario.address.street);
            console.log("Suite:", usuario.address.suite);
            console.log("Ciudad:", usuario.address.city);
            console.log("Zipcode:", usuario.address.zipcode);

        }else{
            console.log("Usuario no encontrado");
        }
    }

    buscarInformacionAvanzada(){
        let nombre = prompt("Ingrese el nombre del usuario");
        let usuario = this.usuarios.find(
            u => u.name.toLowerCase() == nombre.toLowerCase()
        );

        if(usuario){

            console.log("Telefono:", usuario.phone);
            console.log("Sitio web:", usuario.website);

            console.log("Compañia:");
            console.log("Nombre:", usuario.company.name);
            console.log("CatchPhrase:", usuario.company.catchPhrase);
            console.log("BS:", usuario.company.bs);
                   }else{
            console.log("Usuario no encontrado");
        }
    }

    listarCompanias(){
        this.usuarios.forEach(usuario => {
                console.log(
                usuario.company.name +
                " - " +
                usuario.company.catchPhrase
            );
        });
    }

    ordenarUsuarios(){
        let ordenados = [...this.usuarios];
        ordenados.sort((a, b) =>
            a.name.localeCompare(b.name)
        );

        console.log("Usuarios ordenados:");
        ordenados.forEach(usuario => {
            console.log(usuario.name);
        });
    }
}

const usuarios = new Usuarios();