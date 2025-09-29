module.exports = (sequelize, Sequelize) => {
	const Media = sequelize.define('media', {
		id: {
			type: Sequelize.UUID,
			primaryKey: true,
			defaultValue: Sequelize.UUIDV4
		},
		original_name: {
			type: Sequelize.STRING,
			allowNull: false
		},
		path: {
			type: Sequelize.STRING,
			allowNull: false
		},
		mime_data: {
			type: Sequelize.TEXT
		},
		user_id: {
			type: Sequelize.UUID,
			allowNull: false,
			// references: {
			// 	model: 'users',
			// 	key: 'id'
			// }
		},
		project_id: {
			type: Sequelize.UUID,
			allowNull: false,
			// references: {
			// 	model: 'projects',
			// 	key: 'id'
			// }
		},
		created_by: {
			type: Sequelize.UUID,
			references: {
				model: 'users',
				key: 'id'
			}
		}
	},
	{
		createdAt: 'created_at',
		updatedAt: 'updated_at',
		tableName: 'media'
	})

	Media.associate = (models) => {
		Media.belongsTo(models.User, { 
			foreignKey: 'user_id',
			as: 'user'
		});

		// User.hasMany(Media, {
		// 	foreignKey: 'user_id',
		// 	as: 'media'
		// });

		// Media.belongsTo(models.User, { 
		// 	foreignKey: 'created_by',
		// 	as: 'creator'
		// });
		Media.belongsTo(models.Project, { 
			foreignKey: 'project_id',
			as: 'project'
		});

		// Project.hasMany(Media, {
		// 	foreignKey: 'project_id',
		// 	as: 'media'
		// });
	};

	return Media
}