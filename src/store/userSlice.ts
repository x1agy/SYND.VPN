import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface TelegramUser {
  id: string;
  username?: string;
  firstName?: string;
  lastName?: string;
  photoUrl?: string;
}

interface UserState {
  telegramUser: TelegramUser | null;
}

const initialState: UserState = {
  telegramUser: null,
};

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setTelegramUser(state, action: PayloadAction<TelegramUser>) {
      state.telegramUser = action.payload;
    },
    clearTelegramUser(state) {
      state.telegramUser = null;
    },
  },
});

export const { setTelegramUser, clearTelegramUser } = userSlice.actions;
export default userSlice.reducer;
