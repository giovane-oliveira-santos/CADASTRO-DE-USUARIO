import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

import {
  Title,
  Container,
  Form,
  InputLabel,
  ContainerInputs,
  Input,
} from "./styles";

import Button from "../../components/Button";
import TopBackground from "../../components/TopBackground";

function Home() {
  const inputName = useRef();
  const inputAge = useRef();
  const inputEmail = useRef();

  const navigate = useNavigate();

  async function registerNewUser() {
    const data = await api.post("/usuario", {
      email: inputEmail.current.value,
      name: inputName.current.value,
      age: parseInt(inputAge.current.value),
    });

    console.log(data);
    navigate("/lista-de-usuario");
  }

  return (
    <Container>
      <TopBackground />

      <Form>
        <Title>Cadastro do usuario</Title>

        <ContainerInputs>
          <div>
            <InputLabel>
              Nome <span> *</span>
            </InputLabel>
            <Input type="text" placeholder="Nome do usuário" ref={inputName} />
          </div>

          <div>
            <InputLabel>
              Idade <span> *</span>
            </InputLabel>
            <Input
              type="number"
              placeholder="Idade do usuário"
              ref={inputAge}
            />
          </div>
        </ContainerInputs>

        <div style={{ width: "100%" }}>
          <InputLabel>
            Email <span> *</span>
          </InputLabel>
          <Input
            type="email"
            placeholder="E-mail do usuário"
            ref={inputEmail}
          />
        </div>

        <Button type="buttom" onClick={registerNewUser} theme="primary">
          {" "}
          Cadastrar Usuário
        </Button>
      </Form>

      <Button type="buttom" onClick={() => navigate("/lista-de-usuario")}>
        Ver lista de usuarios cadastrados
      </Button>
    </Container>
  );
}
export default Home;
