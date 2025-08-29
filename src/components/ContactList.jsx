import React from 'react'
import styled from 'styled-components'
import { useSelector } from 'react-redux'
import ContactItem from './ContactItem.jsx'

const Card = styled.section`
  border: 1px solid #eceff4;
  border-radius: 12px;
  padding: 16px;
`

const Empty = styled.p`
  color: #6b7280;
`

const Ul = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 10px;
`

export default function ContactList() {
  const items = useSelector(state => state.contacts.items)

  return (
    <Card>
      <h2>Contatos</h2>
      {items.length === 0 ? (
        <Empty>Nenhum contato adicionado ainda.</Empty>
      ) : (
        <Ul>
          {items.map(c => <ContactItem key={c.id} contact={c} />)}
        </Ul>
      )}
    </Card>
  )
}
