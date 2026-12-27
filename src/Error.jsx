import Alert from "@mui/material/Alert";

const ErrorPage = () => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
      }}
    >
      <Alert severity="error">This page doesn't exist</Alert>
    </div>
  );
};

export default ErrorPage;
