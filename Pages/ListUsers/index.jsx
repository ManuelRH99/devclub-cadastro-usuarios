
import Button from '../../Components/Button'
import TopBackGround2 from '../../Components/Topbackgroundd'
import api from '../../src/services/api'
import { useEffect, useState } from 'react'
import { AvatarUser, CardUsers, ConainerUsers, Container, Title, TrashIcon } from './styles'
import Trash from '../../src/assets/trash.svg'
import { useNavigate } from 'react-router-dom';


function ListUsers() {


 const navigation2 = useNavigate() 

    const [users, setUsers] = useState([])

    useEffect(() => {              // No se puede colocar el 'async' directamente en useEffect, debe de crearse otra funcion dentro del mismo.

        async function getUsers() {                                             // <--- aqui

            const { data } = await api.get('/usuario')

            setUsers(data)                                  // valor alterado de la variable = 'data'
        }

        getUsers()

    }, [])

    async function deleteUsers(id) {

        await api.delete(`/usuario/${id}`)

        const upedateUsers = users.filter( user => user.id !== id)     // si el 'id' del usuario es diferente al usuario deletado se guardará en upedateUsers. 

        setUsers(upedateUsers)
    }

    return (

        <Container>

            <TopBackGround2 />

            <Title>Lista de usuarios</Title>

            <ConainerUsers>


                {users.map(user => (                                            // con 'map' colocamos todos los valores en la tela

                    <CardUsers  key={user.id}>

                        <AvatarUser src={`https://avatar.iran.liara.run/public?username=${user.id}`}/>

                        <div>

                            <h3>{user.name}</h3>
                            <p>{user.age}</p>
                            <p>{user.email}</p>

                        </div>

                        <TrashIcon src={Trash} alt='icone-lixo' onClick={ () => deleteUsers(user.id)}/>

                    </CardUsers>

                ))}

            </ConainerUsers>

            <Button type="button" onClick= { () => navigation2('/') } > Voltar </Button>

        </Container>
    )
}


export default ListUsers