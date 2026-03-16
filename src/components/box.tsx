import styled from "styled-components"
import vehicles from "../utils/vehicles.json"
import powerChargerValues from "../utils/powerChargerValues.json"
import { useState } from "react"

const ContainerMain = styled.div`
    display: flex;
    justify-content: center;
    width: 100%;
    height: 780px;
    background-color: var(--primaryColor);
`
const ContainerBox = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    width: 600px;
    height: 700px;
    padding: 10px;
    margin-top: 50px;
    border-radius: 20px;
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
    background-color: var(--secondaryColor);
`
const Title = styled.h1`
    font-size: 20px;
    font-weight: 400;
    color: var(--suppColor);
`
const ContainerQuest = styled.div`
    display: flex;
    align-items: center;
    flex-direction: column;
    width: 100%;
    height: auto;
    gap: 20px;
    margin-top: 30px;
`
const SelectBrand = styled.select`
    width: 70%;
    height: 35px;
    border: none;
    border-bottom: 1px solid var(--suppColor2);

    font-size: 15px;
    color: var(--suppColor2);
    font-family: "Nunito", sans-serif;
`
const SelectModel = styled.select`
    width: 70%;
    height: 35px;
    border: none;
    border-bottom: 1px solid var(--suppColor2);

    font-size: 15px;
    color: var(--suppColor2);
    font-family: "Nunito", sans-serif;
`

const InputWrapper = styled.div`
    display: flex;
    align-items: center;
    width: 70%;
    border-bottom: 1px solid var(--suppColor2);
`

const Prefix = styled.span`
    margin-right: 5px;
    color: var(--suppColor2);
    font-family: "Nunito", sans-serif;
`

const ValueKW = styled.input`
    width: 100%;
    height: 35px;
    border: none;

    font-size: 15px;
    color: var(--suppColor2);
    font-family: "Nunito", sans-serif;

    &::placeholder{
        font-size: 15px;
        color: var(--suppColor2);
        font-family: "Nunito", sans-serif;
    }
`
const CurrentPercent = styled.input`
    width: 100%;
    height: 35px;
    border: none;

    font-size: 15px;
    color: var(--suppColor2);
    font-family: "Nunito", sans-serif;

    &::placeholder{
        font-size: 15px;
        color: var(--suppColor2);
        font-family: "Nunito", sans-serif;
    }
`
const SelectPowerCharger = styled.select`
    width: 70%;
    height: 35px;
    border: none;
    border-bottom: 1px solid var(--suppColor2);

    font-size: 15px;
    color: var(--suppColor2);
    font-family: "Nunito", sans-serif;
`
const CalculateButton = styled.button`
    width: 200px;
    height: 50px;
    border: 1px solid var(--suppColor2) ;
    border-radius: 20px;
    margin-top: 50px;

    font-size: 15px;
    color: var(--suppColor);
    font-family: "Nunito", sans-serif;
`
const QuestionStyle = styled.option`
    font-size: 15px;
    color: var(--suppColor2);
    font-family: "Nunito", sans-serif;
`
const Overlay = styled.div`
    background: rgba(0, 0, 0, 0.3);
    backdrop-filter: blur(5px);
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 999;
`
const ContainerModal = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    position: fixed;
    width: 30%;
    height: 40%;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    z-index: 1000;
    background-color: var(--secondaryColor);
    border-radius: 20px;
    text-align: justify;
`
const CloseButton = styled.button`
   position: absolute;
   top: 10px;
   right: 10px;
   background: transparent;
   border: none;
   color: var(--suppColor);
   font-size: 2rem;
   cursor: pointer;
`
const CalculateInfo = styled.h1`
    font-size: 30px;
    color: var(--suppColor);
    font-family: "Nunito", sans-serif;
    font-weight: 200;
`

export const Box = () => {

    const [brand, setBrand] = useState("")
    const [model, setModel] = useState("")
    const [valueKW, setValueKW] = useState("")
    const [powerCharger, setPowerCharger] = useState("")
    const [currentPorcent, setCurrentPorcent] = useState("")
    const [modalOpen, setModalOpen] = useState(false)

    const [finalMissingPower, setFinalMissingPower] = useState<number | null>(null)
    const [finalTimeMinute, setFinalTimeMinute] = useState<number | null>(null)
    const [finalToPay, setFinalToPay] = useState<number | null>(null)

    const filterModels = vehicles.data.filter(
        (car) => car.brand_id === brand
    )

    const closeModal = () => {
        setModalOpen(false)
    }

    const handleCalculate = () => {

        const selectCar = vehicles.data.find((car) => car.id === model)

        if (!selectCar) {
            alert("Escolha um modelo")
            return
        }

        setModalOpen(true)
        
        const maxPower = Number(selectCar.dc_charger.max_power)
        const totalBattery = Number(selectCar.usable_battery_size)
        const upCurrentPorcent = Number(currentPorcent)
        const upValueKW = Number(valueKW)
        const upPowerCharger = Number(powerCharger)

        const calcPower = () => {
            return maxPower <= upPowerCharger ? maxPower : upPowerCharger
        }

        const missingPower = totalBattery * (100 - upCurrentPorcent) / 100
        const timeHour = missingPower / calcPower()
        const timeMinute = timeHour * 60
        const toPay = missingPower * upValueKW

        setFinalMissingPower(missingPower)
        setFinalTimeMinute(timeMinute)
        setFinalToPay(toPay)
    }

    return (
        <ContainerMain>
            <ContainerBox>
                <Title>MEDIDOR DE CARGA</Title>
                <ContainerQuest>
                    <SelectBrand value={brand} onChange={(e) => setBrand(e.target.value)}>
                        <QuestionStyle value="">Selecione a marca</QuestionStyle>
                        {vehicles.brands.map((item) => (
                            <QuestionStyle key={item.id} value={item.id}>
                                {item.name}
                            </QuestionStyle>
                        ))}
                    </SelectBrand>

                    {brand && (
                        <SelectModel value={model} onChange={(e) => setModel(e.target.value)}>
                            <QuestionStyle value="">Selecione o modelo</QuestionStyle>
                            {filterModels.map((car) => (
                                <QuestionStyle key={car.id} value={car.id}>
                                    {car.model} ({car.release_year})
                                </QuestionStyle>
                            ))}
                        </SelectModel>
                    )}

                    <InputWrapper>
                        <ValueKW
                            type="number"
                            placeholder="Qual o valor do KW?"
                            value={valueKW}
                            onChange={(e) => setValueKW(e.target.value)}
                        />
                        <Prefix>R$</Prefix>
                    </InputWrapper>

                    <InputWrapper>
                        <CurrentPercent
                            type="number"
                            placeholder="Qual a porcentagem atual?"
                            value={currentPorcent}
                            onChange={(e) => setCurrentPorcent(e.target.value)}
                        />
                        <Prefix>%</Prefix>
                    </InputWrapper>

                    <SelectPowerCharger value={powerCharger} onChange={(e) => setPowerCharger(e.target.value)}>
                        <QuestionStyle value="">Qual a potência do carregador?</QuestionStyle>
                        {Object.entries(powerChargerValues).map(([key, value]) => (
                            <QuestionStyle key={key} value={value}>
                                {key} KW
                            </QuestionStyle>
                        ))}
                    </SelectPowerCharger>
                </ContainerQuest>

                <CalculateButton onClick={handleCalculate}>Calcular</CalculateButton>
            </ContainerBox>

            {modalOpen && (
                <Overlay>
                    <ContainerModal>
                        <CloseButton onClick={closeModal}>X</CloseButton>
                        <CalculateInfo>Energia necessária: {finalMissingPower?.toFixed(2)} kWh</CalculateInfo>
                        <CalculateInfo>Tempo estimado: {finalTimeMinute ? Math.round(finalTimeMinute) : ""} minutos</CalculateInfo>
                        <CalculateInfo>Custo estimado: R${finalToPay?.toFixed(2)} </CalculateInfo>
                    </ContainerModal>
                </Overlay>
            )}
        </ContainerMain>
    )
}