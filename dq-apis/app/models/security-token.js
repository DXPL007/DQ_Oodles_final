module.exports = (sequelize, Sequelize) => {
	const SecurityToken = sequelize.define('security_token', {
		id: {
			type: Sequelize.UUID,
			primaryKey: true,
			defaultValue: Sequelize.UUIDV4
		},
		token: {
			type: Sequelize.UUID,
			defaultValue: Sequelize.UUIDV4,
			allowNull: false
		},
		type: {
			type: Sequelize.STRING,
			allowNull: false,
			validate: {
				isIn: [['account_verification', 'reset_password']]
			}
		},
		valid_till: {
			type: Sequelize.DATE,
			allowNull: false
		}
		// user_id is managed by sequelize association
	},
	{
		createdAt: 'created_at',
		updatedAt: 'updated_at'
	})

	SecurityToken.associate = (models) => {
		SecurityToken.belongsTo(models.User, { 
			foreignKey: { name: 'user_id', allowNull: false }, 
			onDelete: 'CASCADE' 
		});
	};

	return SecurityToken
}
