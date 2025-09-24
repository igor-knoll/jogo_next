// components/ActionButtons.js
import styles from './ActionButtons.module.css';

const ActionButtons = ({ onAction }) => {
    return (
        <div className={styles.container}>
            <button onClick={() => onAction('attack')} className={styles.attack}>Atacar</button> {/* Traduzido */}
            <button onClick={() => onAction('defend')} className={styles.defend}>Defender</button> {/* Traduzido */}
            <button onClick={() => onAction('heal')} className={styles.heal}>Curar</button> {/* Traduzido */}
        </div>
    );
};

export default ActionButtons;