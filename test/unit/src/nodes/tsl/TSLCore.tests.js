import { Fn, float, int, nodeObject, nodeObjectAssignable } from '../../../../../src/Three.TSL.js';

export default QUnit.module( 'Nodes', () => {

	QUnit.module( 'TSL', () => {

		QUnit.module( 'TSLCore', () => {

			QUnit.test( 'Scalar constant independence', ( assert ) => {

				for ( const value of [ 0, 1, 2, 3, - 1, - 2 ] ) {

					for ( const [ name, create ] of Object.entries( { int, float } ) ) {

						const first = create( value );
						const second = create( value );

						assert.notStrictEqual( first, second, `${ name }(${ value }) creates independent constants` );
						assert.strictEqual( first.value, value, `${ name }(${ value }) preserves the value` );
						assert.strictEqual( second.value, value, `${ name }(${ value }) preserves the second value` );
						assert.true( first.assignable, `${ name }(${ value }) is assignable` );
						assert.false( first.isWeak, `${ name }(${ value }) keeps its explicit type` );

					}

				}

			} );

			QUnit.test( 'Assignable shared constants', ( assert ) => {

				const shared = nodeObject( 1 );
				const first = nodeObjectAssignable( 1 );
				const second = nodeObjectAssignable( shared );

				assert.strictEqual( nodeObject( 1 ), shared, 'Plain constants remain cached' );
				assert.notStrictEqual( first, shared, 'Assignable constants do not reuse the shared node' );
				assert.notStrictEqual( second, shared, 'A shared constant passed as a node is copied' );
				assert.notStrictEqual( first, second, 'Assignable constants remain independent' );
				assert.false( shared.assignable, 'The cached constant remains unchanged' );
				assert.true( first.assignable, 'The first copy is assignable' );
				assert.true( second.assignable, 'The second copy is assignable' );
				assert.strictEqual( first.isWeak, shared.isWeak, 'The copy preserves implicit numeric typing' );
				assert.strictEqual( first.toAssignable(), first, 'toAssignable() preserves node identity' );
				assert.strictEqual( nodeObjectAssignable( first ), first, 'A node outside the shared cache retains its identity' );

			} );

			QUnit.test( 'FnNode.setLayout sets shaderNode.nodeType', ( assert ) => {

				const voidFn = Fn( ( [ x ] ) => {

					x.addAssign( 1 );

				} ).setLayout( {
					name: 'voidFn',
					type: 'void',
					inputs: [ { name: 'x', type: 'float' } ]
				} );

				const floatFn = Fn( ( [ x ] ) => x.mul( 2 ) ).setLayout( {
					name: 'floatFn',
					type: 'float',
					inputs: [ { name: 'x', type: 'float' } ]
				} );

				const voidFnCtor = Fn( ( [ x ] ) => {

					x.addAssign( 1 );

				}, {
					name: 'voidFnCtor',
					type: 'void',
					inputs: [ { name: 'x', type: 'float' } ]
				} );

				assert.strictEqual( voidFn.shaderNode.nodeType, 'void', 'setLayout sets void nodeType' );
				assert.strictEqual( floatFn.shaderNode.nodeType, 'float', 'setLayout sets float nodeType' );
				assert.strictEqual( voidFnCtor.shaderNode.nodeType, 'void', 'Fn constructor with full layout sets void nodeType' );

				const v = float( 1 ).toVar();
				assert.false( voidFn( v ).assignable, 'void layout call is stacked rather than returned assignable' );
				assert.true( floatFn( v ).assignable, 'float layout call remains assignable' );

			} );

		} );

	} );

} );
