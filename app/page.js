// app/page.js
"use client";
import { useState } from 'react';
import GameBoard from './components/GameBoard';
import styles from './page.module.css';

export default function HomePage() {
    const [gameMode, setGameMode] = useState(null); // 'vs_player' ou 'vs_ai'

    const handleSelectMode = (mode) => {
        setGameMode(mode);
    };

    const handleRestart = () => {
        setGameMode(null);
    };

    if (gameMode) {
        return <GameBoard gameMode={gameMode} onRestart={handleRestart} />;
    }

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Batalha por Turnos</h1>
            <p className={styles.description}>Escolha o modo de jogo:</p>
            <div className={styles.buttons}>
                <button className={styles.button} onClick={() => handleSelectMode('vs_player')}>
                    2 Jogadores
                </button>
                <button className={styles.button} onClick={() => handleSelectMode('vs_ai')}>
                    1 Jogador (vs. Máquina)
                </button>
            </div>
        </div>
    );
}