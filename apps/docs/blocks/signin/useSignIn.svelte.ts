import { mockAuthApi, type AuthApi } from "./api";

export function useSignIn(api: AuthApi = mockAuthApi) {
  let email = $state("");
  let password = $state("");
  let remember = $state(false); // staying signed in is opt-in
  let busy = $state(false);
  let error = $state("");
  let done = $state(false);
  async function submit() {
    busy = true;
    error = "";
    try {
      await api.signIn(email, password);
      done = true;
    } catch (e) {
      error = (e as Error).message;
    } finally {
      busy = false;
    }
  }
  return {
    get email() {
      return email;
    },
    set email(v) {
      email = v;
    },
    get password() {
      return password;
    },
    set password(v) {
      password = v;
    },
    get remember() {
      return remember;
    },
    set remember(v) {
      remember = v;
    },
    get busy() {
      return busy;
    },
    set busy(v) {
      busy = v;
    },
    get error() {
      return error;
    },
    set error(v) {
      error = v;
    },
    get done() {
      return done;
    },
    set done(v) {
      done = v;
    },
    submit,
  };
}
