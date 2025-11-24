import styled from "styled-components";


export const Container = styled.div`
 
 background-color: #181f36;
 min-height: 100vh;
 display: flex;
 flex-direction: column;
 align-items: center;
 justify-content: space-evenly;
 padding: 20px;
 `

export const Title = styled.h2`
 
 color: #ffff;
text-align: center;
font-size: 38px;
font-style: normal;
font-weight: 600px;
 align-items: center;
 gap: 20px;
max-width: 400px;
margin-top: 30px;
 `

export const CardUsers = styled.div`

background-color:  #202844ff;
padding: 16px;
border-radius: 32px;
display: flex;
justify-content: space-between;
width: 350px;
max-width: 380px;

p {
    color: #fff;
    font-size: 12px;
    font-weight: 200px;
}

h3{
    color: #fff;
    font-size: 24px;
    text-transform: capitalize;
}

`

export const TrashIcon = styled.img`

cursor: pointer;

&:hover{
    opacity: .8 ;
}

&:active{

    opacity: .5 ;
}

`

export const ConainerUsers = styled.div`
display: grid;
grid-template-columns: 400px 400px;
gap: 20px;
margin: 20px 0;

@media(  max-width: 800px){

grid-template-columns: 1fr;

}
`

export const AvatarUser = styled.img`
height: 80px;

`


