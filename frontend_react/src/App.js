import React, { useEffect, useState } from "react";
import axios from "axios";
import Global from "./style/global";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Form from "./components/Form";
import Grid from "./components/Grid";
import styled from "styled-components";

const Container = styled.div`
  width: 100%;
  max-width: 900px;
  margin-top: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
`;

const Title = styled.h2``;

function App() {
  const [estabelecimentos, setEstabelecimentos] = useState([]);
  const [onEdit, setOnEdit] = useState(null);

  const getEstabelecimentos = async () => {
    try {
      const res = await axios.get("http://localhost:8800/estabelecimentos");
      setEstabelecimentos(
        res.data.sort((a, b) => (a.nome > b.nome ? 1 : -1))
      );
    } catch (error) {
      toast.error("Erro ao carregar estabelecimentos");
    }
  };

  useEffect(() => {
    getEstabelecimentos();
  }, []);

  return (
    <Container>
      <Title>Quem tem Placa tem História</Title>
      <Form
        getEstabelecimentos={getEstabelecimentos}
        onEdit={onEdit}
        setOnEdit={setOnEdit}
      />
      <Grid
        estabelecimentos={estabelecimentos}
        setEstabelecimentos={setEstabelecimentos}
        setOnEdit={setOnEdit}
      />
      <ToastContainer autoClose={3000} />
      <Global />
    </Container>
  );
}

export default App;
