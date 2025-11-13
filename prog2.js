/*
Volume do cilindro (cm³): Vc=π.r2
. Hcil, onde: r = raio da base [cm], Hcil = altura do cilindro [cm]
Volume do barril (m³): Vb = [(π . h) / 12] . (2.y2 + z2), onde:
h = altura[m], y = diâmetro maior [m] e z = diâmetro menor [m]
O preço unitário do vinho em cm³ da garrafa é R$ 0.02 (dois centavos)
Custo_garrafa (R$)=Vgarrafa (cm³) * preço_unitário (R$/cm³)
Preço unitário do vinho no barril deve ser calculado sabendo que: 1 m³ = (100 cm)³ = 100 = 1.000.000
cm³, logo: o preço é 1.000.000 * 0.02, ou seja, R$ 20.000,00 (vinte mil) para 1 m³ de barril.
Custo_barrill (R$)=Vbarril (m³) * preço_vinho_no_barril_por_m³ (R$/m³)
*/

let resposta = document.getElementById('resposta')

function custoBarril(volBar){
    const precoBarril = 20000
return volBar * precoBarril
}

function custoGarrafa(volGar){
    const precoG = 0.02
return volGar * precoG

}

function calcularVolBarril(alt,dMaior,dMenor){
return (((Math.PI)*alt)/12)*(2*dMaior*dMaior + dMenor*dMenor)
}

function calcularVolCil(raio,altCil){
return (Math.PI)*raio*raio*altCil
}

function principal(){
let raio = Number(document.getElementById('raio').value)
let altCil = Number(document.getElementById('altCil').value)

let alt = Number(document.getElementById('alt').value)
let dMaior = Number(document.getElementById('dMaior').value)
let dMenor = Number(document.getElementById('dMenor').value)

let volGar = calcularVolCil(raio,altCil)
let volBar = calcularVolBarril(alt,dMaior,dMenor)

let precoGar = custoGarrafa(volGar)
let precoBar = custoBarril(volBar)

resposta.innerHTML = ``

console.log(`O custo da garrafa de vinho é: R$ ${precoGar.toFixed(2)}`)
console.log(`O custo do barril de vinho é: R$ ${precoBar.toFixed(2)}`)
resposta.innerHTML += `O custo da garrafa de vinho é: R$ ${precoGar.toFixed(2)} <br>`
resposta.innerHTML += `O custo do barril de vinho é: R$ ${precoBar.toFixed(2)} <br>`

}
