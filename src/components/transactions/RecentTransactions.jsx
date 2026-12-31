// Recent transactions componen

const RecentTransactions = ({ transactions }) => {
    return (
        <div className="transaction-card">

            {/* Section heading */}
            <div className="transaction-header">
                <div>
                    <h3>Recent Transaction</h3>
                    <p>Your latest financial activities</p>
                </div>
            </div>


            {/* Display transactions dynamically */}
            <div className="transaction-list">
                {transactions.map((transaction) => (
                    <div className="transaction-item" key={transaction.id}>

                        {/* Transaction details */}
                        <div className="transaction-info">
                         <h4>{transaction.title}</h4>
                         <span>{transaction.category} . {transaction.date}</span>
                         </div>


                        {/* Transaction amount */}
                        <div className={`transaction-amount ${transaction.type}`}>
                            {transaction.type === 'income' ? '+' : '-'}
                            ₹{transaction.amount.toLocaleString('en-IN')}
                        </div>

                    </div>
                ))}
            </div>
        </div>
    );
};

export default RecentTransactions;