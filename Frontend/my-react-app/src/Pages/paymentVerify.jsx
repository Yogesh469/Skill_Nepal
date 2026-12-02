
import React, { useEffect, useState } from "react";
import axios from "axios";
import { CheckCircle, XCircle, LoaderCircle } from "lucide-react";
import { Link, useNavigate } from "react-router";

const PaymentVerify = () => {

    const [loading, setLoading] = useState(true);
    const [success, setSuccess] = useState(false);
    const [message, setMessage] = useState("Verifying your payment...");
    const [plan, setPlan] = useState("");

    const navigate = useNavigate();

    useEffect(() => {

        const verifyPayment = async () => {
            try {
                const params = new URLSearchParams(window.location.search);
                const pidx = params.get("pidx");

                if (!pidx) {
                    setMessage("Payment ID not found.");
                    setLoading(false);
                    return;
                }

                const response = await axios.post(
                    "https://skill-nepal-backend.vercel.app/paymentapi/verify",
                    { pidx },
                    { withCredentials: true }
                );

                setSuccess(true);
                setPlan(response.data.subscription?.plan || response.data.plan);
                setMessage(response.data.message);

            } catch (error) {

                console.error(
                    "Payment verification error:",
                    error.response?.data || error.message
                );

                setSuccess(false);
                setMessage(
                    error.response?.data?.message ||
                    "Payment verification failed. Please contact support."
                );

            } finally {
                setLoading(false);
            }
        };

        verifyPayment();

    }, []);

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">

            <div className="bg-white shadow-lg rounded-2xl p-10 max-w-md w-full text-center">

                {loading ? (
                    <>
                        <LoaderCircle className="w-16 h-16 text-blue-600 animate-spin mx-auto mb-5" />

                        <h1 className="text-2xl font-bold text-gray-800 mb-2">
                            Verifying Payment
                        </h1>

                        <p className="text-gray-500">
                            Please wait while we verify your Khalti payment.
                        </p>
                    </>
                ) : success ? (
                    <>
                        <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-5" />

                        <h1 className="text-2xl font-bold text-gray-800 mb-2">
                            Payment Successful!
                        </h1>

                        <p className="text-gray-600 mb-3">
                            {message}
                        </p>

                        <p className="text-blue-600 font-semibold mb-6">
                            Your {plan} subscription is now active.
                        </p>

                        <Link
                            to="/user-profile"
                            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
                        >
                            Go to Profile
                        </Link>
                    </>
                ) : (
                    <>
                        <XCircle className="w-16 h-16 text-red-500 mx-auto mb-5" />

                        <h1 className="text-2xl font-bold text-gray-800 mb-2">
                            Payment Verification Failed
                        </h1>

                        <p className="text-gray-500 mb-6">
                            {message}
                        </p>

                        <button
                            onClick={() => navigate("/pricing")}
                            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
                        >
                            Back to Pricing
                        </button>
                    </>
                )}

            </div>
        </div>
    );
};

export default PaymentVerify;
