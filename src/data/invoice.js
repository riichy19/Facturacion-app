export const invoice = {
    id: 10,
    name: 'Componentes PC',
    client: {
        name:'pepe',
        lastname:'doe',
        address:{
            country:"Mexico",
            city:'CDMX',
            street:'Habana',
            number:12
        }
    },
    company: {
        name: 'new egg',
        fiscalNumber: 1234567
    },
    items: [
    {
        id:1,
        product: 'Cpu Intel i7',
        price: 499,
        quantity: 1,
    },
    {
        id:2,
        product: 'Corsair Keyboard Mecanico',
        price: 150,
        quantity: 1,
    },
    {
        id:3,
        product: 'Monitor Aus',
        price: 35,
        quantity: 1,
    },
    ]
}