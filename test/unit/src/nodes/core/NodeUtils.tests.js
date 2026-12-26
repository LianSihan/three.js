import {
	getAlignmentFromType,
	getLengthFromType,
	getMemoryLengthFromType,
	getTypedArrayFromType
} from '../../../../../src/nodes/core/NodeUtils.js';
import StructTypeNode from '../../../../../src/nodes/core/StructTypeNode.js';

export default QUnit.module( 'Nodes', () => {

	QUnit.module( 'Core', () => {

		QUnit.module( 'NodeUtils', () => {

			QUnit.test( 'getTypedArrayFromType', ( assert ) => {

				assert.strictEqual( getTypedArrayFromType( 'float' ), Float32Array );
				assert.strictEqual( getTypedArrayFromType( 'int' ), Int32Array );
				assert.strictEqual( getTypedArrayFromType( 'uint' ), Uint32Array );

				assert.strictEqual( getTypedArrayFromType( 'f32' ), Float32Array );
				assert.strictEqual( getTypedArrayFromType( 'i32' ), Int32Array );
				assert.strictEqual( getTypedArrayFromType( 'u32' ), Uint32Array );

				assert.strictEqual( getTypedArrayFromType( 'ivec2' ), Int32Array );
				assert.strictEqual( getTypedArrayFromType( 'uvec3' ), Uint32Array );
				assert.strictEqual( getTypedArrayFromType( 'vec4' ), Float32Array );

				assert.strictEqual( getTypedArrayFromType( 'vec2i' ), Int32Array );
				assert.strictEqual( getTypedArrayFromType( 'vec3u' ), Uint32Array );
				assert.strictEqual( getTypedArrayFromType( 'vec4f' ), Float32Array );

				assert.strictEqual( getTypedArrayFromType( 'vec2<i32>' ), Int32Array );
				assert.strictEqual( getTypedArrayFromType( 'vec3<u32>' ), Uint32Array );
				assert.strictEqual( getTypedArrayFromType( 'vec4<f32>' ), Float32Array );

				assert.strictEqual( getTypedArrayFromType( 'vec2< i32 >' ), Int32Array );
				assert.strictEqual( getTypedArrayFromType( 'vec3< u32 >' ), Uint32Array );

				assert.strictEqual( getTypedArrayFromType( 'mat3x3<f32>' ), Float32Array );

			} );

			QUnit.test( 'getLengthFromType / getMemoryLengthFromType / getAlignmentFromType', ( assert ) => {

				const scalars = [ 'float', 'int', 'uint', 'bool', 'f32', 'i32', 'u32' ];

				for ( const type of scalars ) {

					assert.strictEqual( getLengthFromType( type ), 1, `length ${ type }` );
					assert.strictEqual( getMemoryLengthFromType( type ), 1, `memory length ${ type }` );
					assert.strictEqual( getAlignmentFromType( type ), 1, `alignment ${ type }` );

				}

				assert.strictEqual( getLengthFromType( 'vec2<f32>' ), 2 );
				assert.strictEqual( getMemoryLengthFromType( 'vec2<f32>' ), 2 );
				assert.strictEqual( getAlignmentFromType( 'vec2<f32>' ), 2 );

				assert.strictEqual( getLengthFromType( 'vec3<i32>' ), 3 );
				assert.strictEqual( getMemoryLengthFromType( 'vec3<i32>' ), 3 );
				assert.strictEqual( getAlignmentFromType( 'vec3<i32>' ), 4 );

				assert.strictEqual( getLengthFromType( 'vec4<u32>' ), 4 );
				assert.strictEqual( getMemoryLengthFromType( 'vec4<u32>' ), 4 );
				assert.strictEqual( getAlignmentFromType( 'vec4<u32>' ), 4 );

				assert.strictEqual( getLengthFromType( 'mat3x3<f32>' ), 9 );
				assert.strictEqual( getMemoryLengthFromType( 'mat3x3<f32>' ), 12 );
				assert.strictEqual( getAlignmentFromType( 'mat3x3<f32>' ), 4 );

			} );

			QUnit.test( 'StructTypeNode.getLength with WGSL types', ( assert ) => {

				const layout = new StructTypeNode( {
					a: 'f32',
					b: 'i32',
					c: 'u32',
					d: 'vec4<i32>'
				} );

				assert.strictEqual( layout.getLength(), 8 );

			} );

		} );

	} );

} );
