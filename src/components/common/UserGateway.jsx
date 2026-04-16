import AdminPanel from './AdminPanel';

function UserGateway({ user }) {

  if (user.status === 'suspended') {

    return <div>Contact Support</div>;

  }

  if (user.role === 'admin') {

    return <AdminPanel />;

  }

  return (

    <div>

      <h2>Welcome, {user.name}</h2>

      <p>Status: {user.status}</p>

    </div>

  );

}

export default UserGateway;