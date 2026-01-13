export const PokeReducer = (state , action) => {
    switch (action.type) {
       
        case "GET_POKEMON":
            return{
                ...state,
                
                pokemon:action.payload,
                 
               
            }

            case "INCREASE_SCORE" :
                return{
                    ...state,
                    score : state.score + 100,
                   
                }
                case "DECREASE_SCORE" :
                return{
                    ...state,
                    life : state.life - 1,
                     
                }

                case "SET_VISIBILITY" :
                    return {
                        ...state,
                        visibility: state.visibility ? false : true
                    }
        default:
          return state;
    }
}