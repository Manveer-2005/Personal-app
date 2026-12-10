import { useEffect } from 'react';
export default function withLogger(Wrapped) {
  return function Logged(props) {
    useEffect(() => {
      console.log(`${Wrapped.name} mounted`);
      return () => console.log(`${Wrapped.name} unmounted`);
    }, []);
    return <Wrapped {...props} />;
  };
}
