import { Navigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

export default function ProtectedRoute({ children }) {
  const { user, checked } = useAuth();
  if (!checked) {
    return (
      <div
        data-testid="protected-route-loading"
        className="min-h-screen flex items-center justify-center bg-[#FAF9FC]"
      >
        <div className="flex items-center gap-3 text-[#7B5C9D]">
          <div className="w-2 h-2 rounded-full bg-[#9D84B7] animate-pulse" />
          <span className="text-xs uppercase tracking-[0.3em]">Loading</span>
        </div>
      </div>
    );
  }
  if (!user) return <Navigate to="/login" replace />;
  return children;
}
