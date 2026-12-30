/** @license Apache-2.0 */

'use strict';

/**
* Compute the Cartesian product for two one-dimensional ndarrays.
*
* @module @stdlib/blas-ext-base-ndarray-gcartesian-product
*
* @example
* var vector = require( '@stdlib/ndarray-vector-ctor' );
* var zeros = require( '@stdlib/ndarray-zeros' );
* var gcartesianProduct = require( '@stdlib/blas-ext-base-ndarray-gcartesian-product' );
*
* var x = vector( [ 1.0, 2.0 ], 'generic' );
* var y = vector( [ 3.0, 4.0 ], 'generic' );
* var out = zeros( [ 4, 2 ], {
*     'dtype': 'generic'
* });
*
* var v = gcartesianProduct( [ x, y, out ] );
* // returns <ndarray>[ [ 1.0, 3.0 ], [ 1.0, 4.0 ], [ 2.0, 3.0 ], [ 2.0, 4.0 ] ]
*
* var bool = ( v === out );
* // returns true
*/

// MODULES //

var main = require( './main.js' );


// EXPORTS //

module.exports = main;
