<template>
  <div class="c-login">
    <v-form @submit.prevent="submit" class="login">
      <div class="c-logo">
        <v-img src="/logo-black.png" width="100%" height="100%"></v-img>
      </div>
      <CHInputText
        style="min-width: 300px"
        v-model="form.username"
        label="Email"
      />
      <CHInputText
        style="min-width: 300px"
        v-model="form.password"
        label="Password"
        password
      />
      <CHButton class="mt-6" submit>Log In</CHButton>
    </v-form>
  </div>
</template>
<style lang="scss" scoped>
.c-login {
  width: 100%;
  height: 100%;
  display: flex;
  background-color: white;
  align-items: center;
  justify-content: center;
  .login {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 320px;
    .c-logo {
      width: 120px;
      margin-bottom: 48px;
    }
  }
}
</style>
<script lang="ts" setup>
useHead({ title: 'Login' });
definePageMeta({ layout: 'empty' });

import type { SignInDTO } from '@ch/base-shared';

const props = defineProps({ noRedirect: Boolean });

const { accessToken, objectAccessToken, dialogReSignIn } = useAuth();

const config = useRuntimeConfig();

const dailyLoginDate = useCookie('daily-login-date');
const dayjs = useDayjs();

const { pKey, form, submit } = useForm<SignInDTO & { id?: any }>(
  (config.public.signInPath as string) ?? 'admin/sign-in',
  (config.public.signInPath as string) ?? 'admin/sign-in',
  { username: '', password: '' },
  {
    handlers: {
      onSuccess: x => {
        accessToken.value = x?.accessToken?.token;
        objectAccessToken.value = x?.objectAccessToken?.token;
        dailyLoginDate.value = dayjs().format('YYYY-MM-DD');
        if (props.noRedirect) return;
        dialogReSignIn.value = false;
        navigateTo('/');
      },
    },
    preferences: {
      success: {
        snackbar: {
          message: 'Sign in successfully',
          options: { color: 'success' },
        },
      },
    },
  }
);
</script>
