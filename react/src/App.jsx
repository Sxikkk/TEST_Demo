import { useState } from 'react'
import { Flex, Layout, Typography } from 'antd'
import { Link, Outlet } from 'react-router'

const { Header, Content, Footer } = Layout

function App() {
  return (
    <Layout>
      <Header>
        <Flex wrap gap="medium">
          <Typography.Title>Читай</Typography.Title>
          <Flex wrap gap="medium">
            <Link to="/main/login">Вход / Регистрация</Link>
          </Flex>
        </Flex>
      </Header>
      <Content style={{
        'height': '80vh'
      }}>
        <Outlet/>
      </Content>
      <Footer>
        <Typography.Title>Footer</Typography.Title>
      </Footer>
    </Layout>
  )
}

export default App
