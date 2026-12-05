module.exports = (sequelize, DataTypes) => {
    const ProductCategory = sequelize.define('ProductCategory', {
        id: {
            type: DataTypes.INTEGER.UNSIGNED,
            primaryKey: true,
            autoIncrement: true
        },
        name: {
            type: DataTypes.STRING(100),
            allowNull: false
        }
    }, {
        tableName: 'product_categories',
        timestamps: false
    });

    ProductCategory.associate = (models) => {
        ProductCategory.hasMany(models.Product, {
            as: 'products',
            foreignKey: 'category_id'
        });
    };

    return ProductCategory;
};
