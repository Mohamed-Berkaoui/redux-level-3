const initVal = [
  { id: 1, name: "pasta carbonara", quantity: 20, price: 10 },
  { id: 2, name: "pizza", quantity: 30, price: 15 },
];
function dishReducer(state = initVal, action) {
    switch (action.type){
        case "ADDDISH":return [...state,action.payload]
    }

    return state
}

export default dishReducer