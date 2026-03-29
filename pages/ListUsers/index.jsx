import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../../services/api";

import Button from "../../components/Button";
import TopBackground from "../../components/TopBackground";
import Trash from "../../assets/trash.svg";

import {
  Container,
  ContainerUsers,
  CardUsers,
  TrashIcon,
  Title,
  AvatarUser,
} from "./styles";

function ListUser() {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    async function getUsers() {
      const { data } = await api.get("/usuario");

      setUsers(data);
    }
    getUsers();
  }, []);

  async function deleteUsers(id) {
    await api.delete(`/usuario/${id}`);

    const newUsers = users.filter((user) => user.id !== id);

    setUsers(newUsers);
  }

  return (
    <Container>
      <TopBackground />
      <Title>Lista de Usuários</Title>

      <ContainerUsers>
        {users.map((user) => (
          <CardUsers key={user.id}>
            <AvatarUser
              src={`https://ui-avatars.com/api/?name=${user.name}&background=blue&color=ffffff`}
              style={{
                border: "5px solid #44375d", // cor da borda (preto)
                borderRadius: "5%", // deixa redondo
              }}
            />
            <div>
              <h3>{user.name}</h3>
              <p>{user.email}</p>
              <p>{user.age}</p>
            </div>
            <TrashIcon src={Trash} onClick={() => deleteUsers(user.id)} />
          </CardUsers>
        ))}
      </ContainerUsers>

      <Button type="button" onClick={() => navigate("/")}>
        Voltar
      </Button>
    </Container>
  );
}

export default ListUser;
