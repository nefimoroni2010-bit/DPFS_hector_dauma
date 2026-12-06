const db = require('../../database/models');

const usersApiController = {
    list: async (req, res) => {
        try {
            const users = await db.User.findAll();
            const host = `${req.protocol}://${req.get('host')}`;

            const formattedUsers = users.map(user => ({
                id: user.id,
                name: `${user.first_name} ${user.last_name}`,
                email: user.email,
                detail: `${host}/api/users/${user.id}`
            }));

            return res.json({
                count: users.length,
                users: formattedUsers
            });
        } catch (error) {
            console.error(error);
            return res.status(500).json({ error: 'Error al obtener usuarios' });
        }
    },

    detail: async (req, res) => {
        try {
            const user = await db.User.findByPk(req.params.id, {
                attributes: { exclude: ['password', 'category_id'] }
            });

            if (!user) {
                return res.status(404).json({ error: 'Usuario no encontrado' });
            }

            const host = `${req.protocol}://${req.get('host')}`;
            const userPlain = user.get({ plain: true });

            return res.json({
                ...userPlain,
                imageUrl: `${host}/assets/img/users/${user.image}`
            });
        } catch (error) {
            console.error(error);
            return res.status(500).json({ error: 'Error al obtener el detalle del usuario' });
        }
    }
};

module.exports = usersApiController;
