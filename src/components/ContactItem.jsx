import React, { useState } from 'react'
import styled from 'styled-components'
import { useDispatch } from 'react-redux'
import { removeContact, updateContact } from '../features/contacts/contactsSlice.js'

const Li = styled.li`
  border: 1px solid #eceff4;
  border-radius: 10px;
  padding: 12px;
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  gap: 12px;
`

const Info = styled.div`
  line-height: 1.35;
`

const Name = styled.div`
  font-weight: 700;
`

const Small = styled.div`
  font-size: 14px;
  color: #6b7280;
`

const Actions = styled.div`
  display: flex;
  gap: 8px;
`

const Button = styled.button`
  border: none;
  padding: 8px 10px;
  border-radius: 8px;
  cursor: pointer;
  background: #e5e7eb;
`

const Danger = styled(Button)`
  background: #ef4444;
  color: white;
`

const Primary = styled(Button)`
  background: #4f46e5;
  color: white;
`

const Input = styled.input`
  width: 100%;
  padding: 8px 10px;
  border: 1px solid #d8dee9;
  border-radius: 8px;
  margin-bottom: 6px;
`

export default function ContactItem({ contact }) {
  const dispatch = useDispatch()
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({
    nome: contact.nome,
    email: contact.email,
    telefone: contact.telefone,
  })

  function handleRemove() {
    dispatch(removeContact(contact.id))
  }

  function handleSave() {
    if (!form.nome.trim() || !form.email.trim() || !form.telefone.trim()) return
    dispatch(updateContact({ id: contact.id, ...form }))
    setEditing(false)
  }

  return (
    <Li>
      <Info>
        {editing ? (
          <>
            <Input value={form.nome} onChange={e=>setForm(f=>({...f, nome: e.target.value}))} />
            <Input type="email" value={form.email} onChange={e=>setForm(f=>({...f, email: e.target.value}))} />
            <Input value={form.telefone} onChange={e=>setForm(f=>({...f, telefone: e.target.value}))} />
          </>
        ) : (
          <>
            <Name>{contact.nome}</Name>
            <Small>{contact.email}</Small>
            <Small>{contact.telefone}</Small>
          </>
        )}
      </Info>
      <Actions>
        {editing ? (
          <>
            <Primary onClick={handleSave}>Salvar</Primary>
            <Button onClick={()=>setEditing(false)}>Cancelar</Button>
          </>
        ) : (
          <>
            <Primary onClick={()=>setEditing(true)}>Editar</Primary>
            <Danger onClick={handleRemove}>Remover</Danger>
          </>
        )}
      </Actions>
    </Li>
  )
}
