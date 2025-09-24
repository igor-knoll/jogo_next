// components/PlayerCard.js
import styles from './PlayerCard.module.css';

const PlayerCard = ({ name, health, isCurrentTurn }) => {
    const cardClasses = `${styles.card} ${isCurrentTurn ? styles.currentTurn : ''}`;

    const healthPercentage = Math.max(0, health);
    const healthStyle = { width: `${healthPercentage}%` };

    let healthBarColor = '';
    if (healthPercentage > 70) {
        healthBarColor = styles.healthHigh;
    } else if (healthPercentage > 30) {
        healthBarColor = styles.healthMedium;
    } else {
        healthBarColor = styles.healthLow;
    }

    return (
        <div className={cardClasses}>
            <h2>{name}</h2>
            <div className={styles.healthBar}>
                <div
                    className={`${styles.health} ${healthBarColor}`}
                    style={healthStyle}
                ></div>
            </div>
            <p>Saúde: {health}/100</p>
        </div>
    );
};

export default PlayerCard;