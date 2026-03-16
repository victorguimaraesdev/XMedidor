import styled from "styled-components";
import logo from "../../assets/logo.png";


const Container = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: var(--secondaryColor);
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
`
const ContainerImg = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    width: auto;
    height: auto;
    margin-bottom: 20px;
`
const Img = styled.img`
    width: 300px;
    height: auto;
`

export const Header = () => {
    return (
        <Container>
            <ContainerImg>
                <Img src={logo} alt="Logo"/>
            </ContainerImg>
        </Container>
    )
}