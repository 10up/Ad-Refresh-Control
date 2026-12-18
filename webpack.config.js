const defaultConfig = require( '@wordpress/scripts/config/webpack.config' );
const path = require( 'path' );

// The plugin loads dist/js/frontend.js (includes/functions/core.php).
module.exports = {
	...defaultConfig,
	entry: {
		frontend: path.resolve( process.cwd(), 'assets/js/frontend', 'frontend.js' ),
	},
	output: {
		...defaultConfig.output,
		path: path.resolve( process.cwd(), 'dist' ),
		filename: 'js/[name].js',
	},
};
