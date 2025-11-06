  const initVal = [
    { id: 1, name: "cheesecake", flavor: "choclate", price: 5, quantity: 5 },
    { id: 2, name: "capcake", flavor: "choclate", price: 3, quantity: 12 },
  ];
function cakeReducer(state = initVal, action) {
    switch(action.type){
        case "ADDCAKE":return [...state,action.payload]
    }
    return state

}

export default cakeReducer