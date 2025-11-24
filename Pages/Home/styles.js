
import Styled from 'styled-components'


export const Container = Styled.div`

background-color: #181f36;
display: flex;
flex-direction: column;
align-items: center;
justify-content: space-evenly;
height: 100vh;
padding: 20px;

`


export const Form = Styled.form`

display: flex;
flex-direction: column;
align-items: center;
gap: 20px;
max-width: 500px;

`

export const Title = Styled.h2`

color: #ffff;
text-align: center;
font-size: 38px;
font-style: normal;
font-weight: 600px;

`

export const ContainerInput = Styled.div`

display: flex;
gap: 20px;

`

export const Input = Styled.input`

border-radius:10px;
border: 1px solid #d2dae2;
background-color: #fff;
padding: 12px 20px;
outline: none;
width: 100%;

`

export const InputLabel = Styled.label`

color: #fff;
font-size: 12px;
font-weight: 500;


span{
   color: #ef4f45;
   font-weight: bold;
}


`


