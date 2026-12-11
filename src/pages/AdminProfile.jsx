import { useNavigate } from "react-router-dom";

function AdminProfile() {
    const navigate = useNavigate();

    const admin = JSON.parse(localStorage.getItem("admin") || "{}");

    return (
        <div
            style={{
                minHeight: "100vh",
                padding: "30px",
                boxSizing: "border-box",
                background: "#f4f6f9",
                fontFamily: "Arial, sans-serif",
            }}
        >
            {/* Page Header */}
            <div style={{ marginBottom: "25px" }}>
                <h1 style={{ margin: 0, color: "#1f2937" }}>
                    Admin Profile
                </h1>

                <p style={{ color: "#6b7280" }}>
                    View your administrator account information.
                </p>
            </div>

            {/* Profile Card */}
            <div
                style={{
                    background: "#ffffff",
                    width: "100%",
                    maxWidth: "650px",
                    padding: "30px",
                    borderRadius: "12px",
                    border: "1px solid #e5e7eb",
                    boxShadow: "0 2px 10px rgba(0,0,0,0.04)",
                    boxSizing: "border-box",
                }}
            >
                {/* Profile Icon */}
                <div
                    style={{
                        width: "75px",
                        height: "75px",
                        borderRadius: "50%",
                        background: "#dbeafe",
                        color: "#2563eb",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "32px",
                        fontWeight: "bold",
                        marginBottom: "20px",
                    }}
                >
                    {admin.email ? admin.email.charAt(0).toUpperCase() : "A"}
                </div>

                <h2
                    style={{
                        margin: "0 0 25px",
                        color: "#1f2937",
                        fontSize: "21px",
                    }}
                >
                    Administrator Information
                </h2>

                {/* Email */}
                <div style={{ marginBottom: "22px" }}>
                    <p style={labelStyle}>Email Address</p>

                    <p style={valueStyle}>
                        {admin.email || "Not available"}
                    </p>
                </div>

                {/* Role */}
                <div style={{ marginBottom: "22px" }}>
                    <p style={labelStyle}>Account Role</p>

                    <span
                        style={{
                            display: "inline-block",
                            background: "#dcfce7",
                            color: "#166534",
                            padding: "6px 12px",
                            borderRadius: "20px",
                            fontSize: "13px",
                            fontWeight: "600",
                            textTransform: "uppercase",
                        }}
                    >
                        {admin.role || "Admin"}
                    </span>
                </div>

                {/* Account ID */}
                <div style={{ marginBottom: "25px" }}>
                    <p style={labelStyle}>Admin Account ID</p>

                    <p
                        style={{
                            ...valueStyle,
                            overflowWrap: "anywhere",
                        }}
                    >
                        {admin.id || admin._id || "Not available"}
                    </p>
                </div>

                {/* Account Type */}
                <div style={{ marginBottom: "28px" }}>
                    <p style={labelStyle}>Account Type</p>

                    <p style={valueStyle}>
                        Administrator
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() => navigate("/dashboard")}
                    style={{
                        padding: "12px 22px",
                        background: "#2563eb",
                        color: "#ffffff",
                        border: "none",
                        borderRadius: "7px",
                        cursor: "pointer",
                        fontWeight: "600",
                    }}
                >
                    Back to Dashboard
                </button>
            </div>
        </div>
    );
}

const labelStyle = {
    color: "#6b7280",
    fontSize: "13px",
    fontWeight: "600",
    marginBottom: "7px",
};

const valueStyle = {
    color: "#1f2937",
    fontSize: "15px",
    fontWeight: "500",
    margin: 0,
};

export default AdminProfile;














// import { useNavigate } from "react-router-dom";

// function AdminProfile() {
//     const navigate = useNavigate();

//     const admin = JSON.parse(localStorage.getItem("admin") || "{}");

//     return (
//         <div
//             style={{
//                 minHeight: "100vh",
//                 padding: "30px",
//                 boxSizing: "border-box",
//                 background: "#f4f6f9",
//                 fontFamily: "Arial, sans-serif",
//             }}
//         >
//             {/* Page Header */}
//             <div style={{ marginBottom: "25px" }}>
//                 <h1 style={{ margin: 0, color: "#1f2937" }}>
//                     Admin Profile
//                 </h1>

//                 <p style={{ color: "#6b7280" }}>
//                     View your administrator account information.
//                 </p>
//             </div>

//             {/* Profile Card */}
//             <div
//                 style={{
//                     background: "#ffffff",
//                     width: "100%",
//                     maxWidth: "650px",
//                     padding: "30px",
//                     borderRadius: "12px",
//                     border: "1px solid #e5e7eb",
//                     boxShadow: "0 2px 10px rgba(0,0,0,0.04)",
//                     boxSizing: "border-box",
//                 }}
//             >
//                 {/* Profile Icon */}
//                 <div
//                     style={{
//                         width: "75px",
//                         height: "75px",
//                         borderRadius: "50%",
//                         background: "#dbeafe",
//                         color: "#2563eb",
//                         display: "flex",
//                         alignItems: "center",
//                         justifyContent: "center",
//                         fontSize: "32px",
//                         fontWeight: "bold",
//                         marginBottom: "20px",
//                     }}
//                 >
//                     {admin.email ? admin.email.charAt(0).toUpperCase() : "A"}
//                 </div>

//                 <h2
//                     style={{
//                         margin: "0 0 25px",
//                         color: "#1f2937",
//                         fontSize: "21px",
//                     }}
//                 >
//                     Administrator Information
//                 </h2>

//                 {/* Email */}
//                 <div style={{ marginBottom: "22px" }}>
//                     <p style={labelStyle}>Email Address</p>

//                     <p style={valueStyle}>
//                         {admin.email || "Not available"}
//                     </p>
//                 </div>

//                 {/* Role */}
//                 <div style={{ marginBottom: "22px" }}>
//                     <p style={labelStyle}>Account Role</p>

//                     <span
//                         style={{
//                             display: "inline-block",
//                             background: "#dcfce7",
//                             color: "#166534",
//                             padding: "6px 12px",
//                             borderRadius: "20px",
//                             fontSize: "13px",
//                             fontWeight: "600",
//                             textTransform: "uppercase",
//                         }}
//                     >
//                         {admin.role || "Admin"}
//                     </span>
//                 </div>

//                 {/* Account ID */}
//                 <div style={{ marginBottom: "25px" }}>
//                     <p style={labelStyle}>Admin Account ID</p>

//                     <p
//                         style={{
//                             ...valueStyle,
//                             overflowWrap: "anywhere",
//                         }}
//                     >
//                         {admin.id || admin._id || "Not available"}
//                     </p>
//                 </div>

//                 {/* Account Type */}
//                 <div style={{ marginBottom: "28px" }}>
//                     <p style={labelStyle}>Account Type</p>

//                     <p style={valueStyle}>
//                         Administrator
//                     </p>
//                 </div>

//                 <button
//                     type="button"
//                     onClick={() => navigate("/")}
//                     style={{
//                         padding: "12px 22px",
//                         background: "#2563eb",
//                         color: "#ffffff",
//                         border: "none",
//                         borderRadius: "7px",
//                         cursor: "pointer",
//                         fontWeight: "600",
//                     }}
//                 >
//                     Back to Dashboard
//                 </button>
//             </div>
//         </div>
//     );
// }

// const labelStyle = {
//     color: "#6b7280",
//     fontSize: "13px",
//     fontWeight: "600",
//     marginBottom: "7px",
// };

// const valueStyle = {
//     color: "#1f2937",
//     fontSize: "15px",
//     fontWeight: "500",
//     margin: 0,
// };

// export default AdminProfile;
