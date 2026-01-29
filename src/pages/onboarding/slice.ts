import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";


interface Song {
    songName: string;
    singer: string;
    category: string;
}


interface CardInfo {
    cardNumber: string;
    expiry: string;
    cvv: string;
}

export interface OnboardingFormValues {
    name: string;
    age: string;
    email: string;
    profilePhoto: string | null;
    songs: Song[];
    card: CardInfo;
}

interface OnboardingState {
    completed: boolean;
    onboardingData: OnboardingFormValues | null
}
const initialState: OnboardingState = {
    completed: false,
    onboardingData: null
};

const onboardingSlice = createSlice({
    name: "onboarding",
    initialState,
    reducers: {
        updateOnboardingData: (state, action: PayloadAction<any>) => {
            return { ...state, ...action.payload };
        },
        resetOnboarding: (state) => {
            state.completed = false;
        },
    },
});

export const { updateOnboardingData, resetOnboarding } =
    onboardingSlice.actions;

export default onboardingSlice.reducer;
