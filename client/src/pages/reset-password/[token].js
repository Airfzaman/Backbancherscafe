import { useRouter } from "next/router";
import ResetPasswordForm from "../../components/ResetPasswordForm";

const ResetPasswordPage = () => {
  const router = useRouter();
  const { token } = router.query;

  if (!token) return null;

  return <ResetPasswordForm token={token} />;
};

export default ResetPasswordPage;
