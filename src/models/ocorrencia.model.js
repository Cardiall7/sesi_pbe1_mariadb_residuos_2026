const db = require('../config/db');

class OcorrenciaModel {
    static async getAll() {
        const [rows] = await db.query('SELECT * FROM ocorrencias');
        return rows;
    }

    static async getById(id) {
        const [rows] = await db.query('SELECT * FROM ocorrencias WHERE id = ?', [id]);
        return rows[0];
    }

    static async create(dados) {
        const { usuarioId, local, tipoResiduo, nivelRisco, data, status } = dados;
        const [result] = await db.query(
            'INSERT INTO ocorrencias (usuarioId, local, tipoResiduo, nivelRisco, data, status) VALUES (?, ?, ?, ?, ?, ?)',
            [usuarioId, local, tipoResiduo, nivelRisco, data, status]
        );
        return { id: result.insertId, ...dados };
    }

    static async update(id, dados) {
        const { usuarioId, local, tipoResiduo, nivelRisco, data, status } = dados;
        const [result] = await db.query(
            'UPDATE ocorrencias SET usuarioId = ?, local = ?, tipoResiduo = ?, nivelRisco = ?, data = ?, status = ? WHERE id = ?',
            [usuarioId, local, tipoResiduo, nivelRisco, data, status, id]
        );
        return result.affectedRows > 0;
    }

    static async delete(id) {
        const [result] = await db.query('DELETE FROM ocorrencias WHERE id = ?', [id]);
        return result.affectedRows > 0;
    }
}

module.exports = OcorrenciaModel;