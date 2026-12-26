import { PerspectiveCamera, OrthographicCamera } from 'three';
import { TrackballControls } from '../../../../examples/jsm/controls/TrackballControls.js';

function createElement() {

	const element = document.createElement( 'div' );
	document.body.appendChild( element );

	return element;

}

export default QUnit.module( 'Addons', () => {

	QUnit.module( 'Controls', () => {

		QUnit.module( 'TrackballControls', () => {

			QUnit.test( 'wheel dispatches start, change, end and updates perspective camera', ( assert ) => {

				const element = createElement();
				const camera = new PerspectiveCamera( 60, 1, 0.1, 100 );
				camera.position.set( 0, 0, 10 );

				const controls = new TrackballControls( camera, element );
				controls.staticMoving = true;

				const events = [];
				controls.addEventListener( 'start', () => events.push( 'start' ) );
				controls.addEventListener( 'change', () => events.push( 'change' ) );
				controls.addEventListener( 'end', () => events.push( 'end' ) );

				element.dispatchEvent( new WheelEvent( 'wheel', { deltaY: - 100, cancelable: true } ) );

				assert.deepEqual( events, [ 'start', 'change', 'end' ], 'Events fire in start, change, end order' );
				assert.ok( camera.position.z < 10, 'Perspective camera moved closer on wheel zoom in' );

				controls.dispose();
				element.remove();

			} );

			QUnit.test( 'wheel dispatches start, change, end and updates orthographic camera', ( assert ) => {

				const element = createElement();
				const camera = new OrthographicCamera( - 5, 5, 5, - 5, 0.1, 100 );
				camera.position.set( 0, 0, 10 );

				const controls = new TrackballControls( camera, element );
				controls.staticMoving = true;

				const events = [];
				controls.addEventListener( 'start', () => events.push( 'start' ) );
				controls.addEventListener( 'change', () => events.push( 'change' ) );
				controls.addEventListener( 'end', () => events.push( 'end' ) );

				element.dispatchEvent( new WheelEvent( 'wheel', { deltaY: - 100, cancelable: true } ) );

				assert.deepEqual( events, [ 'start', 'change', 'end' ], 'Events fire in start, change, end order' );
				assert.ok( camera.zoom > 1, 'Orthographic camera zoomed in on wheel scroll' );

				controls.dispose();
				element.remove();

			} );

			QUnit.test( 'wheel with deltaY 0 does not dispatch change', ( assert ) => {

				const element = createElement();
				const camera = new PerspectiveCamera( 60, 1, 0.1, 100 );
				camera.position.set( 0, 0, 10 );

				const controls = new TrackballControls( camera, element );

				const events = [];
				controls.addEventListener( 'start', () => events.push( 'start' ) );
				controls.addEventListener( 'change', () => events.push( 'change' ) );
				controls.addEventListener( 'end', () => events.push( 'end' ) );

				element.dispatchEvent( new WheelEvent( 'wheel', { deltaY: 0, cancelable: true } ) );

				assert.deepEqual( events, [ 'start', 'end' ], 'No change event fired when zoom does not change' );
				assert.strictEqual( camera.position.z, 10, 'Camera position unchanged' );

				controls.dispose();
				element.remove();

			} );

		} );

	} );

} );
