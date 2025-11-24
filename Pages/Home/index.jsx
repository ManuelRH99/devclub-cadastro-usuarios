// Esta seria la sesion de todo el proyecto creado 

import { useRef } from 'react';

import { useNavigate } from 'react-router-dom';

import { Title,  Container, Form, ContainerInput, Input, InputLabel} from "./styles"  // ---> componentes estilizados 

import api from '../../src/services/api';                       // conexion con nuestro banco de dados 

import  Button  from '../../Components/Button';

import TopBackGround from '../../Components/Topbackgroundd';



function Home() {


  const inputName = useRef()              // ---> Aqui estariamos lincando los input 
  const inputAge = useRef()
  const inputEmail = useRef()

  const navigation = useNavigate()                  // ---> Aqui estamos guardando el funcionamiento de la navegacion dentro de un 'const'
 

   async function registerNewUser(){
    
    const data = await api.post('/usuario', {       // ---> podemos certificar con un 'console' creando una 'const' para ver que todo esté correctamente conectado 

      email: inputEmail.current.value,
      age: parseInt(inputAge.current.value),        // ---> parseIntinput: elimina le error de los numeros enteros en el formulario 
      name: inputName.current.value

    })

    navigation('/Lista-de-usuarios')

      console.log(data)
  }


  return (

    <Container>
      <TopBackGround/>                                      

      <Form >

        <Title>Cadastrar Usuário</Title>

        <ContainerInput>

          <div>
            <InputLabel>
              Nome <span> *</span>
            </InputLabel>
            <Input type='text' placeholder='Nome do usuário' ref={inputName} />
          </div>

          <div>
            <InputLabel>
              Idade<span> *</span>
            </InputLabel>
            <Input type='number' placeholder='Idade do usuário' ref={inputAge} />
          </div>

        </ContainerInput>



        <div style={{width: '100%'}}>
          <InputLabel>
            Email <span> *</span>
          </InputLabel>
          <Input type='emails' placeholder='E-mail do usuário' ref={inputEmail} />
        </div>

        <Button type='button' onClick={registerNewUser} theme='primary'>Cadastrar Usuário</Button>

        <Button type='button'  onClick= { () => navigation('/Lista-de-usuarios')} >Lista de usuarios</Button>

      </Form>

    </Container>

  )
}

export default Home
