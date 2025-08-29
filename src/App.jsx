import React from 'react'
import styled, { createGlobalStyle } from 'styled-components'
import ContactForm from './components/ContactForm.jsx'
import ContactList from './components/ContactList.jsx'

const GlobalStyle = createGlobalStyle`
  * { box-sizing: border-box; }
  body {
    margin: 0;
    font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, 'Helvetica Neue', Arial;
    background: #f6f7fb;
  }
`

const Container = styled.main`
  max-width: 920px;
  margin: 40px auto;
  padding: 24px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.06);
`

const Title = styled.h1`
  margin-top: 0;
  font-size: 28px;
`

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;

  @media (min-width: 900px) {
    grid-template-columns: 360px 1fr;
  }
`

export default function App() {
  return (
    <>
      <GlobalStyle />
      <Container>
        <Title>📇 Lista de Contatos</Title>
        <Grid>
          <ContactForm />
          <ContactList />
        </Grid>
      </Container>
    </>
  )
}
