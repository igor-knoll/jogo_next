// hooks/useGameManager.js
import { useState, useEffect } from 'react';

const INITIAL_HEALTH = 100;

export const useGameManager = (gameMode) => {
    const [turn, setTurn] = useState('Jogador 1');
    const [log, setLog] = useState([]);
    const [player1, setPlayer1] = useState({ health: INITIAL_HEALTH, defense: false });
    const [player2, setPlayer2] = useState({ health: INITIAL_HEALTH, defense: false });

    // Lógica da IA para jogar
    useEffect(() => {
        if (gameMode === 'vs_ai' && turn === 'Jogador 2') {
            const actions = ['attack', 'defend', 'heal'];
            const randomAction = actions[Math.floor(Math.random() * actions.length)];

            const timeoutId = setTimeout(() => {
                executeAction(randomAction);
            }, 1000);

            return () => clearTimeout(timeoutId);
        }
    }, [turn, gameMode]);

    const executeAction = (action) => {
        let nextPlayer1 = { ...player1, defense: false };
        let nextPlayer2 = { ...player2, defense: false };
        const currentPlayer = turn;
        const opponent = turn === 'Jogador 1' ? 'Jogador 2' : 'Jogador 1';

        let logMessage = '';

        if (action === 'attack') {
            const damage = Math.floor(Math.random() * 20) + 10;
            logMessage = `${currentPlayer} ataca!`;

            if (opponent === 'Jogador 2') {
                const effectiveDamage = nextPlayer2.defense ? Math.floor(damage / 2) : damage;
                nextPlayer2.health = Math.max(0, nextPlayer2.health - effectiveDamage);
                logMessage += ` Ele causa ${effectiveDamage} de dano.`;
            } else {
                const effectiveDamage = nextPlayer1.defense ? Math.floor(damage / 2) : damage;
                nextPlayer1.health = Math.max(0, nextPlayer1.health - effectiveDamage);
                logMessage += ` Ele causa ${effectiveDamage} de dano.`;
            }

        } else if (action === 'defend') {
            logMessage = `${currentPlayer} defende. O dano será reduzido pela metade.`;
            if (currentPlayer === 'Jogador 1') {
                nextPlayer1.defense = true;
            } else {
                nextPlayer2.defense = true;
            }

        } else if (action === 'heal') {
            const healAmount = Math.floor(Math.random() * 15) + 10;
            logMessage = `${currentPlayer} se cura em ${healAmount} de vida.`;
            if (currentPlayer === 'Jogador 1') {
                nextPlayer1.health = Math.min(INITIAL_HEALTH, nextPlayer1.health + healAmount);
            } else {
                nextPlayer2.health = Math.min(INITIAL_HEALTH, nextPlayer2.health + healAmount);
            }
        }

        setPlayer1(nextPlayer1);
        setPlayer2(nextPlayer2);
        setLog(prevLog => [...prevLog, logMessage]);
        setTurn(opponent);
    };

    const getWinner = () => {
        if (player1.health <= 0) return 'Jogador 2';
        if (player2.health <= 0) return 'Jogador 1';
        return null;
    };

    // A função resetGame precisa ser definida antes de ser retornada
    const resetGame = () => {
        setTurn('Jogador 1');
        setLog([]);
        setPlayer1({ health: INITIAL_HEALTH, defense: false });
        setPlayer2({ health: INITIAL_HEALTH, defense: false });
    };

    // A ordem de retorno não é tão importante, mas a definição da função sim.
    return {
        turn,
        log,
        player1,
        player2,
        executeAction,
        getWinner,
        resetGame,
    };
};