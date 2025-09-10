import { Heading } from "../components/Heading";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";
import { Outlet } from "react-router-dom";

export const MainLayout = () => {
    return (
        <div className="min-h-screen bg-gray-50">
            <div className="w-full flex justify-between items-center px-4 py-4 bg-white shadow-sm">
                <div className="flex items-center">
                    <Heading />
                </div>
                <div className="flex items-center">
                    <WalletMultiButton />
                </div>
            </div>
            {/* <div>
                <Navbar />
            </div> */}
            {/* <div>
                <Outlet />
            </div> */}
        </div>
    )
}