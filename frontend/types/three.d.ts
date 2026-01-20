import { extend } from '@react-three/fiber';

declare global {
  namespace JSX {
    interface IntrinsicElements {
      group: any;
      mesh: any;
      ambientLight: any;
      pointLight: any;
      meshBasicMaterial: any;
      tubeGeometry: any;
    }
  }
}
