import React, { useEffect, useRef } from "react";
import styled from "styled-components";
import axios from "axios";
import { toast } from "react-toastify";

const FormContainer = styled.form`
  display: flex;
  align-items: flex-end;
  gap: 10px;
  flex-wrap: wrap;
  background-color: #fff;
  padding: 20px;
  box-shadow: 0px 0px 5px #ccc;
  border-radius: 5px;
`;

const InputArea = styled.div`
  display: flex;
  flex-direction: column;
`;

const Input = styled.input`
  width: 150px;
  padding: 0 10px;
  border: 1px solid #bbb;
  border-radius: 5px;
  height: 40px;
`;

const Select = styled.select`
  width: 150px;
  height: 40px;
  border-radius: 5px;
`;

const Label = styled.label``;

const Button = styled.button`
  padding: 10px;
  cursor: pointer;
  border-radius: 5px;
  border: none;
  background-color: #2c73d2;
  color: white;
  height: 42px;
`;

const Form = ({ getEstabelecimentos, onEdit, setOnEdit }) => {
  const ref = useRef();

  useEffect(() => {
    if (onEdit) {
      const form = ref.current;
      form.nome.value = onEdit.nome;
      form.endereco.value = onEdit.endereco;
      form.reputacao.value = onEdit.reputacao;
      form.status.value = onEdit.status;
    }
  }, [onEdit]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = ref.current;

    if (
      !form.nome.value ||
      !form.endereco.value ||
      !form.reputacao.value ||
      !form.status.value
    ) {
      return toast.warn("Preencha todos os campos");
    }

    try {
      if (onEdit) {
        await axios.put(`http://localhost:8800/estabelecimentos/${onEdit.id}`, {
          nome: form.nome.value,
          endereco: form.endereco.value,
          reputacao: parseInt(form.reputacao.value),
          status: form.status.value,
        });
        toast.success("Estabelecimento atualizado com sucesso");
      } else {
        await axios.post("http://localhost:8800/estabelecimentos", {
          nome: form.nome.value,
          endereco: form.endereco.value,
          reputacao: parseInt(form.reputacao.value),
          status: form.status.value,
        });
        toast.success("Estabelecimento criado com sucesso");
      }
      form.reset();
      setOnEdit(null);
      getEstabelecimentos();
    } catch (err) {
      toast.error("Erro ao salvar estabelecimento");
    }
  };

  return (
    <FormContainer ref={ref} onSubmit={handleSubmit}>
      <InputArea>
        <Label>Nome</Label>
        <Input name="nome" />
      </InputArea>
      <InputArea>
        <Label>Endereço</Label>
        <Input name="endereco" />
      </InputArea>
      <InputArea>
        <Label>Reputação (1 a 5)</Label>
        <Select name="reputacao">
          <option value="">Selecione</option>
          {[1, 2, 3, 4, 5].map((n) => (
            <option key={n} value={n}>
              {n} estrela{n > 1 ? "s" : ""}
            </option>
          ))}
        </Select>
      </InputArea>
      <InputArea>
        <Label>Status</Label>
        <Select name="status">
          <option value="">Selecione</option>
          <option value="Aberto">Aberto</option>
          <option value="Fechado">Fechado</option>
        </Select>
      </InputArea>
      <Button type="submit">Gravar</Button>
    </FormContainer>
  );
};

export default Form;
