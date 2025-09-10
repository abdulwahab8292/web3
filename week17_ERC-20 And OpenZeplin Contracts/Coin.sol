// SPDX-License-Identifier: MIT
pragma solidity ^0.8.13;

contract MyCoin {
    mapping(address => uint) private balances;
    mapping(address => mapping(address => uint)) private allowances;

    address public owner;
    uint public totalSupply;
    uint public rate = 1 ether; // 1 token = 1 ETH (change if needed)

    event Transfer(address indexed from, address indexed to, uint value);
    event Approval(address indexed owner, address indexed spender, uint value);
    event Mint(address indexed to, uint value);
    event Withdraw(address indexed owner, uint value);

    constructor() {
        owner = msg.sender;
    }

    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner can call this function");
        _;
    }

    modifier enoughBal(uint _amnt) {
        require(balances[msg.sender] >= _amnt, "Not enough balance");
        _;
    }

    // Mint tokens only to owner
    function mint(uint _amount) public onlyOwner {
        balances[owner] += _amount;
        totalSupply += _amount;
        emit Mint(owner, _amount);
    }

    // Users buy tokens by sending ETH
    function buyTokens() public payable {
        require(msg.value > 0, "Send ETH to buy tokens");

        uint tokenAmount = msg.value / rate;
        require(tokenAmount > 0, "Not enough ETH sent");

        balances[msg.sender] += tokenAmount;
        totalSupply += tokenAmount;

        emit Mint(msg.sender, tokenAmount);
    }

    // Transfer tokens between users
    function transfer(address _to, uint _amnt) public enoughBal(_amnt) {
        require(_to != address(0), "Invalid recipient");

        balances[msg.sender] -= _amnt;
        balances[_to] += _amnt;

        emit Transfer(msg.sender, _to, _amnt);
    }

    // Allow spender to use tokens from msg.sender
    function approve(address _spender, uint _amnt) public returns (bool) {
        require(_spender != address(0), "Invalid spender");

        allowances[msg.sender][_spender] = _amnt;
        emit Approval(msg.sender, _spender, _amnt);
        return true;
    }

    // Transfer tokens on behalf of owner
    function transferFrom(address _from, address _to, uint _amnt) public returns (bool) {
        require(_to != address(0), "Invalid recipient");
        require(balances[_from] >= _amnt, "Not enough balance");
        require(allowances[_from][msg.sender] >= _amnt, "Allowance exceeded");

        balances[_from] -= _amnt;
        balances[_to] += _amnt;
        allowances[_from][msg.sender] -= _amnt;

        emit Transfer(_from, _to, _amnt);
        return true;
    }

    // View allowance
    function allowance(address _owner, address _spender) public view returns (uint) {
        return allowances[_owner][_spender];
    }

    // Owner withdraws ETH collected
    function withdraw() public onlyOwner {
        uint balance = address(this).balance;
        require(balance > 0, "No ETH to withdraw");

        payable(owner).transfer(balance);
        emit Withdraw(owner, balance);
    }

    // Check balance of any user
    function balanceOf(address account) public view returns (uint) {
        return balances[account];
    }
}
