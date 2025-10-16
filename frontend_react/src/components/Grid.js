import React from "react";
import axios from "axios";
import styled from "styled-components";
import { FaTrash, FaEdit } from "react-icons/fa";
import { toast } from "react-toastify";

const Table = styled.table`
  width: 100%;
  background-color: #fff;
  padding: 20px;
  box-shadow: 0px 0px 5px #ccc;
  border-radius: 5px;
  max-width: 900px;
  margin: 20px auto;
`;

const Thead = styled.thead``;
const Tbody = styled.tbody``;
const Tr = styled.tr``;
const Th = styled.th`
  text-align: start;
  border-bottom: inset;
  padding-bottom: 5px;
`;
const Td = styled.td`
  padding-top: 15px;
  text-align: ${(props) => (props.alignCenter ? "center" : "start")};
  width: ${(props) => (props.width ? props.width : "auto")};
`;

const Star = styled.span`
  color: gold;
  font-size: 1.1em;
`;

const Grid = ({ estabelecimentos, setEstabelecimentos, setOnEdit }) => {
  const handleEdit = (item) => {
    setOnEdit(item);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Deseja realmente deletar este estabelecimento?")) {
      try {
        await axios.delete(`http://localhost:8800/estabelecimentos/${id}`);
        setEstabelecimentos(estabelecimentos.filter((item) => item.id !== id));
        toast.success("Estabelecimento deletado com sucesso");
        setOnEdit(null);
      } catch {
        toast.error("Erro ao deletar estabelecimento");
      }
    }
  };

  const estrelas = (num) => {
    return Array(num)
      .fill("⭐")
      .join("");
  };

  return (
    <Table>
      <Thead>
        <Tr>
          <Th>Nome</Th>
          <Th>Endereço</Th>
          <Th>Reputação</Th>
          <Th>Status</Th>
          <Th></Th>
          <Th></Th>
        </Tr>
      </Thead>
      <Tbody>
        {estabelecimentos.map((item) => (
          <Tr key={item.id}>
            <Td>{item.nome}</Td>
            <Td>{item.endereco}</Td>
            <Td alignCenter width="100px">
              <Star>{estrelas(item.reputacao)}</Star>
            </Td>
            <Td alignCenter width="100px">{item.status}</Td>
            <Td alignCenter width="40px">
              <FaEdit
                style={{ cursor: "pointer" }}
                onClick={() => handleEdit(item)}
              />
            </Td>
            <Td alignCenter width="40px">
              <FaTrash
                style={{ cursor: "pointer" }}
                onClick={() => handleDelete(item.id)}
              />
            </Td>
          </Tr>
        ))}
      </Tbody>
    </Table>
  );
};

export default Grid;
