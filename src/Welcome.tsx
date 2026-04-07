interface Props {
  name: string;
  onLogout: () => void;
}

export default function Welcome({ name, onLogout }: Props) {
  return (
    <div>
      <h1>¡Bienvenido, {name}!</h1>
      <p>Has iniciado sesión correctamente.</p>
      <button onClick={onLogout}>Cerrar sesión</button>
    </div>
  );
}
