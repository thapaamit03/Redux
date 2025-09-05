import { createStore } from "redux";

const INITIAL_VALUE={
    counter:0,
    privacy:false
}
const counterReducer=(store=INITIAL_VALUE,action)=>{
    let newStore=store
    
    if(action.type==="INCREMENT"){
       return newStore={...store,counter:store.counter+1}
    }else if(action.type==="DECREMENT"){
       return newStore={...store,counter:store.counter-1}
    }else if(action.type==="ADD"){
        return newStore={...store,counter:store.counter+Number(action.payload.num)}
    }else if(action.type==="SUB"){
        return newStore={...store,counter:store.counter-Number(action.payload.num)}
    }else if(action.type==="TOGGLE"){
        return newStore={...store,privacy:!store.privacy}
    }
    return newStore
}

export const counterStore=createStore(counterReducer)

