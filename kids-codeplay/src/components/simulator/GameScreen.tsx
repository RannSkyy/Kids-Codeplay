import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Star, Play, RotateCcw, Lightbulb, ArrowRight, HelpCircle } from 'lucide-react';
import { Command } from '../../types';

interface GameScreenProps {
  onBack: () => void;
  onWin: (bonusStars: number) => void;
}

// Grid dimensions
const GRID_SIZE = 5;

interface Cell {
  x: number;
  y: number;
  isPath: boolean;
  collectible: number | null; // 1, 2, or 3
}

export default function GameScreen({ onBack, onWin }: GameScreenProps) {
  // Game Map Definition (matches Screen 3 in reference image)
  // Rectangle path: Left (1,3) [Point 1] -> Up to (1,1) -> Right to (3,1) [Point 3] -> Down to (3,3) [Point 2]
  const [playerPosition, setPlayerPosition] = useState({ x: 1, y: 3 });
  const [playerDirection, setPlayerDirection] = useState<'up' | 'right' | 'down' | 'left'>('up');
  const [collectedNumbers, setCollectedNumbers] = useState<number[]>([]);
  const [commandsQueue, setCommandsQueue] = useState<Command[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [isWon, setIsWon] = useState(false);
  const [gameMessage, setGameMessage] = useState<string>("Program Stephanie to collect numbers 1, 2, and 3!");
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(-1);

  // Initialize/Reset Game State
  const resetGame = () => {
    setPlayerPosition({ x: 1, y: 3 });
    setPlayerDirection('up');
    setCollectedNumbers([]);
    setIsRunning(false);
    setIsWon(false);
    setCurrentStepIndex(-1);
    setGameMessage("Reset! Put together a new code queue and hit Play!");
  };

  // Helper to check if a cell is part of the dashed blue track
  const isPathCell = (x: number, y: number) => {
    // Left vertical line
    if (x === 1 && y >= 1 && y <= 3) return true;
    // Right vertical line
    if (x === 3 && y >= 1 && y <= 3) return true;
    // Top horizontal line
    if (y === 1 && x >= 1 && x <= 3) return true;
    // Bottom horizontal line
    if (y === 3 && x >= 1 && x <= 3) return true;
    return false;
  };

  // Check what collectible is on the cell
  const getCollectible = (x: number, y: number) => {
    if (x === 1 && y === 3) return 1; // Left Point 1
    if (x === 3 && y === 3) return 2; // Bottom-Right Point 2
    if (x === 3 && y === 1) return 3; // Top-Right Point 3
    return null;
  };

  // Add a command to the queue
  const addCommand = (type: 'forward' | 'right' | 'repeat') => {
    if (commandsQueue.length >= 10) {
      setGameMessage("Queue full! Max 10 commands.");
      return;
    }

    let newCmd: Command;
    if (type === 'forward') {
      newCmd = { id: Math.random().toString(), type: 'forward', label: 'Move Forward', color: 'bg-brand-pink text-white hover:bg-pink-600' };
    } else if (type === 'right') {
      newCmd = { id: Math.random().toString(), type: 'right', label: 'Turn Right', color: 'bg-amber-400 text-slate-800 hover:bg-amber-500' };
    } else {
      newCmd = { id: Math.random().toString(), type: 'repeat', label: 'Repeat 2x', color: 'bg-green-500 text-white hover:bg-green-600' };
    }

    setCommandsQueue([...commandsQueue, newCmd]);
    setGameMessage("Command added! Press Play to run your code.");
  };

  // Remove a command from queue
  const removeCommand = (id: string) => {
    setCommandsQueue(commandsQueue.filter(cmd => cmd.id !== id));
  };

  // Clear queue
  const clearQueue = () => {
    setCommandsQueue([]);
    setGameMessage("Code cleared!");
  };

  // Apply auto-solve (Hint)
  const applyHint = () => {
    const hintQueue: Command[] = [
      { id: '1', type: 'forward', label: 'Move Forward', color: 'bg-brand-pink text-white' },
      { id: '2', type: 'forward', label: 'Move Forward', color: 'bg-brand-pink text-white' },
      { id: '3', type: 'right', label: 'Turn Right', color: 'bg-amber-400 text-slate-800' },
      { id: '4', type: 'forward', label: 'Move Forward', color: 'bg-brand-pink text-white' },
      { id: '5', type: 'forward', label: 'Move Forward', color: 'bg-brand-pink text-white' },
      { id: '6', type: 'right', label: 'Turn Right', color: 'bg-amber-400 text-slate-800' },
      { id: '7', type: 'forward', label: 'Move Forward', color: 'bg-brand-pink text-white' },
      { id: '8', type: 'forward', label: 'Move Forward', color: 'bg-brand-pink text-white' },
    ];
    setCommandsQueue(hintQueue);
    setGameMessage("Hint loaded! We added commands to complete the entire path!");
  };

  // Run the code queue
  const runCode = async () => {
    if (commandsQueue.length === 0) {
      setGameMessage("Add some commands to your queue first!");
      return;
    }

    setIsRunning(true);
    setGameMessage("Running code... Watch Stephanie move!");
    
    // Reset positions before running
    let cx = 1;
    let cy = 3;
    let dir: 'up' | 'right' | 'down' | 'left' = 'up';
    setPlayerPosition({ x: cx, y: cy });
    setPlayerDirection(dir);
    
    let collected: number[] = [];
    setCollectedNumbers([]);

    // Expand commands if "Repeat" is in there
    // For simplicity, we resolve commands one by one.
    // If we hit "Repeat 2x", we will repeat the previous command queue or just repeat the previous single command twice.
    let expandedCommands: Command[] = [];
    for (let i = 0; i < commandsQueue.length; i++) {
      if (commandsQueue[i].type === 'repeat') {
        // Repeat the immediate previous command if exists, else move forward
        const prev = expandedCommands[expandedCommands.length - 1];
        if (prev) {
          expandedCommands.push({ ...prev, id: Math.random().toString() });
        } else {
          expandedCommands.push({ id: Math.random().toString(), type: 'forward', label: 'Move Forward', color: 'bg-brand-pink' });
        }
      } else {
        expandedCommands.push(commandsQueue[i]);
      }
    }

    // Step-by-step execution simulation
    for (let step = 0; step < expandedCommands.length; step++) {
      setCurrentStepIndex(step);
      const cmd = expandedCommands[step];

      // Delay for visual movement
      await new Promise((resolve) => setTimeout(resolve, 800));

      if (cmd.type === 'forward') {
        // Move in active direction
        if (dir === 'up' && cy > 0) cy -= 1;
        else if (dir === 'right' && cx < GRID_SIZE - 1) cx += 1;
        else if (dir === 'down' && cy < GRID_SIZE - 1) cy += 1;
        else if (dir === 'left' && cx > 0) cx -= 1;
      } else if (cmd.type === 'right') {
        // Rotate 90 deg clockwise
        if (dir === 'up') dir = 'right';
        else if (dir === 'right') dir = 'down';
        else if (dir === 'down') dir = 'left';
        else if (dir === 'left') dir = 'up';
      }

      // Update positions
      setPlayerPosition({ x: cx, y: cy });
      setPlayerDirection(dir);

      // Check for collectible
      const col = getCollectible(cx, cy);
      if (col !== null && !collected.includes(col)) {
        collected.push(col);
        setCollectedNumbers([...collected]);
        setGameMessage(`Yippee! Collected Number ${col}!`);
      }
    }

    await new Promise((resolve) => setTimeout(resolve, 600));

    // Verify win condition: collected 1, 2, and 3
    if (collected.includes(1) && collected.includes(2) && collected.includes(3)) {
      setIsWon(true);
      setGameMessage("Victory! You collected all 3 numbers!");
      setTimeout(() => {
        onWin(5); // Rewards 5 bonus stars!
      }, 1500);
    } else {
      setIsRunning(false);
      setCurrentStepIndex(-1);
      setGameMessage("Oh no! You didn't collect all the numbers. Click Reset to try again!");
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 relative select-none">
      {/* Game Header */}
      <div className="bg-white border-b border-slate-100 p-4 flex items-center justify-between shadow-sm">
        <button 
          onClick={onBack}
          className="p-1.5 hover:bg-slate-100 rounded-full text-slate-600 transition-colors cursor-pointer"
        >
          <ArrowLeft size={18} />
        </button>
        <span className="font-display font-bold text-slate-800 text-sm">The lost Number</span>
        
        {/* Kid Head avatar mini indicator */}
        <div className="w-8 h-8 rounded-full overflow-hidden bg-orange-100 border border-orange-200">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <circle cx="50" cy="50" r="45" fill="#FDBA74" />
            <path d="M50 15 C35 15 25 25 25 38 C25 43 27 47 27 47 C27 47 20 52 20 58 C20 65 25 67 25 67 L75 67 C75 67 80 65 80 58 C80 52 73 47 73 47 C73 47 75 43 75 38 C75 25 65 15 50 15 Z" fill="#78350F" />
            <circle cx="50" cy="45" r="20" fill="#FDBA74" />
            <circle cx="42" cy="42" r="3" fill="#1F2937" />
            <circle cx="58" cy="42" r="3" fill="#1F2937" />
            <path d="M44 54 Q50 59 56 54" stroke="#1F2937" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          </svg>
        </div>
      </div>

      {/* Main Game Screen */}
      <div className="flex-1 p-4 flex flex-col justify-between overflow-y-auto custom-scrollbar">
        {/* Instruction and stars */}
        <div className="space-y-1.5 text-center">
          <p className="text-slate-500 font-medium text-[11px] leading-tight px-2">
            Help collect all the missing numbers using 3 move commands.
          </p>
          
          {/* Star ratings exactly as shown: 3 gold, 2 gray */}
          <div className="flex justify-center gap-0.5 text-brand-yellow">
            <Star size={14} className="fill-brand-yellow" />
            <Star size={14} className="fill-brand-yellow" />
            <Star size={14} className="fill-brand-yellow" />
            <Star size={14} className="text-slate-300" />
            <Star size={14} className="text-slate-300" />
          </div>
        </div>

        {/* 5x5 Game Board Area */}
        <div className="my-3 bg-white border border-slate-100 rounded-3xl p-3 shadow-sm flex items-center justify-center relative">
          <div className="grid grid-cols-5 gap-1.5 w-full aspect-square max-w-[240px]">
            {Array.from({ length: GRID_SIZE }).map((_, y) => (
              React.Children.toArray(
                Array.from({ length: GRID_SIZE }).map((_, x) => {
                  const isPath = isPathCell(x, y);
                  const collectible = getCollectible(x, y);
                  const isPlayer = playerPosition.x === x && playerPosition.y === y;
                  const isCollected = collectible !== null && collectedNumbers.includes(collectible);

                  return (
                    <div 
                      className={`relative aspect-square rounded-lg flex items-center justify-center transition-all ${
                        isPath 
                          ? 'border-2 border-dashed border-brand-blue/30 bg-blue-50/20' 
                          : 'bg-slate-50/40'
                      }`}
                    >
                      {/* Grid background dots */}
                      {!isPath && (
                        <div className="w-1.5 h-1.5 rounded-full bg-slate-200" />
                      )}

                      {/* Numbers Collectibles */}
                      {collectible !== null && (
                        <motion.div 
                          animate={isCollected ? { scale: 0.8, opacity: 0.3 } : { scale: 1, opacity: 1 }}
                          className={`w-7 h-7 rounded-full flex items-center justify-center font-display font-bold text-sm shadow-sm transition-colors ${
                            isCollected 
                              ? 'bg-slate-200 text-slate-400' 
                              : 'bg-brand-blue text-white ring-4 ring-brand-blue/15 animate-pulse'
                          }`}
                        >
                          {collectible}
                        </motion.div>
                      )}

                      {/* Player Sprite */}
                      {isPlayer && (
                        <motion.div 
                          layoutId="player-avatar"
                          className="absolute z-10 w-9 h-9 flex items-center justify-center"
                        >
                          {/* Cute Kid Coder Head showing active directions */}
                          <svg 
                            viewBox="0 0 100 100" 
                            className={`w-full h-full drop-shadow-md transition-transform duration-300 ${
                              playerDirection === 'up' ? 'rotate-0' :
                              playerDirection === 'right' ? 'rotate-90' :
                              playerDirection === 'down' ? 'rotate-180' : 'rotate-270'
                            }`}
                          >
                            <circle cx="50" cy="50" r="42" fill="#FDBA74" stroke="#F97316" strokeWidth="2" />
                            {/* Spiky hair */}
                            <path d="M15 40 C15 20 30 10 50 10 C70 10 85 20 85 40 C80 30 65 25 50 25 C35 25 20 30 15 40 Z" fill="#78350F" />
                            {/* Blue cap facing direction */}
                            <path d="M25 25 C30 15 45 10 50 10 C55 10 70 15 75 25 L85 25 Q95 25 80 35 L20 35 Q5 25 25 25 Z" fill="#2563EB" opacity="0.9" />
                            <circle cx="36" cy="52" r="4.5" fill="#1F2937" />
                            <circle cx="64" cy="52" r="4.5" fill="#1F2937" />
                            {/* Cheeks */}
                            <circle cx="28" cy="58" r="4" fill="#F87171" opacity="0.5" />
                            <circle cx="72" cy="58" r="4" fill="#F87171" opacity="0.5" />
                            <path d="M42 64 Q50 72 58 64" stroke="#1F2937" strokeWidth="3" strokeLinecap="round" fill="none" />
                          </svg>
                        </motion.div>
                      )}
                    </div>
                  );
                })
              )
            ))}
          </div>

          {/* Winning screen confetti trigger overlay */}
          <AnimatePresence>
            {isWon && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-white/95 rounded-3xl flex flex-col items-center justify-center text-center p-4 z-20"
              >
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-500 mb-3 animate-bounce">
                  <Star size={36} className="fill-green-500" />
                </div>
                <h3 className="text-xl font-bold text-slate-800">Sensational!</h3>
                <p className="text-xs text-slate-500 font-medium max-w-[180px] mt-1">
                  You successfully compiled the code to collect all numbers!
                </p>
                <div className="mt-3 flex items-center gap-1 text-xs text-amber-500 font-bold bg-amber-50 px-3 py-1.5 rounded-full">
                  <Star size={14} className="fill-amber-500" />
                  +5 Stars Awarded
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Console / Status Message Log */}
        <div className="bg-slate-100/80 rounded-2xl p-2.5 text-center min-h-[46px] flex items-center justify-center border border-slate-200/50">
          <p className="text-slate-600 font-medium text-[11px] leading-tight font-mono">
            {gameMessage}
          </p>
        </div>

        {/* Command Editor Block Builder Section */}
        <div className="space-y-3 mt-1">
          {/* Active Queue representation */}
          <div className="space-y-1">
            <div className="flex justify-between items-center text-[10px] text-slate-400 font-bold px-1 uppercase tracking-wider">
              <span>My Code Queue ({commandsQueue.length}/10)</span>
              {commandsQueue.length > 0 && (
                <button 
                  onClick={clearQueue} 
                  disabled={isRunning}
                  className="text-brand-pink hover:underline disabled:opacity-50 cursor-pointer"
                >
                  Clear All
                </button>
              )}
            </div>
            
            {/* Horizontal queue list */}
            <div className="bg-white border border-slate-100 rounded-2xl p-2 min-h-[50px] flex gap-1.5 overflow-x-auto custom-scrollbar">
              {commandsQueue.length === 0 ? (
                <div className="flex-1 flex items-center justify-center text-slate-300 text-[10px] font-bold font-display italic">
                  Tap code blocks below to add instructions
                </div>
              ) : (
                commandsQueue.map((cmd, idx) => (
                  <motion.button
                    key={cmd.id}
                    layoutId={`queue-${cmd.id}`}
                    onClick={() => !isRunning && removeCommand(cmd.id)}
                    disabled={isRunning}
                    className={`shrink-0 text-[10px] font-display font-bold px-2.5 py-1.5 rounded-xl flex items-center gap-1.5 shadow-sm border border-black/5 active:scale-95 transition-all ${cmd.color} ${
                      currentStepIndex === idx ? 'ring-4 ring-brand-blue animate-pulse' : ''
                    }`}
                  >
                    <span>{idx + 1}. {cmd.label}</span>
                    {!isRunning && <span className="opacity-60 text-[9px]">×</span>}
                  </motion.button>
                ))
              )}
            </div>
          </div>

          {/* Action blocks row matching Screen 3 */}
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => addCommand('forward')}
              disabled={isRunning || isWon}
              className="bg-brand-pink hover:bg-pink-600 disabled:opacity-50 text-white font-display font-bold text-xs py-3.5 px-2 rounded-2xl shadow-md active:scale-95 transition-transform flex flex-col items-center gap-1 cursor-pointer"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-white/40" />
              Move Forward
            </button>

            <button
              onClick={() => addCommand('right')}
              disabled={isRunning || isWon}
              className="bg-amber-400 hover:bg-amber-500 disabled:opacity-50 text-slate-800 font-display font-bold text-xs py-3.5 px-2 rounded-2xl shadow-md active:scale-95 transition-transform flex flex-col items-center gap-1 cursor-pointer"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-slate-800/20" />
              Turn Right
            </button>

            <button
              onClick={() => addCommand('repeat')}
              disabled={isRunning || isWon}
              className="bg-green-500 hover:bg-green-600 disabled:opacity-50 text-white font-display font-bold text-xs py-3.5 px-2 rounded-2xl shadow-md active:scale-95 transition-transform flex flex-col items-center gap-1 cursor-pointer"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-white/40" />
              Repeat 2x
            </button>
          </div>
        </div>

        {/* Controls toolbar block matching Screen 3: Hint, Play, Next Lesson */}
        <div className="flex gap-2.5 mt-3 pt-3 border-t border-slate-100">
          <button
            onClick={applyHint}
            disabled={isRunning || isWon}
            className="flex-1 bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-white font-display font-bold text-[11px] py-3.5 px-2.5 rounded-2xl shadow-sm flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Lightbulb size={13} fill="currentColor" />
            Hint
          </button>

          <button
            onClick={isRunning ? resetGame : runCode}
            disabled={isWon}
            className={`flex-[1.2] text-white font-display font-bold text-[11px] py-3.5 px-2.5 rounded-2xl shadow-md flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
              isRunning 
                ? 'bg-slate-500 hover:bg-slate-600' 
                : 'bg-green-500 hover:bg-green-600'
            }`}
          >
            {isRunning ? (
              <>
                <RotateCcw size={13} />
                Reset
              </>
            ) : (
              <>
                <Play size={13} fill="currentColor" />
                Play Code
              </>
            )}
          </button>

          <button
            onClick={() => onWin(3)}
            disabled={isRunning}
            className="flex-1 bg-brand-pink hover:bg-pink-600 disabled:opacity-50 text-white font-display font-bold text-[11px] py-3.5 px-2.5 rounded-2xl shadow-sm flex items-center justify-center gap-1.5 cursor-pointer"
          >
            Skip
            <ArrowRight size={13} />
          </button>
        </div>

      </div>
    </div>
  );
}
