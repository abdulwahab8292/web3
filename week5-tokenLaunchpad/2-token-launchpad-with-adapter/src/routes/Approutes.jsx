import { Routes, Route } from "react-router-dom";
import { Home } from "../pages/Home";
import { TokenLaunchpad } from "../pages/TokenLaunchpad";
import { TokenBalance } from "../pages/TokenBalance";
import { TokenTransfer } from "../pages/TokenTransfer";
import { Swap } from "../pages/Swap";
import { LiquidityPool } from "../pages/LiquidityPool";

export const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<Home />}>
                <Route path="token-launchpad" element={<TokenLaunchpad />} />
                <Route path="token-balance" element={<TokenBalance />} />
                <Route path="token-transfer" element={<TokenTransfer />} />
                <Route path="swap" element={<Swap />} />
                <Route path="liquidity-pool" element={<LiquidityPool />} />
            </Route>
            <Route path="*" element={<NotFound />} />
        </Routes>
    )
}