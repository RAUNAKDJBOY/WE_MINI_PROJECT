import { useEffect } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const StudentProtectedRoute = ({ children }) => {
    const { user } = useSelector((store) => store.auth);
    const navigate = useNavigate();

    useEffect(() => {
        if (!user || user.role !== "Student") {
            navigate("/");
        }
    }, [user, navigate]);

    if (!user || user.role !== "Student") {
        return null;
    }

    return <>{children}</>;
};

export default StudentProtectedRoute;
