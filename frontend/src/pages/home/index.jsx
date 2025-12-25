import { useState, useEffect, useRef } from "react";
import reactLogo from "../../assets/react.svg";
import viteLogo from "/vite.svg";
import "./style.css";
import Trash from "../../assets/trash.svg";
import api from "../../services/api";

//reat hook --> useRef

function Home() {
  const [users, setUsers] = useState([]);

  const inputNome = useRef();
  const inputIdade = useRef();

  async function getClients() {
    const usersFromApi = await api.get("/customers");
    setUsers(usersFromApi.data);
  }

  async function createClient() {
    await api.post("/customers", {
      nome: inputNome.current.value,
      idade: inputIdade.current.value,
    });
    getClients();
  }

  async function deleteClient(id) {
    await api.delete(`/customer/${id}`);
    getClients();
  }

  useEffect(() => {
    getClients();
  }, []);

  return (
    <div className="container">
      <form action="">
        <h1>Cadastro de clientes</h1>
        <input
          required
          placeholder="Nome"
          name="nome"
          type="text"
          ref={inputNome}
        />
        <input
          required
          placeholder="Idade"
          name="idade"
          type="number"
          ref={inputIdade}
        />
        <button onClick={createClient} type="button">
          Cadastrar
        </button>
      </form>

      {users.map((user) => (
        <div key={user.id} className="card">
          <div>
            <p>
              Nome: <span>{user.nome}</span>
            </p>
            <p>
              Idade: <span>{user.idade}</span>
            </p>
          </div>
          <button onClick={() => deleteClient(user.id)}>
            <img src={Trash} />
          </button>
        </div>
      ))}
    </div>
  );
}

export default Home;
