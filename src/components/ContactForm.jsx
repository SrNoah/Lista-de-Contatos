import React, { useState } from 'react'
import styled from 'styled-components'
import { useDispatch } from 'react-redux'
import { addContact } from '../features/contacts/contactsSlice.js'

const Card = styled.section`
  border: 1px solid #eceff4;
  border-radius: 12px;
  padding: 16px;
`

const Label = styled.label`
  display: block;
  font-size: 14px;
  margin-bottom: 6px;
`

const Input = styled.input`
  width: 100%;
  padding: 10px 12px;
  margin-bottom: 12px;
  border: 1px solid #d8dee9;
  border-radius: 8px;
`

const Button = styled.button`
  border: none;
  padding: 10px 14px;
  border-radius: 8px;
  cursor: pointer;
  background: #4f46e5;
  color: white;
  font-weight: 600;
`

export default function ContactForm() {
  const dispatch = useDispatch()
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [telefone, setTelefone] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!nome.trim() || !email.trim() || !telefone.trim()) return
    dispatch(addContact({ nome, email, telefone }))
    setNome(''); setEmail(''); setTelefone('')
  }

  return (
    <Card>
      <h2>Novo contato</h2>
      <form onSubmit={handleSubmit}>
        <Label>Nome completo</Label>
        <Input value={nome} onChange={e => setNome(e.target.value)} placeholder="Ex: Maria da Silva" />
        <Label>E-mail</Label>
        <Input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Ex: maria@email.com" />
        <Label>Telefone</Label>
        <Input value={telefone} onChange={e => setTelefone(e.target.value)} placeholder="Ex: (11) 91234-5678" />
        <Button type="submit">Adicionar</Button>
      </form>
    </Card>
  )
}
