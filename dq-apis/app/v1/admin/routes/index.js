
module.exports = (app) => {
	require('./public')(app)
	require('./private')(app)
}


