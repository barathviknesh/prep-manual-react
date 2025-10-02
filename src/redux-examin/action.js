export const incrementAction = (state) => { state.value += 1 };
export const incrementByFiveAction = (state, action) => { state.value += action.payload };
export const decrementAction = (state) => { state.value -= 1 };
export const resetAction = (state) => { state.value = 0 };