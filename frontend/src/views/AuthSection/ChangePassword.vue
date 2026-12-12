<template>
  <div class="auth-container">
    <div class="auth-box">
      <h2>Ganti Password</h2>
      <p>Perbarui kata sandi akun Mancingku Anda</p>

      <form @submit.prevent="changePassword">
        <label class="field-label">
          Password saat ini
          <input
            v-model="currentPassword"
            type="password"
            placeholder="Kata sandi saat ini"
            autocomplete="current-password"
          />
        </label>

        <label class="field-label">
          Password baru
          <input
            v-model="newPassword"
            type="password"
            placeholder="Kata sandi baru"
            autocomplete="new-password"
          />
        </label>

        <label class="field-label">
          Konfirmasi password baru
          <input
            v-model="confirmPassword"
            type="password"
            placeholder="Konfirmasi kata sandi baru"
            autocomplete="new-password"
          />
        </label>

        <p v-if="passwordError" class="status-message error" role="alert">
          {{ passwordError }}
        </p>
        <p v-if="passwordSuccess" class="status-message success" role="status">
          {{ passwordSuccess }}
        </p>

        <button type="submit" class="login-btn" :disabled="isSubmitting">
          {{ isSubmitting ? "Menyimpan..." : "Simpan Password" }}
        </button>
      </form>

      <p class="switch-text">
        <RouterLink to="/profile">Kembali ke Profil</RouterLink>
      </p>
    </div>
  </div>
</template>

<script setup>
import axios from "axios";
import { ref } from "vue";

const currentPassword = ref("");
const newPassword = ref("");
const confirmPassword = ref("");
const isSubmitting = ref(false);
const passwordError = ref("");
const passwordSuccess = ref("");

async function changePassword() {
  passwordError.value = "";
  passwordSuccess.value = "";

  const storedUser = localStorage.getItem("user");
  if (!storedUser) {
    passwordError.value = "Silakan login terlebih dahulu.";
    return;
  }

  let userObj;
  try {
    userObj = JSON.parse(storedUser);
  } catch {
    passwordError.value = "Data sesi tidak valid, silakan login ulang.";
    return;
  }

  if (!userObj?.id) {
    passwordError.value = "Akun tidak ditemukan, silakan login ulang.";
    return;
  }

  if (!currentPassword.value || !newPassword.value || !confirmPassword.value) {
    passwordError.value = "Semua field password wajib diisi.";
    return;
  }

  if (newPassword.value !== confirmPassword.value) {
    passwordError.value = "Konfirmasi password baru tidak cocok.";
    return;
  }

  const api = import.meta.env.VITE_API_URL;
  isSubmitting.value = true;

  try {
    const res = await axios.put(`${api}/api/user/${userObj.id}/password`, {
      currentPassword: currentPassword.value,
      newPassword: newPassword.value,
      confirmPassword: confirmPassword.value,
    });

    passwordSuccess.value = res.data?.message || "Password berhasil diperbarui.";
    currentPassword.value = "";
    newPassword.value = "";
    confirmPassword.value = "";
  } catch (err) {
    passwordError.value =
      err.response?.data?.message || "Gagal memperbarui password.";
  } finally {
    isSubmitting.value = false;
  }
}
</script>

<style scoped>
.auth-container {
  min-height: 100vh;
  width: 100%;
  padding: 24px 16px;
  box-sizing: border-box;
  background: linear-gradient(
      rgba(0, 0, 0, 0.4),
      rgba(0, 0, 0, 0.4)
    ),
    url("@/assets/Bg.png");
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: center;
  justify-content: center;
}

.auth-box {
  background: #ffffff;
  padding: 40px 30px;
  border-radius: 16px;
  width: 90%;
  max-width: 400px;
  box-sizing: border-box;
  text-align: center;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.25);
}

h2 {
  color: #1b3c53;
  font-size: 28px;
  margin-bottom: 10px;
}

.auth-box > p {
  color: #666;
  margin-bottom: 20px;
}

.field-label {
  display: block;
  text-align: left;
  font-size: 13px;
  font-weight: 600;
  color: #1b3c53;
  margin-top: 8px;
}

input {
  width: 100%;
  box-sizing: border-box;
  padding: 12px;
  margin: 6px 0 8px;
  border-radius: 10px;
  border: 1px solid #ddd;
  outline: none;
  font-size: 14px;
}

input:focus {
  border-color: #1b3c53;
}

input:focus-visible,
.login-btn:focus-visible,
.switch-text a:focus-visible {
  outline: 2px solid #e28e00;
  outline-offset: 2px;
}

.status-message {
  margin: 10px 0 4px;
  padding: 10px 12px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 500;
  text-align: left;
}

.status-message.error {
  background: #fde8e8;
  color: #8b1e1e;
}

.status-message.success {
  background: #e6f7ed;
  color: #145a32;
}

.login-btn {
  width: 100%;
  min-height: 44px;
  background: #1b3c53;
  color: white;
  padding: 12px;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  margin-top: 12px;
  font-weight: 600;
  font-size: 15px;
  transition: 0.3s;
}

.login-btn:hover:not(:disabled) {
  background: #e28e00;
}

.login-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.switch-text {
  margin-top: 15px;
  color: #555;
  font-size: 14px;
}

.switch-text a {
  color: #b46900;
  font-weight: 600;
  text-decoration: none;
}

.switch-text a:hover {
  text-decoration: underline;
}

@media (max-width: 768px) {
  .auth-box {
    padding: 32px 22px;
    width: 100%;
  }

  h2 {
    font-size: 22px;
  }

  .auth-box > p {
    font-size: 14px;
  }
}
</style>
