
const SummaryCard = ({ title, amount, icon, color, description}) => {
    return (
        <div className="summary-card">

        {/* Card heading and icon */}
        <div className="summary-card-header">
            <span>{title}</span>

            <div 
            className="summary-card-icon"
            style={{ backgroundColor: color}}
            >
                {icon}
            </div>
        </div>


        {/* Financial amount */}
        <h3 className="summary-card-amount">
            ₹{amount.toLocaleString('en-IN')}
        </h3>


        {/* Additional information */}
        <p className="summary-card-description">
            {description}
        </p>


        </div>
    );
};

export default SummaryCard;