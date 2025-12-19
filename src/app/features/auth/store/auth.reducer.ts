import { createReducer, on } from '@ngrx/store';
import * as AuthActions from './auth.actions';

export interface AuthState {
  email: string | null;
}

export const initialAuthState: AuthState = {
  email: null,
};

export const authReducer = createReducer(
  initialAuthState,
  on(AuthActions.login, (state, { email }) => ({ ...state, email })),
  on(AuthActions.logout, state => ({ ...state, email: null }))
);