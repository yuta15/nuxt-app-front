import { ref } from "vue";


export const useCollapse = (defaultState:boolean) => {
    const collapseState= ref(defaultState)
    const turnState = () => {
        collapseState.value = !collapseState.value
    }
    return {collapseState, turnState}
}