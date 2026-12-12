import db from "../config/db.js";
import bcrypt from "bcrypt";

// Mengambil user berdasarkan ID
export const getUser = (req, res) => {
    const userId = req.params.id;

    db.query(
        "SELECT id, email, name, phone FROM users WHERE id = ?",
        [userId],
        (err, result) => {
            if (err)
                return res.status(500).json({ message: "Gagal mengambil data user" });

            if (result.length === 0)
                return res.status(404).json({ message: "User tidak ditemukan" });

            res.json(result[0]);
        }
    );
};

// Update user profile
export const updateUser = (req, res) => {
    const userId = req.params.id;
    const { name, phone } = req.body;

    db.query(
        "UPDATE users SET name = ?, phone = ? WHERE id = ?",
        [name, phone, userId],
        err => {
            if (err)
                return res.status(500).json({ message: "Gagal update profil" });

            res.json({ message: "Profil berhasil diperbarui" });
        }
    );
};

// Ganti password user (scope lokal/demo: identitas diambil dari params.id, wajib verifikasi password saat ini)
export const changePassword = (req, res) => {
    const userId = req.params.id;
    const { currentPassword, newPassword, confirmPassword } = req.body;

    if (
        typeof currentPassword !== "string" ||
        typeof newPassword !== "string" ||
        !currentPassword ||
        !newPassword
    ) {
        return res.status(400).json({ message: "Password saat ini dan password baru wajib diisi" });
    }

    if (confirmPassword !== undefined && newPassword !== confirmPassword) {
        return res.status(400).json({ message: "Konfirmasi password baru tidak cocok" });
    }

    db.query(
        "SELECT id, password FROM users WHERE id = ?",
        [userId],
        (err, results) => {
            if (err)
                return res.status(500).json({ message: "Error database" });

            if (results.length === 0)
                return res.status(404).json({ message: "User tidak ditemukan" });

            const user = results[0];

            bcrypt.compare(currentPassword, user.password, (err2, match) => {
                if (err2)
                    return res.status(500).json({ message: "Error verifikasi password" });

                if (!match)
                    return res.status(400).json({ message: "Password saat ini salah" });

                bcrypt.hash(newPassword, 10, (err3, hash) => {
                    if (err3)
                        return res.status(500).json({ message: "Gagal enkripsi password" });

                    db.query(
                        "UPDATE users SET password = ? WHERE id = ?",
                        [hash, userId],
                        err4 => {
                            if (err4)
                                return res.status(500).json({ message: "Gagal memperbarui password" });

                            res.json({ message: "Password berhasil diperbarui" });
                        }
                    );
                });
            });
        }
    );
};
