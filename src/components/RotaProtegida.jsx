cat << 'EOF' > src/components/RotaProtegida.jsx
import { Navigate } from "react-router-dom";

export default function RotaProtegida({ usuarioLogado, children }) {
  if (!usuarioLogado) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
EOF