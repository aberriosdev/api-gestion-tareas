const Tarea = require('../models/tarea');

const tareaController = {
  getAll: async (req, res) => {
    try {
      const tareas = await Tarea.findAll();
      res.json(tareas);
    } catch (error) {
      res.status(500).json({ error: 'Error al obtener tareas' });
    }
  },

  getById: async (req, res) => {
    try {
      const { id } = req.params;
      const tarea = await Tarea.findByPk(id);
      if (!tarea) {
        return res.status(404).json({ error: 'Tarea no encontrada' });
      }
      res.json(tarea);
    } catch (error) {
      res.status(500).json({ error: 'Error al buscar la tarea' });
    }
  },

  create: async (req, res) => {
    try {
      const nuevaTarea = await Tarea.create(req.body);
      res.status(201).json(nuevaTarea);
    } catch (error) {
      res.status(400).json({ error: 'Error al crear la tarea' });
    }
  },

  update: async (req, res) => {
    try {
      const { id } = req.params;
      const [updated] = await Tarea.update(req.body, { where: { id } });
      if (updated === 0) {
        return res.status(404).json({ error: 'Tarea no encontrada para actualizar' });
      }
      const tareaActualizada = await Tarea.findByPk(id);
      res.json(tareaActualizada);
    } catch (error) {
      res.status(500).json({ error: 'Error al actualizar' });
    }
  },

  delete: async (req, res) => {
    try {
      const { id } = req.params;
      const filasBorradas = await Tarea.destroy({ where: { id: id } });
      if (filasBorradas === 0) {
        return res.status(404).json({ error: 'Tarea no encontrada' });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: 'Error al eliminar la tarea' });
    }
  }
};

module.exports = tareaController;