// components/GameBoard.js
"use client";
import { useGameManager } from '../hooks/useGameManager';
import PlayerCard from './PlayerCard';
import ActionButtons from './ActionButtons';
import styles from './GameBoard.module.css';

const GameBoard = ({ gameMode, onRestart }) => {
    const { turn, log, player1, player2, executeAction, getWinner, resetGame } = useGameManager(gameMode);
    const winner = getWinner();

    const handleRestartClick = () => {
        resetGame();
        onRestart();
    };

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Batalha por Turnos</h1>
            <div className={styles.players}>
                <PlayerCard name="Jogador 1" health={player1.health} isCurrentTurn={turn === 'Jogador 1'} />
                <span className={styles.vs}>VS</span>
                <PlayerCard name={gameMode === 'vs_ai' ? 'Máquina' : 'Jogador 2'} health={player2.health} isCurrentTurn={turn === 'Jogador 2'} />
            </div>

            {winner ? (
                <>
                    <div className={styles.winner}>
                        <h2>{winner} venceu!</h2>
                    </div>
                    <button className={styles.restartButton} onClick={handleRestartClick}>
                        Voltar para a seleção
                    </button>
                </>
            ) : (
                <>
                    <p className={styles.turnInfo}>
                        É a vez do **{turn === 'Jogador 1' ? 'Jogador 1' : gameMode === 'vs_ai' ? 'Máquina' : 'Jogador 2'}**.
                    </p>
                    {turn === 'Jogador 1' || gameMode === 'vs_player' ? (
                        <ActionButtons onAction={executeAction} />
                    ) : (
                        <p className={styles.aiMessage}>A máquina está pensando...</p>
                    )}
                </>
            )}

            <div className={styles.log}>
                <h2 className={styles.logTitle}>Registro de Batalha</h2> {/* Traduzido */}
                <ul className={styles.logList}>
                    {log.map((entry, index) => (
                        <li key={index}>{entry}</li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default GameBoard;