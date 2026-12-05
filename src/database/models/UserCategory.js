module.exports = (sequelize, DataTypes) => {
    const UserCategory = sequelize.define('UserCategory', {
        id: {
            type: DataTypes.INTEGER.UNSIGNED,
            primaryKey: true,
            autoIncrement: true
        },
        name: {
            type: DataTypes.STRING(50),
            allowNull: false
        }
    }, {
        tableName: 'user_categories',
        timestamps: false
    });

    UserCategory.associate = (models) => {
        UserCategory.hasMany(models.User, {
            as: 'users',
            foreignKey: 'category_id'
        });
    };

    return UserCategory;
};
