import { NavLink } from "react-router-dom";

export const Navbar = () => {
  return (
    <nav>
      <ul>
          <li>
              <NavLink to="/">Home</NavLink>
          </li>
          <li>
              <NavLink to="/token-launchpad">Token Launchpad</NavLink>
          </li>
          <li>
              <NavLink to="/token-balance">Token Balance</NavLink>
          </li>
          <li>
              <NavLink to="/token-transfer">Token Transfer</NavLink>
          </li>
          <li>
              <NavLink to="/swap">Swap</NavLink>
          </li>
          <li>
              <NavLink to="/liquidity-pool">Liquidity Pool</NavLink>
          </li>
      </ul>
    </nav>
  );
};
