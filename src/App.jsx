import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import {
  Cpu,
  Play,
  Pause,
  StepForward,
  RotateCcw,
  Code2,
  BookOpen,
  HelpCircle,
  Volume2,
  VolumeX,
  Monitor,
  Smartphone,
  Check,
  X,
  Zap,
  Activity,
  Layers,
  Terminal,
  Sliders,
  ArrowRight
} from 'lucide-react';

/**
 * ============================================================================
 * MICROCORE 8085 — INTERACTIVE 8085 MICROPROCESSOR & CPU ARCHITECTURE LAB
 * Single-File Self-Contained Virtual Lab for Phones, Laptops & Smartboards
 * ============================================================================
 */

const LAB_THEMES = {
  cyan: {
    id: 'cyan',
    name: 'Silicon Dark Cyan',
    isLight: false,
    bg: '#060A10',
    canvasBg: '#080E17',
    panel: '#0B131E',
    panelAlt: '#111C2D',
    border: '#1E2E47',
    gridDot: 'rgba(56, 189, 248, 0.13)',
    blockFill: '#0F1A2B',
    blockStroke: '#385780',
    blockActive: '#132842',
    dataBus: '#38BDF8',
    dataBusGlow: 'rgba(56, 189, 248, 0.55)',
    addrBus: '#F59E0B',
    addrBusGlow: 'rgba(245, 158, 11, 0.5)',
    ctrlBus: '#A855F7',
    ctrlBusGlow: 'rgba(168, 85, 247, 0.5)',
    accent: '#38BDF8',
    accentSoft: 'rgba(56, 189, 248, 0.16)',
    flagOn: '#10B981',
    text: '#E6F1FF',
    muted: '#7E96B5'
  },
  trainer: {
    id: 'trainer',
    name: 'Classic 8085 Trainer Green',
    isLight: false,
    bg: '#060B08',
    canvasBg: '#08110C',
    panel: '#0C1811',
    panelAlt: '#12241A',
    border: '#1F3B2B',
    gridDot: 'rgba(16, 185, 129, 0.15)',
    blockFill: '#0F2117',
    blockStroke: '#2E6648',
    blockActive: '#153323',
    dataBus: '#10B981',
    dataBusGlow: 'rgba(16, 185, 129, 0.55)',
    addrBus: '#FBBF24',
    addrBusGlow: 'rgba(251, 191, 36, 0.5)',
    ctrlBus: '#38BDF8',
    ctrlBusGlow: 'rgba(56, 189, 248, 0.45)',
    accent: '#10B981',
    accentSoft: 'rgba(16, 185, 129, 0.16)',
    flagOn: '#10B981',
    text: '#E4FCEB',
    muted: '#729A83'
  },
  whiteboard: {
    id: 'whiteboard',
    name: 'Classroom Whiteboard Light',
    isLight: true,
    bg: '#F8FAFC',
    canvasBg: '#FFFFFF',
    panel: '#F1F5F9',
    panelAlt: '#E2E8F0',
    border: '#CBD5E1',
    gridDot: 'rgba(15, 23, 42, 0.12)',
    blockFill: '#F8FAFC',
    blockStroke: '#475569',
    blockActive: '#E0F2FE',
    dataBus: '#0284C7',
    dataBusGlow: 'rgba(2, 132, 199, 0.3)',
    addrBus: '#D97706',
    addrBusGlow: 'rgba(217, 119, 6, 0.3)',
    ctrlBus: '#7C3AED',
    ctrlBusGlow: 'rgba(124, 58, 237, 0.3)',
    accent: '#0284C7',
    accentSoft: 'rgba(2, 132, 199, 0.12)',
    flagOn: '#16A34A',
    text: '#0F172A',
    muted: '#475569'
  },
  amber: {
    id: 'amber',
    name: 'Amber Oscilloscope',
    isLight: false,
    bg: '#090704',
    canvasBg: '#0E0B06',
    panel: '#151009',
    panelAlt: '#21180D',
    border: '#3D2E18',
    gridDot: 'rgba(245, 158, 11, 0.15)',
    blockFill: '#1B140B',
    blockStroke: '#7A5B2C',
    blockActive: '#2B1F0F',
    dataBus: '#F59E0B',
    dataBusGlow: 'rgba(245, 158, 11, 0.5)',
    addrBus: '#38BDF8',
    addrBusGlow: 'rgba(56, 189, 248, 0.45)',
    ctrlBus: '#EC4899',
    ctrlBusGlow: 'rgba(236, 72, 153, 0.45)',
    accent: '#F59E0B',
    accentSoft: 'rgba(245, 158, 11, 0.16)',
    flagOn: '#F59E0B',
    text: '#FFF7E8',
    muted: '#9E8766'
  }
};

/**
 * ============================================================================
 * 8 PRE-LOADED INTEL 8085 SYLLABUS LAB PROGRAMS
 * ============================================================================
 */
const SYLLABUS_LABS = [
  {
    id: 'lab01',
    title: 'Lab 01: 8-Bit Addition & Carry Flag Test',
    shortTitle: 'Lab 01: 8-Bit Addition & CY',
    aim: 'Add two 8-bit hexadecimal numbers (9BH + 75H) using the Accumulator and Register B, observing Carry Flag (CY = 1) overflow and storing the sum at 2050H.',
    expectedSummary: 'A = 10H, CY = 1, RAM[2050H] = 10H',
    initialMemory: { 0x2050: 0x00 },
    code: `; Lab 01: 8-Bit Addition & Carry Flag Test
; 9BH + 75H = 110H -> Sum = 10H, Carry CY = 1
MVI A, 9BH      ; Load first operand 9BH into Accumulator A
MVI B, 75H      ; Load second operand 75H into Register B
ADD B           ; A <- A + B (10H), sets CY=1 & AC=1
STA 2050H       ; Store 8-bit sum (10H) into RAM 2050H
HLT             ; Stop microprocessor execution`
  },
  {
    id: 'lab02',
    title: 'Lab 02: 8-Bit Subtraction & Sign/Zero Flags',
    shortTitle: 'Lab 02: Subtraction & Z Flag',
    aim: 'Subtract two equal 8-bit values (45H - 45H) to demonstrate how the ALU sets the Zero Flag (Z = 1) and clears Sign/Carry flags.',
    expectedSummary: 'A = 00H, Z = 1, S = 0, CY = 0, RAM[2050H] = 00H',
    initialMemory: { 0x2050: 0xff },
    code: `; Lab 02: 8-Bit Subtraction & Zero Flag Test
; 45H - 45H = 00H -> Zero Flag Z = 1
MVI A, 45H      ; Load minuend 45H into Accumulator A
MVI B, 45H      ; Load subtrahend 45H into Register B
SUB B           ; A <- A - B (00H -> Z=1, S=0, CY=0)
STA 2050H       ; Store difference (00H) at RAM 2050H
HLT             ; Stop microprocessor execution`
  },
  {
    id: 'lab03',
    title: 'Lab 03: Multiplication by Repeated Addition',
    shortTitle: 'Lab 03: Multiply (06H × 04H)',
    aim: 'Multiply two 8-bit unsigned integers (06H × 04H = 18H / 24 decimal) using a conditional loop with ADD, DCR, and JNZ.',
    expectedSummary: 'A = 18H (24 dec), C = 00H, RAM[2050H] = 18H',
    initialMemory: { 0x2050: 0x00 },
    code: `; Lab 03: Multiplication by Repeated Addition
; Computes 06H x 04H = 18H (24 in decimal)
MVI B, 06H      ; Load multiplicand (06H) into Register B
MVI C, 04H      ; Load multiplier counter (04H) into C
MVI A, 00H      ; Clear Accumulator A to hold product
LOOP: ADD B     ; Add B to A (A <- A + 06H)
DCR C           ; Decrement loop counter C
JNZ LOOP        ; Jump back to LOOP if C != 0 (Z=0)
STA 2050H       ; Store final product (18H) at 2050H
HLT             ; Halt processor`
  },
  {
    id: 'lab04',
    title: 'Lab 04: Find Largest Number in Array',
    shortTitle: 'Lab 04: Largest in Array',
    aim: 'Scan a 5-byte array stored in RAM (2050H–2054H: 18H, 42H, 7DH, 29H, 54H) using HL pointer and CMP M, saving the maximum (7DH) at 2055H.',
    expectedSummary: 'Max Value A = 7DH stored at RAM[2055H]',
    initialMemory: {
      0x2050: 0x18,
      0x2051: 0x42,
      0x2052: 0x7d,
      0x2053: 0x29,
      0x2054: 0x54,
      0x2055: 0x00
    },
    code: `; Lab 04: Find Largest Number in Array (2050H-2054H)
; Preloaded Array: 18H, 42H, 7DH, 29H, 54H -> Max = 7DH
LXI H, 2050H    ; Point HL pair to first element (2050H)
MVI C, 04H      ; 4 comparisons needed for 5 bytes
MOV A, M        ; Load first byte (18H) into A as initial max
NEXT: INX H     ; Advance HL pointer to next array element
CMP M           ; Compare A with RAM[HL] (sets CY=1 if A < M)
JNC SKIP        ; If A >= RAM[HL] (CY=0), keep current A
MOV A, M        ; Else load larger byte RAM[HL] into A
SKIP: DCR C     ; Decrement remaining element count
JNZ NEXT        ; Repeat until all 5 bytes checked
STA 2055H       ; Store largest byte (7DH) at 2055H
HLT             ; Halt processor`
  },
  {
    id: 'lab05',
    title: 'Lab 05: Block Data Transfer (Memory Copy)',
    shortTitle: 'Lab 05: Block Memory Copy',
    aim: 'Copy a 4-byte block of data from source memory 2050H–2053H (11H, 22H, 33H, 44H) to destination memory 2060H–2063H.',
    expectedSummary: 'RAM[2060H..2063H] = 11H, 22H, 33H, 44H',
    initialMemory: {
      0x2050: 0x11,
      0x2051: 0x22,
      0x2052: 0x33,
      0x2053: 0x44,
      0x2060: 0x00,
      0x2061: 0x00,
      0x2062: 0x00,
      0x2063: 0x00
    },
    code: `; Lab 05: Block Data Transfer (2050H -> 2060H)
; Copies 4 bytes (11H, 22H, 33H, 44H) to 2060H-2063H
LXI H, 2050H    ; Source memory pointer HL = 2050H
LXI D, 2060H    ; Destination memory pointer DE = 2060H
MVI C, 04H      ; Byte counter C = 04H
COPY: MOV A, M  ; Fetch byte from source address [HL]
STAX D          ; Store byte into destination address [DE]
INX H           ; Increment source pointer HL
INX D           ; Increment destination pointer DE
DCR C           ; Decrement byte counter
JNZ COPY        ; Loop until C = 00H
HLT             ; Halt processor`
  },
  {
    id: 'lab06',
    title: "Lab 06: 1's & 2's Complement of 8-Bit Number",
    shortTitle: "Lab 06: 1's & 2's Complement",
    aim: "Read 3AH from 2050H, compute its 1's complement (C5H) via CMA, then add 1 via INR A to obtain its 2's complement (C6H).",
    expectedSummary: "RAM[2051H] = C5H (1's), RAM[2052H] = C6H (2's)",
    initialMemory: {
      0x2050: 0x3a,
      0x2051: 0x00,
      0x2052: 0x00
    },
    code: `; Lab 06: 1's & 2's Complement of 8-Bit Number
; Input [2050H] = 3AH -> 1's = C5H, 2's = C6H
LDA 2050H       ; Load input byte (3AH) from 2050H into A
CMA             ; Invert all 8 bits of A (1's complement = C5H)
STA 2051H       ; Store 1's complement at RAM 2051H
INR A           ; Increment A by 1 (2's complement = C6H)
STA 2052H       ; Store 2's complement at RAM 2052H
HLT             ; Halt processor`
  },
  {
    id: 'lab07',
    title: 'Lab 07: Count Number of 1s in a Byte',
    shortTitle: 'Lab 07: Count 1-Bits in Byte',
    aim: 'Rotate each of the 8 bits of B5H (10110101 binary) into the Carry Flag using RRC and increment counter C whenever CY = 1.',
    expectedSummary: 'Count = 05H stored at RAM[2051H]',
    initialMemory: {
      0x2050: 0xb5,
      0x2051: 0x00
    },
    code: `; Lab 07: Count Number of 1s in Byte at 2050H
; Input [2050H] = B5H (10110101b) -> 5 set bits
LDA 2050H       ; Load B5H from memory into Accumulator A
MVI B, 08H      ; Set bit loop counter B = 08H (8 bits)
MVI C, 00H      ; Initialize 1-bit counter C = 00H
BITLP: RRC      ; Rotate A right; bit D0 moves into CY
JNC ZERO        ; If CY = 0, skip incrementing counter
INR C           ; If CY = 1, increment 1s count in C
ZERO: DCR B     ; Decrement remaining bit count
JNZ BITLP       ; Repeat for all 8 bits
MOV A, C        ; Transfer total count (05H) to A
STA 2051H       ; Store count at RAM 2051H
HLT             ; Halt processor`
  },
  {
    id: 'lab08',
    title: 'Lab 08: Fibonacci Series Generator',
    shortTitle: 'Lab 08: Fibonacci Series',
    aim: 'Generate the first 6 terms of the Fibonacci sequence (00H, 01H, 01H, 02H, 03H, 05H) and store them sequentially in RAM 2050H–2055H.',
    expectedSummary: 'RAM[2050H..2055H] = 00, 01, 01, 02, 03, 05',
    initialMemory: {
      0x2050: 0x00,
      0x2051: 0x00,
      0x2052: 0x00,
      0x2053: 0x00,
      0x2054: 0x00,
      0x2055: 0x00
    },
    code: `; Lab 08: Fibonacci Series Generator (First 6 Terms)
; Generates 00H, 01H, 01H, 02H, 03H, 05H in 2050H-2055H
LXI H, 2050H    ; Point HL to start of series buffer
MVI B, 00H      ; First Fibonacci term F0 = 00H
MVI C, 01H      ; Second Fibonacci term F1 = 01H
MOV M, B        ; Store F0 (00H) at 2050H
INX H           ; Advance pointer to 2051H
MOV M, C        ; Store F1 (01H) at 2051H
MVI D, 04H      ; Generate 4 remaining terms
FIBLP: MOV A, B ; Load F(n-2) into Accumulator
ADD C           ; Compute F(n) = F(n-2) + F(n-1)
INX H           ; Advance memory pointer
MOV M, A        ; Store F(n) into RAM[HL]
MOV B, C        ; Shift F(n-2) <- F(n-1)
MOV C, A        ; Shift F(n-1) <- F(n)
DCR D           ; Decrement term counter
JNZ FIBLP       ; Repeat until all 6 terms generated
HLT             ; Halt processor`
  }
];

/**
 * ============================================================================
 * WEB AUDIO API MICROPROCESSOR RELAY & CLOCK PULSE SYNTHESIZER
 * ============================================================================
 */
class CpuAudioEngine {
  constructor() {
    this.ctx = null;
    this.enabled = false;
  }

  ensureContext() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  setEnabled(val) {
    this.enabled = val;
    if (val) {
      this.ensureContext();
      this.playStepTick(false);
    }
  }

  playStepTick(isMemoryOrBranch = false) {
    if (!this.enabled) return;
    this.ensureContext();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = isMemoryOrBranch ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(isMemoryOrBranch ? 920 : 680, now);
    osc.frequency.exponentialRampToValueAtTime(isMemoryOrBranch ? 1280 : 480, now + 0.03);
    gain.gain.setValueAtTime(0.055, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.038);
  }

  playHaltTone() {
    if (!this.enabled) return;
    this.ensureContext();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(523.25, now);
    osc.frequency.setValueAtTime(659.25, now + 0.07);
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.17);
  }
}

/**
 * ============================================================================
 * TWO-PASS INTEL 8085 ASSEMBLER (SUPPORTS LABELS, HEX LITERALS & COMMENTS)
 * ============================================================================
 */
const REG_CODES = { B: 0, C: 1, D: 2, E: 3, H: 4, L: 5, M: 6, A: 7 };

function parseHexOrDec(token, maxBits = 8) {
  if (!token) return null;
  const cleaned = token.trim().toUpperCase();
  let val = NaN;
  if (cleaned.endsWith('H')) {
    const hexPart = cleaned.slice(0, -1);
    if (/^[0-9A-F]+$/.test(hexPart)) {
      val = parseInt(hexPart, 16);
    }
  } else if (cleaned.startsWith('0X')) {
    const hexPart = cleaned.slice(2);
    if (/^[0-9A-F]+$/.test(hexPart)) {
      val = parseInt(hexPart, 16);
    }
  } else if (/^[0-9]+$/.test(cleaned)) {
    val = parseInt(cleaned, 10);
  } else if (/^[0-9A-F]+$/.test(cleaned)) {
    // Allow bare hex bytes if they contain A-F like 9B or 2050
    val = parseInt(cleaned, 16);
  }
  if (Number.isNaN(val)) return null;
  const limit = maxBits === 16 ? 0xffff : 0xff;
  if (val < 0 || val > limit) return null;
  return val;
}

function toHex2(val) {
  return ((val ?? 0) & 0xff).toString(16).toUpperCase().padStart(2, '0');
}

function toHex4(val) {
  return ((val ?? 0) & 0xffff).toString(16).toUpperCase().padStart(4, '0');
}

function assemble8085Program(sourceText, startAddr = 0x2000) {
  const rawLines = sourceText.split('\n');
  const parsedRows = [];
  const symbolTable = {};
  const errors = [];
  let pc = startAddr;

  // PASS 1: Tokenize, extract labels, calculate instruction sizes
  rawLines.forEach((rawLine, idx) => {
    const lineNum = idx + 1;
    const noComment = rawLine.split(';')[0].trim();
    if (!noComment) {
      parsedRows.push({ lineNum, empty: true, rawLine });
      return;
    }

    let rest = noComment;
    let label = null;
    if (rest.includes(':')) {
      const colonIdx = rest.indexOf(':');
      label = rest.slice(0, colonIdx).trim().toUpperCase();
      if (!/^[A-Z_][A-Z0-9_]*$/.test(label)) {
        errors.push(`Line ${lineNum}: Invalid label "${label}"`);
      } else if (symbolTable[label] !== undefined) {
        errors.push(`Line ${lineNum}: Duplicate label "${label}"`);
      } else {
        symbolTable[label] = pc;
      }
      rest = rest.slice(colonIdx + 1).trim();
    }

    if (!rest) {
      parsedRows.push({ lineNum, empty: true, label, rawLine });
      return;
    }

    const spaceMatch = rest.match(/^([A-Za-z]+)(?:\s+(.*))?$/);
    if (!spaceMatch) {
      errors.push(`Line ${lineNum}: Cannot parse syntax "${rest}"`);
      return;
    }

    const mnemonic = spaceMatch[1].toUpperCase();
    const operandStr = (spaceMatch[2] || '').trim();
    const operands = operandStr
      ? operandStr.split(',').map((s) => s.trim().toUpperCase())
      : [];

    let size = 1;
    if (['MVI', 'ADI', 'SUI', 'CPI', 'ANI', 'ORI', 'XRI'].includes(mnemonic)) {
      size = 2;
    } else if (['LXI', 'LDA', 'STA', 'JMP', 'JNZ', 'JZ', 'JNC', 'JC'].includes(mnemonic)) {
      size = 3;
    }

    parsedRows.push({
      lineNum,
      empty: false,
      label,
      mnemonic,
      operands,
      addr: pc,
      size,
      rawLine
    });

    pc = (pc + size) & 0xffff;
  });

  // PASS 2: Encode exact Intel 8085 machine opcodes
  const machineBytes = [];
  const lineToAddr = {};
  const addrToLine = {};

  for (const row of parsedRows) {
    if (row.empty) continue;
    const { lineNum, mnemonic, operands, addr } = row;
    const bytes = [];

    const checkReg = (r) => Object.prototype.hasOwnProperty.call(REG_CODES, r);

    switch (mnemonic) {
      case 'MVI': {
        if (operands.length !== 2 || !checkReg(operands[0])) {
          errors.push(`Line ${lineNum}: MVI requires register and 8-bit data (e.g., MVI A, 25H)`);
          break;
        }
        const imm = parseHexOrDec(operands[1], 8);
        if (imm === null) {
          errors.push(`Line ${lineNum}: Invalid 8-bit immediate "${operands[1]}"`);
          break;
        }
        bytes.push(0x06 | (REG_CODES[operands[0]] << 3), imm);
        break;
      }

      case 'MOV': {
        if (operands.length !== 2 || !checkReg(operands[0]) || !checkReg(operands[1])) {
          errors.push(`Line ${lineNum}: MOV requires two valid registers (e.g., MOV A, B)`);
          break;
        }
        if (operands[0] === 'M' && operands[1] === 'M') {
          errors.push(`Line ${lineNum}: MOV M, M is invalid (encodes HLT)`);
          break;
        }
        bytes.push(0x40 | (REG_CODES[operands[0]] << 3) | REG_CODES[operands[1]]);
        break;
      }

      case 'LXI': {
        if (operands.length !== 2 || !['B', 'D', 'H', 'SP'].includes(operands[0])) {
          errors.push(`Line ${lineNum}: LXI requires B, D, H, or SP and 16-bit address`);
          break;
        }
        const imm16 =
          symbolTable[operands[1]] !== undefined
            ? symbolTable[operands[1]]
            : parseHexOrDec(operands[1], 16);
        if (imm16 === null) {
          errors.push(`Line ${lineNum}: Invalid 16-bit address "${operands[1]}"`);
          break;
        }
        const opMap = { B: 0x01, D: 0x11, H: 0x21, SP: 0x31 };
        bytes.push(opMap[operands[0]], imm16 & 0xff, (imm16 >> 8) & 0xff);
        break;
      }

      case 'LDA':
      case 'STA': {
        if (operands.length !== 1) {
          errors.push(`Line ${lineNum}: ${mnemonic} requires a 16-bit memory address`);
          break;
        }
        const addr16 =
          symbolTable[operands[0]] !== undefined
            ? symbolTable[operands[0]]
            : parseHexOrDec(operands[0], 16);
        if (addr16 === null) {
          errors.push(`Line ${lineNum}: Invalid 16-bit address "${operands[0]}"`);
          break;
        }
        bytes.push(mnemonic === 'LDA' ? 0x3a : 0x32, addr16 & 0xff, (addr16 >> 8) & 0xff);
        break;
      }

      case 'LDAX':
      case 'STAX': {
        if (operands.length !== 1 || !['B', 'D'].includes(operands[0])) {
          errors.push(`Line ${lineNum}: ${mnemonic} requires register pair B or D`);
          break;
        }
        const op =
          mnemonic === 'LDAX'
            ? operands[0] === 'B'
              ? 0x0a
              : 0x1a
            : operands[0] === 'B'
              ? 0x02
              : 0x12;
        bytes.push(op);
        break;
      }

      case 'ADD':
      case 'SUB':
      case 'ANA':
      case 'ORA':
      case 'XRA':
      case 'CMP': {
        if (operands.length !== 1 || !checkReg(operands[0])) {
          errors.push(`Line ${lineNum}: ${mnemonic} requires a valid register (A-E, H, L, M)`);
          break;
        }
        const baseMap = {
          ADD: 0x80,
          SUB: 0x90,
          ANA: 0xa0,
          XRA: 0xa8,
          ORA: 0xb0,
          CMP: 0xb8
        };
        bytes.push(baseMap[mnemonic] | REG_CODES[operands[0]]);
        break;
      }

      case 'ADI':
      case 'SUI':
      case 'CPI':
      case 'ANI':
      case 'ORI':
      case 'XRI': {
        if (operands.length !== 1) {
          errors.push(`Line ${lineNum}: ${mnemonic} requires an 8-bit immediate value`);
          break;
        }
        const imm = parseHexOrDec(operands[0], 8);
        if (imm === null) {
          errors.push(`Line ${lineNum}: Invalid 8-bit data "${operands[0]}"`);
          break;
        }
        const immOpMap = {
          ADI: 0xc6,
          SUI: 0xd6,
          ANI: 0xe6,
          XRI: 0xee,
          ORI: 0xf6,
          CPI: 0xfe
        };
        bytes.push(immOpMap[mnemonic], imm);
        break;
      }

      case 'INR':
      case 'DCR': {
        if (operands.length !== 1 || !checkReg(operands[0])) {
          errors.push(`Line ${lineNum}: ${mnemonic} requires a valid register`);
          break;
        }
        const base = mnemonic === 'INR' ? 0x04 : 0x05;
        bytes.push(base | (REG_CODES[operands[0]] << 3));
        break;
      }

      case 'INX':
      case 'DCX': {
        if (operands.length !== 1 || !['B', 'D', 'H', 'SP'].includes(operands[0])) {
          errors.push(`Line ${lineNum}: ${mnemonic} requires B, D, H, or SP`);
          break;
        }
        const inxMap = { B: 0x03, D: 0x13, H: 0x23, SP: 0x33 };
        const dcxMap = { B: 0x0b, D: 0x1b, H: 0x2b, SP: 0x3b };
        bytes.push(mnemonic === 'INX' ? inxMap[operands[0]] : dcxMap[operands[0]]);
        break;
      }

      case 'CMA':
        bytes.push(0x2f);
        break;
      case 'RLC':
        bytes.push(0x07);
        break;
      case 'RRC':
        bytes.push(0x0f);
        break;
      case 'RAL':
        bytes.push(0x17);
        break;
      case 'RAR':
        bytes.push(0x1f);
        break;
      case 'NOP':
        bytes.push(0x00);
        break;
      case 'HLT':
        bytes.push(0x76);
        break;

      case 'JMP':
      case 'JNZ':
      case 'JZ':
      case 'JNC':
      case 'JC': {
        if (operands.length !== 1) {
          errors.push(`Line ${lineNum}: ${mnemonic} requires a target label or 16-bit address`);
          break;
        }
        const target =
          symbolTable[operands[0]] !== undefined
            ? symbolTable[operands[0]]
            : parseHexOrDec(operands[0], 16);
        if (target === null) {
          errors.push(`Line ${lineNum}: Undefined label or address "${operands[0]}"`);
          break;
        }
        const jmpMap = { JMP: 0xc3, JNZ: 0xc2, JZ: 0xca, JNC: 0xd2, JC: 0xda };
        bytes.push(jmpMap[mnemonic], target & 0xff, (target >> 8) & 0xff);
        break;
      }

      default:
        errors.push(`Line ${lineNum}: Unsupported 8085 instruction "${mnemonic}"`);
        break;
    }

    if (bytes.length > 0) {
      row.bytes = bytes;
      lineToAddr[lineNum] = addr;
      addrToLine[addr] = lineNum;
      bytes.forEach((b, offset) => {
        machineBytes.push({ addr: (addr + offset) & 0xffff, byte: b });
      });
    }
  }

  return {
    ok: errors.length === 0,
    errors,
    machineBytes,
    parsedRows,
    lineToAddr,
    addrToLine,
    symbolTable
  };
}

/**
 * ============================================================================
 * AUTHENTIC INTEL 8085 ALU & FLAG COMPUTATION + SINGLE-CYCLE STEP EXECUTOR
 * ============================================================================
 */
function computeParity(byteVal) {
  let v = byteVal & 0xff;
  let ones = 0;
  for (let i = 0; i < 8; i++) {
    if ((v >> i) & 1) ones++;
  }
  return ones % 2 === 0 ? 1 : 0; // Even parity = 1 in 8085
}

function updateFlagsAdd(flags, a, b, resultFull) {
  const res8 = resultFull & 0xff;
  flags.S = (res8 & 0x80) !== 0 ? 1 : 0;
  flags.Z = res8 === 0 ? 1 : 0;
  flags.AC = ((a & 0x0f) + (b & 0x0f)) > 0x0f ? 1 : 0;
  flags.P = computeParity(res8);
  flags.CY = resultFull > 0xff ? 1 : 0;
}

function updateFlagsSub(flags, a, b, resultFull) {
  const res8 = resultFull & 0xff;
  flags.S = (res8 & 0x80) !== 0 ? 1 : 0;
  flags.Z = res8 === 0 ? 1 : 0;
  flags.AC = (a & 0x0f) < (b & 0x0f) ? 1 : 0;
  flags.P = computeParity(res8);
  flags.CY = a < b ? 1 : 0;
}

function updateFlagsIncDec(flags, oldVal, newVal, isInc) {
  const res8 = newVal & 0xff;
  flags.S = (res8 & 0x80) !== 0 ? 1 : 0;
  flags.Z = res8 === 0 ? 1 : 0;
  flags.AC = isInc ? (oldVal & 0x0f) === 0x0f ? 1 : 0 : (oldVal & 0x0f) === 0x00 ? 1 : 0;
  flags.P = computeParity(res8);
  // Note: INR and DCR do NOT modify CY in Intel 8085!
}

function updateFlagsLogic(flags, res8, cyVal, acVal) {
  const v = res8 & 0xff;
  flags.S = (v & 0x80) !== 0 ? 1 : 0;
  flags.Z = v === 0 ? 1 : 0;
  flags.AC = acVal;
  flags.P = computeParity(v);
  flags.CY = cyVal;
}

function createInitialCpuState(initialMemory = {}) {
  const ram = new Uint8Array(65536);
  Object.entries(initialMemory).forEach(([addrStr, val]) => {
    const addr = Number(addrStr) & 0xffff;
    ram[addr] = val & 0xff;
  });

  return {
    regs: { A: 0, B: 0, C: 0, D: 0, E: 0, H: 0, L: 0 },
    flags: { S: 0, Z: 0, AC: 0, P: 0, CY: 0 },
    pc: 0x2000,
    sp: 0x20ff,
    ir: 0x00,
    lastAddrBus: 0x2000,
    lastDataBus: 0x00,
    lastMnemonic: 'READY',
    tStates: 0,
    halted: false,
    ram,
    modifiedAddrs: new Set(Object.keys(initialMemory).map((k) => Number(k) & 0xffff)),
    traceText:
      'CPU initialized at PC = 2000H. Click STEP to execute one instruction cycle or RUN for continuous execution.',
    activeFlows: [] // Animated bus segments for HTML5 Canvas
  };
}

/**
 * Executes exactly ONE Intel 8085 instruction at current PC and returns bus trace metadata
 */
function step8085Cpu(cpu) {
  if (cpu.halted) {
    return {
      halted: true,
      isMemOrBranch: false
    };
  }

  const fetchAddr = cpu.pc & 0xffff;
  const opcode = cpu.ram[fetchAddr];
  cpu.ir = opcode;
  cpu.lastAddrBus = fetchAddr;
  cpu.lastDataBus = opcode;

  const getReg = (code) => {
    const names = ['B', 'C', 'D', 'E', 'H', 'L', 'M', 'A'];
    const name = names[code];
    if (name === 'M') {
      const hl = ((cpu.regs.H << 8) | cpu.regs.L) & 0xffff;
      return cpu.ram[hl];
    }
    return cpu.regs[name];
  };

  const setReg = (code, val) => {
    const names = ['B', 'C', 'D', 'E', 'H', 'L', 'M', 'A'];
    const name = names[code];
    const v8 = val & 0xff;
    if (name === 'M') {
      const hl = ((cpu.regs.H << 8) | cpu.regs.L) & 0xffff;
      cpu.ram[hl] = v8;
      cpu.modifiedAddrs.add(hl);
    } else {
      cpu.regs[name] = v8;
    }
  };

  const regName = (code) => ['B', 'C', 'D', 'E', 'H', 'L', 'M', 'A'][code];
  const hlAddr = () => ((cpu.regs.H << 8) | cpu.regs.L) & 0xffff;
  const deAddr = () => ((cpu.regs.D << 8) | cpu.regs.E) & 0xffff;
  const bcAddr = () => ((cpu.regs.B << 8) | cpu.regs.C) & 0xffff;

  let nextPc = (fetchAddr + 1) & 0xffff;
  let addedT = 4;
  let mnemonicLabel = `OP ${toHex2(opcode)}H`;
  let explanation = '';
  let isMemOrBranch = false;

  // Bus animation flows: { from, to, busType: 'data'|'addr'|'ctrl', label }
  const flows = [
    { from: 'PC', to: 'RAM', busType: 'addr', label: `${toHex4(fetchAddr)}H` },
    { from: 'RAM', to: 'IR', busType: 'data', label: `${toHex2(opcode)}H` },
    { from: 'CTRL', to: 'IR', busType: 'ctrl', label: 'RD̄' }
  ];

  // 1. HLT (0x76)
  if (opcode === 0x76) {
    cpu.halted = true;
    addedT = 5;
    mnemonicLabel = 'HLT';
    explanation = `HLT: Processor halted cleanly at ${toHex4(fetchAddr)}H. Total T-States elapsed = ${
      cpu.tStates + addedT
    }.`;
    flows.push({ from: 'IR', to: 'CTRL', busType: 'ctrl', label: 'HALT' });
  }
  // 2. NOP (0x00)
  else if (opcode === 0x00) {
    addedT = 4;
    mnemonicLabel = 'NOP';
    explanation = 'NOP: No operation performed; Program Counter advanced by 1 byte.';
  }
  // 3. MOV R1, R2 (0x40..0x7F except 0x76)
  else if ((opcode & 0xc0) === 0x40) {
    const dst = (opcode >> 3) & 0x07;
    const src = opcode & 0x07;
    const val = getReg(src);
    setReg(dst, val);
    const dstN = regName(dst);
    const srcN = regName(src);
    mnemonicLabel = `MOV ${dstN}, ${srcN}`;

    if (srcN === 'M') {
      const addr = hlAddr();
      cpu.lastAddrBus = addr;
      cpu.lastDataBus = val;
      addedT = 7;
      isMemOrBranch = true;
      explanation = `MOV ${dstN}, M: Read ${toHex2(val)}H from memory [HL = ${toHex4(
        addr
      )}H] and loaded into Register ${dstN}.`;
      flows.push(
        { from: 'REGS', to: 'RAM', busType: 'addr', label: `${toHex4(addr)}H` },
        { from: 'RAM', to: dstN === 'A' ? 'ACC' : 'REGS', busType: 'data', label: `${toHex2(val)}H` }
      );
    } else if (dstN === 'M') {
      const addr = hlAddr();
      cpu.lastAddrBus = addr;
      cpu.lastDataBus = val;
      addedT = 7;
      isMemOrBranch = true;
      explanation = `MOV M, ${srcN}: Wrote ${toHex2(val)}H from Register ${srcN} into memory [HL = ${toHex4(
        addr
      )}H].`;
      flows.push(
        { from: 'REGS', to: 'RAM', busType: 'addr', label: `${toHex4(addr)}H` },
        { from: srcN === 'A' ? 'ACC' : 'REGS', to: 'RAM', busType: 'data', label: `${toHex2(val)}H` },
        { from: 'CTRL', to: 'RAM', busType: 'ctrl', label: 'WR̄' }
      );
    } else {
      addedT = 4;
      explanation = `MOV ${dstN}, ${srcN}: Copied ${toHex2(val)}H from Register ${srcN} into Register ${dstN}.`;
      flows.push({
        from: srcN === 'A' ? 'ACC' : 'REGS',
        to: dstN === 'A' ? 'ACC' : 'REGS',
        busType: 'data',
        label: `${toHex2(val)}H`
      });
    }
  }
  // 4. MVI R, data (0x06, 0x0E, 0x16, 0x1E, 0x26, 0x2E, 0x36, 0x3E)
  else if ((opcode & 0xc7) === 0x06) {
    const dst = (opcode >> 3) & 0x07;
    const imm = cpu.ram[(fetchAddr + 1) & 0xffff];
    nextPc = (fetchAddr + 2) & 0xffff;
    setReg(dst, imm);
    const dstN = regName(dst);
    cpu.lastDataBus = imm;
    addedT = dstN === 'M' ? 10 : 7;
    mnemonicLabel = `MVI ${dstN}, ${toHex2(imm)}H`;
    explanation = `MVI ${dstN}, ${toHex2(imm)}H: Loaded immediate byte ${toHex2(
      imm
    )}H into ${dstN === 'M' ? `RAM[${toHex4(hlAddr())}H]` : `Register ${dstN}`}.`;
    flows.push({
      from: 'RAM',
      to: dstN === 'A' ? 'ACC' : 'REGS',
      busType: 'data',
      label: `${toHex2(imm)}H`
    });
  }
  // 5. LXI RP, addr16 (0x01, 0x11, 0x21, 0x31)
  else if ((opcode & 0xcf) === 0x01) {
    const rpCode = (opcode >> 4) & 0x03;
    const low = cpu.ram[(fetchAddr + 1) & 0xffff];
    const high = cpu.ram[(fetchAddr + 2) & 0xffff];
    const addr16 = ((high << 8) | low) & 0xffff;
    nextPc = (fetchAddr + 3) & 0xffff;
    addedT = 10;
    const rpNames = ['B', 'D', 'H', 'SP'];
    const rp = rpNames[rpCode];
    if (rp === 'B') {
      cpu.regs.B = high;
      cpu.regs.C = low;
    } else if (rp === 'D') {
      cpu.regs.D = high;
      cpu.regs.E = low;
    } else if (rp === 'H') {
      cpu.regs.H = high;
      cpu.regs.L = low;
    } else {
      cpu.sp = addr16;
    }
    cpu.lastAddrBus = addr16;
    mnemonicLabel = `LXI ${rp}, ${toHex4(addr16)}H`;
    explanation = `LXI ${rp}, ${toHex4(addr16)}H: Loaded 16-bit pointer ${toHex4(
      addr16
    )}H into ${rp === 'SP' ? 'Stack Pointer SP' : `register pair ${rp}`}.`;
    flows.push({
      from: 'RAM',
      to: rp === 'SP' ? 'SP' : 'REGS',
      busType: 'addr',
      label: `${toHex4(addr16)}H`
    });
  }
  // 6. LDA addr16 (0x3A)
  else if (opcode === 0x3a) {
    const low = cpu.ram[(fetchAddr + 1) & 0xffff];
    const high = cpu.ram[(fetchAddr + 2) & 0xffff];
    const addr16 = ((high << 8) | low) & 0xffff;
    const val = cpu.ram[addr16];
    cpu.regs.A = val;
    nextPc = (fetchAddr + 3) & 0xffff;
    addedT = 13;
    isMemOrBranch = true;
    cpu.lastAddrBus = addr16;
    cpu.lastDataBus = val;
    mnemonicLabel = `LDA ${toHex4(addr16)}H`;
    explanation = `LDA ${toHex4(addr16)}H: Read byte ${toHex2(val)}H from memory address ${toHex4(
      addr16
    )}H directly into Accumulator A.`;
    flows.push(
      { from: 'IR', to: 'RAM', busType: 'addr', label: `${toHex4(addr16)}H` },
      { from: 'RAM', to: 'ACC', busType: 'data', label: `${toHex2(val)}H` }
    );
  }
  // 7. STA addr16 (0x32)
  else if (opcode === 0x32) {
    const low = cpu.ram[(fetchAddr + 1) & 0xffff];
    const high = cpu.ram[(fetchAddr + 2) & 0xffff];
    const addr16 = ((high << 8) | low) & 0xffff;
    const val = cpu.regs.A;
    cpu.ram[addr16] = val;
    cpu.modifiedAddrs.add(addr16);
    nextPc = (fetchAddr + 3) & 0xffff;
    addedT = 13;
    isMemOrBranch = true;
    cpu.lastAddrBus = addr16;
    cpu.lastDataBus = val;
    mnemonicLabel = `STA ${toHex4(addr16)}H`;
    explanation = `STA ${toHex4(addr16)}H: Stored Accumulator A (${toHex2(
      val
    )}H) into memory address ${toHex4(addr16)}H.`;
    flows.push(
      { from: 'IR', to: 'RAM', busType: 'addr', label: `${toHex4(addr16)}H` },
      { from: 'ACC', to: 'RAM', busType: 'data', label: `${toHex2(val)}H` },
      { from: 'CTRL', to: 'RAM', busType: 'ctrl', label: 'WR̄' }
    );
  }
  // 8. LDAX B/D (0x0A, 0x1A) & STAX B/D (0x02, 0x12)
  else if (opcode === 0x0a || opcode === 0x1a || opcode === 0x02 || opcode === 0x12) {
    const isD = (opcode & 0x10) !== 0;
    const isLoad = (opcode & 0x08) !== 0;
    const addr16 = isD ? deAddr() : bcAddr();
    const rp = isD ? 'D' : 'B';
    addedT = 7;
    isMemOrBranch = true;
    cpu.lastAddrBus = addr16;
    if (isLoad) {
      const val = cpu.ram[addr16];
      cpu.regs.A = val;
      cpu.lastDataBus = val;
      mnemonicLabel = `LDAX ${rp}`;
      explanation = `LDAX ${rp}: Loaded byte ${toHex2(val)}H from [${rp}E = ${toHex4(
        addr16
      )}H] into Accumulator A.`;
      flows.push(
        { from: 'REGS', to: 'RAM', busType: 'addr', label: `${toHex4(addr16)}H` },
        { from: 'RAM', to: 'ACC', busType: 'data', label: `${toHex2(val)}H` }
      );
    } else {
      const val = cpu.regs.A;
      cpu.ram[addr16] = val;
      cpu.modifiedAddrs.add(addr16);
      cpu.lastDataBus = val;
      mnemonicLabel = `STAX ${rp}`;
      explanation = `STAX ${rp}: Stored Accumulator A (${toHex2(val)}H) into memory [${rp}E = ${toHex4(
        addr16
      )}H].`;
      flows.push(
        { from: 'REGS', to: 'RAM', busType: 'addr', label: `${toHex4(addr16)}H` },
        { from: 'ACC', to: 'RAM', busType: 'data', label: `${toHex2(val)}H` },
        { from: 'CTRL', to: 'RAM', busType: 'ctrl', label: 'WR̄' }
      );
    }
  }
  // 9. ALU Register Operations: ADD, SUB, ANA, XRA, ORA, CMP (0x80..0xBF)
  else if ((opcode & 0xc0) === 0x80) {
    const opGroup = (opcode >> 3) & 0x07;
    const src = opcode & 0x07;
    const srcN = regName(src);
    const aOld = cpu.regs.A;
    const bVal = getReg(src);
    addedT = srcN === 'M' ? 7 : 4;
    cpu.lastDataBus = bVal;

    flows.push(
      { from: srcN === 'M' ? 'RAM' : 'REGS', to: 'TEMP', busType: 'data', label: `${toHex2(bVal)}H` },
      { from: 'ACC', to: 'ALU', busType: 'data', label: `${toHex2(aOld)}H` },
      { from: 'TEMP', to: 'ALU', busType: 'data', label: `${toHex2(bVal)}H` }
    );

    if (opGroup === 0) {
      // ADD R
      const full = aOld + bVal;
      cpu.regs.A = full & 0xff;
      updateFlagsAdd(cpu.flags, aOld, bVal, full);
      mnemonicLabel = `ADD ${srcN}`;
      explanation = `ADD ${srcN}: Added ${srcN} (${toHex2(bVal)}H) to A (${toHex2(
        aOld
      )}H) → Result A = ${toHex2(cpu.regs.A)}H, CY = ${cpu.flags.CY}, Z = ${cpu.flags.Z}.`;
      flows.push({ from: 'ALU', to: 'ACC', busType: 'data', label: `${toHex2(cpu.regs.A)}H` });
    } else if (opGroup === 2) {
      // SUB R
      const full = aOld - bVal;
      cpu.regs.A = full & 0xff;
      updateFlagsSub(cpu.flags, aOld, bVal, full);
      mnemonicLabel = `SUB ${srcN}`;
      explanation = `SUB ${srcN}: Subtracted ${srcN} (${toHex2(bVal)}H) from A (${toHex2(
        aOld
      )}H) → Result A = ${toHex2(cpu.regs.A)}H, Z = ${cpu.flags.Z}, CY = ${cpu.flags.CY}.`;
      flows.push({ from: 'ALU', to: 'ACC', busType: 'data', label: `${toHex2(cpu.regs.A)}H` });
    } else if (opGroup === 4) {
      // ANA R
      const res = aOld & bVal;
      cpu.regs.A = res;
      updateFlagsLogic(cpu.flags, res, 0, 1);
      mnemonicLabel = `ANA ${srcN}`;
      explanation = `ANA ${srcN}: Bitwise AND of A (${toHex2(aOld)}H) & ${srcN} (${toHex2(
        bVal
      )}H) = ${toHex2(res)}H.`;
      flows.push({ from: 'ALU', to: 'ACC', busType: 'data', label: `${toHex2(res)}H` });
    } else if (opGroup === 5) {
      // XRA R
      const res = aOld ^ bVal;
      cpu.regs.A = res;
      updateFlagsLogic(cpu.flags, res, 0, 0);
      mnemonicLabel = `XRA ${srcN}`;
      explanation = `XRA ${srcN}: Bitwise XOR of A (${toHex2(aOld)}H) ⊕ ${srcN} (${toHex2(
        bVal
      )}H) = ${toHex2(res)}H.`;
      flows.push({ from: 'ALU', to: 'ACC', busType: 'data', label: `${toHex2(res)}H` });
    } else if (opGroup === 6) {
      // ORA R
      const res = aOld | bVal;
      cpu.regs.A = res;
      updateFlagsLogic(cpu.flags, res, 0, 0);
      mnemonicLabel = `ORA ${srcN}`;
      explanation = `ORA ${srcN}: Bitwise OR of A (${toHex2(aOld)}H) | ${srcN} (${toHex2(
        bVal
      )}H) = ${toHex2(res)}H.`;
      flows.push({ from: 'ALU', to: 'ACC', busType: 'data', label: `${toHex2(res)}H` });
    } else if (opGroup === 7) {
      // CMP R
      const full = aOld - bVal;
      updateFlagsSub(cpu.flags, aOld, bVal, full);
      mnemonicLabel = `CMP ${srcN}`;
      const relation =
        aOld === bVal ? 'Equal (Z=1)' : aOld < bVal ? 'A < Operand (CY=1)' : 'A > Operand (CY=0)';
      explanation = `CMP ${srcN}: Compared A (${toHex2(aOld)}H) with ${srcN} (${toHex2(
        bVal
      )}H) → ${relation}. Accumulator A stays ${toHex2(aOld)}H.`;
    }
    flows.push({ from: 'ALU', to: 'FLAGS', busType: 'ctrl', label: 'FLAGS' });
  }
  // 10. Immediate ALU: ADI, SUI, ANI, XRI, ORI, CPI
  else if ([0xc6, 0xd6, 0xe6, 0xee, 0xf6, 0xfe].includes(opcode)) {
    const imm = cpu.ram[(fetchAddr + 1) & 0xffff];
    nextPc = (fetchAddr + 2) & 0xffff;
    addedT = 7;
    const aOld = cpu.regs.A;
    cpu.lastDataBus = imm;

    flows.push(
      { from: 'RAM', to: 'TEMP', busType: 'data', label: `${toHex2(imm)}H` },
      { from: 'ACC', to: 'ALU', busType: 'data', label: `${toHex2(aOld)}H` },
      { from: 'TEMP', to: 'ALU', busType: 'data', label: `${toHex2(imm)}H` }
    );

    if (opcode === 0xc6) {
      const full = aOld + imm;
      cpu.regs.A = full & 0xff;
      updateFlagsAdd(cpu.flags, aOld, imm, full);
      mnemonicLabel = `ADI ${toHex2(imm)}H`;
      explanation = `ADI ${toHex2(imm)}H: Added immediate ${toHex2(imm)}H to A (${toHex2(
        aOld
      )}H) → Result A = ${toHex2(cpu.regs.A)}H, CY = ${cpu.flags.CY}.`;
      flows.push({ from: 'ALU', to: 'ACC', busType: 'data', label: `${toHex2(cpu.regs.A)}H` });
    } else if (opcode === 0xd6) {
      const full = aOld - imm;
      cpu.regs.A = full & 0xff;
      updateFlagsSub(cpu.flags, aOld, imm, full);
      mnemonicLabel = `SUI ${toHex2(imm)}H`;
      explanation = `SUI ${toHex2(imm)}H: Subtracted immediate ${toHex2(imm)}H from A (${toHex2(
        aOld
      )}H) → Result A = ${toHex2(cpu.regs.A)}H, Z = ${cpu.flags.Z}, CY = ${cpu.flags.CY}.`;
      flows.push({ from: 'ALU', to: 'ACC', busType: 'data', label: `${toHex2(cpu.regs.A)}H` });
    } else if (opcode === 0xfe) {
      const full = aOld - imm;
      updateFlagsSub(cpu.flags, aOld, imm, full);
      mnemonicLabel = `CPI ${toHex2(imm)}H`;
      explanation = `CPI ${toHex2(imm)}H: Compared A (${toHex2(aOld)}H) with ${toHex2(
        imm
      )}H → Z = ${cpu.flags.Z}, CY = ${cpu.flags.CY}.`;
    } else {
      const res =
        opcode === 0xe6 ? aOld & imm : opcode === 0xee ? aOld ^ imm : aOld | imm;
      cpu.regs.A = res;
      updateFlagsLogic(cpu.flags, res, 0, opcode === 0xe6 ? 1 : 0);
      mnemonicLabel = `${opcode === 0xe6 ? 'ANI' : opcode === 0xee ? 'XRI' : 'ORI'} ${toHex2(
        imm
      )}H`;
      explanation = `${mnemonicLabel}: Logical operation on A (${toHex2(aOld)}H) with ${toHex2(
        imm
      )}H → A = ${toHex2(res)}H.`;
      flows.push({ from: 'ALU', to: 'ACC', busType: 'data', label: `${toHex2(res)}H` });
    }
    flows.push({ from: 'ALU', to: 'FLAGS', busType: 'ctrl', label: 'FLAGS' });
  }
  // 11. INR R / DCR R (0x04/0x05 + reg<<3)
  else if ((opcode & 0xc6) === 0x04) {
    const isInc = (opcode & 0x01) === 0;
    const reg = (opcode >> 3) & 0x07;
    const rName = regName(reg);
    const oldV = getReg(reg);
    const newV = (isInc ? oldV + 1 : oldV - 1) & 0xff;
    setReg(reg, newV);
    updateFlagsIncDec(cpu.flags, oldV, newV, isInc);
    addedT = rName === 'M' ? 10 : 4;
    cpu.lastDataBus = newV;
    mnemonicLabel = `${isInc ? 'INR' : 'DCR'} ${rName}`;
    explanation = `${mnemonicLabel}: ${isInc ? 'Incremented' : 'Decremented'} ${rName} from ${toHex2(
      oldV
    )}H to ${toHex2(newV)}H (Z = ${cpu.flags.Z}, CY unchanged at ${cpu.flags.CY}).`;
    const targetBlock = rName === 'A' ? 'ACC' : rName === 'M' ? 'RAM' : 'REGS';
    flows.push(
      { from: targetBlock, to: 'ALU', busType: 'data', label: `${toHex2(oldV)}H` },
      { from: 'ALU', to: targetBlock, busType: 'data', label: `${toHex2(newV)}H` },
      { from: 'ALU', to: 'FLAGS', busType: 'ctrl', label: 'FLAGS' }
    );
  }
  // 12. INX / DCX Register Pair (0x03, 0x13, 0x23, 0x33, 0x0B, 0x1B, 0x2B, 0x3B)
  else if ((opcode & 0xc7) === 0x03) {
    const isInc = (opcode & 0x08) === 0;
    const rpCode = (opcode >> 4) & 0x03;
    const rpNames = ['B', 'D', 'H', 'SP'];
    const rp = rpNames[rpCode];
    const delta = isInc ? 1 : -1;
    addedT = 6;

    if (rp === 'B') {
      const next = (bcAddr() + delta) & 0xffff;
      cpu.regs.B = (next >> 8) & 0xff;
      cpu.regs.C = next & 0xff;
      cpu.lastAddrBus = next;
    } else if (rp === 'D') {
      const next = (deAddr() + delta) & 0xffff;
      cpu.regs.D = (next >> 8) & 0xff;
      cpu.regs.E = next & 0xff;
      cpu.lastAddrBus = next;
    } else if (rp === 'H') {
      const next = (hlAddr() + delta) & 0xffff;
      cpu.regs.H = (next >> 8) & 0xff;
      cpu.regs.L = next & 0xff;
      cpu.lastAddrBus = next;
    } else {
      cpu.sp = (cpu.sp + delta) & 0xffff;
      cpu.lastAddrBus = cpu.sp;
    }

    mnemonicLabel = `${isInc ? 'INX' : 'DCX'} ${rp}`;
    explanation = `${mnemonicLabel}: ${
      isInc ? 'Incremented' : 'Decremented'
    } 16-bit register pair ${rp} to ${toHex4(cpu.lastAddrBus)}H.`;
    flows.push({
      from: rp === 'SP' ? 'SP' : 'REGS',
      to: 'RAM',
      busType: 'addr',
      label: `${toHex4(cpu.lastAddrBus)}H`
    });
  }
  // 13. CMA (0x2F) & Rotates (RLC=0x07, RRC=0x0F, RAL=0x17, RAR=0x1F)
  else if (opcode === 0x2f || [0x07, 0x0f, 0x17, 0x1f].includes(opcode)) {
    const aOld = cpu.regs.A;
    addedT = 4;
    if (opcode === 0x2f) {
      cpu.regs.A = ~aOld & 0xff;
      mnemonicLabel = 'CMA';
      explanation = `CMA: Complemented every bit of Accumulator A (${toHex2(aOld)}H → ${toHex2(
        cpu.regs.A
      )}H).`;
    } else if (opcode === 0x0f) {
      // RRC
      const bit0 = aOld & 1;
      cpu.regs.A = ((aOld >> 1) | (bit0 << 7)) & 0xff;
      cpu.flags.CY = bit0;
      mnemonicLabel = 'RRC';
      explanation = `RRC: Rotated A right (${toHex2(aOld)}H → ${toHex2(
        cpu.regs.A
      )}H). Bit D0 moved into Carry Flag CY = ${bit0}.`;
    } else if (opcode === 0x07) {
      // RLC
      const bit7 = (aOld >> 7) & 1;
      cpu.regs.A = ((aOld << 1) | bit7) & 0xff;
      cpu.flags.CY = bit7;
      mnemonicLabel = 'RLC';
      explanation = `RLC: Rotated A left (${toHex2(aOld)}H → ${toHex2(
        cpu.regs.A
      )}H). Bit D7 moved into Carry Flag CY = ${bit7}.`;
    } else if (opcode === 0x1f) {
      // RAR
      const bit0 = aOld & 1;
      cpu.regs.A = ((aOld >> 1) | (cpu.flags.CY << 7)) & 0xff;
      cpu.flags.CY = bit0;
      mnemonicLabel = 'RAR';
      explanation = `RAR: Rotated A right through Carry (${toHex2(aOld)}H → ${toHex2(
        cpu.regs.A
      )}H), CY = ${bit0}.`;
    } else {
      // RAL
      const bit7 = (aOld >> 7) & 1;
      cpu.regs.A = ((aOld << 1) | cpu.flags.CY) & 0xff;
      cpu.flags.CY = bit7;
      mnemonicLabel = 'RAL';
      explanation = `RAL: Rotated A left through Carry (${toHex2(aOld)}H → ${toHex2(
        cpu.regs.A
      )}H), CY = ${bit7}.`;
    }
    cpu.lastDataBus = cpu.regs.A;
    flows.push(
      { from: 'ACC', to: 'ALU', busType: 'data', label: `${toHex2(aOld)}H` },
      { from: 'ALU', to: 'ACC', busType: 'data', label: `${toHex2(cpu.regs.A)}H` }
    );
  }
  // 14. Branching: JMP (0xC3), JNZ (0xC2), JZ (0xCA), JNC (0xD2), JC (0xDA)
  else if ([0xc3, 0xc2, 0xca, 0xd2, 0xda].includes(opcode)) {
    const low = cpu.ram[(fetchAddr + 1) & 0xffff];
    const high = cpu.ram[(fetchAddr + 2) & 0xffff];
    const targetAddr = ((high << 8) | low) & 0xffff;
    isMemOrBranch = true;

    let takeBranch = false;
    if (opcode === 0xc3) {
      takeBranch = true;
      mnemonicLabel = `JMP ${toHex4(targetAddr)}H`;
    } else if (opcode === 0xc2) {
      takeBranch = cpu.flags.Z === 0;
      mnemonicLabel = `JNZ ${toHex4(targetAddr)}H`;
    } else if (opcode === 0xca) {
      takeBranch = cpu.flags.Z === 1;
      mnemonicLabel = `JZ ${toHex4(targetAddr)}H`;
    } else if (opcode === 0xd2) {
      takeBranch = cpu.flags.CY === 0;
      mnemonicLabel = `JNC ${toHex4(targetAddr)}H`;
    } else if (opcode === 0xda) {
      takeBranch = cpu.flags.CY === 1;
      mnemonicLabel = `JC ${toHex4(targetAddr)}H`;
    }

    if (takeBranch) {
      nextPc = targetAddr;
      addedT = 10;
      cpu.lastAddrBus = targetAddr;
      explanation = `${mnemonicLabel}: Condition TRUE → Jumped Program Counter PC to ${toHex4(
        targetAddr
      )}H.`;
      flows.push({ from: 'IR', to: 'PC', busType: 'addr', label: `${toHex4(targetAddr)}H` });
    } else {
      nextPc = (fetchAddr + 3) & 0xffff;
      addedT = 7;
      explanation = `${mnemonicLabel}: Condition FALSE → Continued sequentially to ${toHex4(
        nextPc
      )}H.`;
    }
  }

  cpu.pc = nextPc;
  cpu.tStates += addedT;
  cpu.lastMnemonic = mnemonicLabel;
  cpu.traceText = explanation;
  cpu.activeFlows = flows;

  return {
    halted: cpu.halted,
    isMemOrBranch
  };
}

/**
 * ============================================================================
 * MAIN REACT COMPONENT: MICROCORE 8085 VIRTUAL LAB
 * ============================================================================
 */
export default function App() {
  // Persistent User Settings
  const [themeKey, setThemeKey] = useState(() => {
    try {
      const saved = localStorage.getItem('microcore8085_theme');
      return saved && LAB_THEMES[saved] ? saved : 'cyan';
    } catch {
      return 'cyan';
    }
  });

  const [smartboardMode, setSmartboardMode] = useState(() => {
    try {
      return localStorage.getItem('microcore8085_smartboard') === 'true';
    } catch {
      return false;
    }
  });

  const [showQuickBanner, setShowQuickBanner] = useState(() => {
    try {
      return localStorage.getItem('microcore8085_banner_dismissed') !== 'true';
    } catch {
      return true;
    }
  });

  // Lab & Assembler State
  const [activeLabId, setActiveLabId] = useState('lab01');
  const [assemblyCode, setAssemblyCode] = useState(SYLLABUS_LABS[0].code);
  const [compiledInfo, setCompiledInfo] = useState(() =>
    assemble8085Program(SYLLABUS_LABS[0].code, 0x2000)
  );
  const [execSpeed, setExecSpeed] = useState(1.5); // 0.5x to 4.0x
  const [isRunning, setIsRunning] = useState(false);
  const [soundOn, setSoundOn] = useState(false);

  // Responsive Navigation & Modals
  const [mobileTab, setMobileTab] = useState('cpu'); // 'cpu' | 'asm' | 'regs' | 'guide'
  const [leftTab, setLeftTab] = useState('editor'); // 'editor' | 'labs'
  const [instructionsOpen, setInstructionsOpen] = useState(false);

  // React UI Telemetry Snapshot synced from CPU engine
  const [uiSnapshot, setUiSnapshot] = useState(() => ({
    regs: { A: 0, B: 0, C: 0, D: 0, E: 0, H: 0, L: 0 },
    flags: { S: 0, Z: 0, AC: 0, P: 0, CY: 0 },
    pc: 0x2000,
    sp: 0x20ff,
    ir: 0x00,
    lastAddrBus: 0x2000,
    lastDataBus: 0x00,
    lastMnemonic: 'READY',
    tStates: 0,
    halted: false,
    traceText: '',
    memSlice: [],
    modifiedList: []
  }));

  // Refs for High-DPI 60FPS CPU Canvas & Audio
  const canvasRef = useRef(null);
  const canvasWrapRef = useRef(null);
  const audioRef = useRef(null);
  const themeRef = useRef(LAB_THEMES[themeKey]);
  const smartboardRef = useRef(smartboardMode);

  if (!audioRef.current) {
    audioRef.current = new CpuAudioEngine();
  }

  const cpuRef = useRef(createInitialCpuState(SYLLABUS_LABS[0].initialMemory));
  const animRef = useRef({
    packetPhase: 0,
    stepAccum: 0
  });

  useEffect(() => {
    themeRef.current = LAB_THEMES[themeKey] || LAB_THEMES.cyan;
    try {
      localStorage.setItem('microcore8085_theme', themeKey);
    } catch {
      // Ignore storage errors
    }
  }, [themeKey]);

  useEffect(() => {
    smartboardRef.current = smartboardMode;
    try {
      localStorage.setItem('microcore8085_smartboard', String(smartboardMode));
    } catch {
      // Ignore storage errors
    }
  }, [smartboardMode]);

  const theme = LAB_THEMES[themeKey] || LAB_THEMES.cyan;

  // Sync compact snapshot of CPU registers, flags, and RAM (2000H-206FH) to React UI
  const syncCpuSnapshot = useCallback(() => {
    const cpu = cpuRef.current;
    const memSlice = [];
    for (let addr = 0x2000; addr <= 0x206f; addr++) {
      memSlice.push({
        addr,
        val: cpu.ram[addr],
        isModified: cpu.modifiedAddrs.has(addr),
        isPc: addr === cpu.pc
      });
    }
    setUiSnapshot({
      regs: { ...cpu.regs },
      flags: { ...cpu.flags },
      pc: cpu.pc,
      sp: cpu.sp,
      ir: cpu.ir,
      lastAddrBus: cpu.lastAddrBus,
      lastDataBus: cpu.lastDataBus,
      lastMnemonic: cpu.lastMnemonic,
      tStates: cpu.tStates,
      halted: cpu.halted,
      traceText: cpu.traceText,
      memSlice,
      modifiedList: Array.from(cpu.modifiedAddrs).sort((a, b) => a - b)
    });
  }, []);

  /**
   * Assemble source code and load machine opcodes into RAM at 2000H
   */
  const assembleAndLoad = useCallback(
    (source, initialMem = {}) => {
      setIsRunning(false);
      const result = assemble8085Program(source, 0x2000);
      setCompiledInfo(result);

      const freshCpu = createInitialCpuState(initialMem);
      if (result.ok) {
        result.machineBytes.forEach(({ addr, byte }) => {
          freshCpu.ram[addr] = byte;
        });
        const firstByte = freshCpu.ram[0x2000];
        freshCpu.lastAddrBus = 0x2000;
        freshCpu.lastDataBus = firstByte;
        freshCpu.traceText = `Assembled ${result.machineBytes.length} bytes cleanly at 2000H–${toHex4(
          0x2000 + Math.max(0, result.machineBytes.length - 1)
        )}H. Press STEP or RUN to execute.`;
      } else {
        freshCpu.traceText = `Assembly Error: ${result.errors[0]}`;
      }

      cpuRef.current = freshCpu;
      animRef.current.packetPhase = 0;
      syncCpuSnapshot();
    },
    [syncCpuSnapshot]
  );

  // Load a pre-built syllabus lab program
  const selectSyllabusLab = useCallback(
    (labId) => {
      const lab = SYLLABUS_LABS.find((l) => l.id === labId) || SYLLABUS_LABS[0];
      setActiveLabId(lab.id);
      setAssemblyCode(lab.code);
      assembleAndLoad(lab.code, lab.initialMemory);
    },
    [assembleAndLoad]
  );

  // Load Lab 01 automatically on startup
  useEffect(() => {
    selectSyllabusLab('lab01');
  }, [selectSyllabusLab]);

  // Execute a single instruction step
  const handleSingleStep = useCallback(() => {
    if (!compiledInfo.ok) return;
    const cpu = cpuRef.current;
    if (cpu.halted) return;

    const outcome = step8085Cpu(cpu);
    animRef.current.packetPhase = 0;

    if (outcome.halted) {
      setIsRunning(false);
      audioRef.current?.playHaltTone();
    } else {
      audioRef.current?.playStepTick(outcome.isMemOrBranch);
    }
    syncCpuSnapshot();
  }, [compiledInfo.ok, syncCpuSnapshot]);

  // Reset CPU registers, flags & RAM back to assembled start state
  const handleResetCpu = useCallback(() => {
    const lab = SYLLABUS_LABS.find((l) => l.id === activeLabId) || SYLLABUS_LABS[0];
    assembleAndLoad(assemblyCode, lab.initialMemory);
  }, [activeLabId, assemblyCode, assembleAndLoad]);

  /**
   * ==========================================================================
   * 60FPS HIGH-DPI HTML5 CANVAS: ANIMATED INTEL 8085 CPU INTERNAL ARCHITECTURE
   * ==========================================================================
   */
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const drawLoop = (now) => {
      const rawDt = (now - lastTime) / 1000;
      lastTime = now;
      const dt = Math.min(0.05, Math.max(0.001, rawDt));

      const anim = animRef.current;
      anim.packetPhase = (anim.packetPhase + dt * (1.2 + execSpeed * 0.45)) % 1;

      // Advance automated instruction execution when RUN is active
      if (isRunning && compiledInfo.ok) {
        const stepInterval = 0.85 / Math.max(0.5, execSpeed);
        anim.stepAccum += dt;
        if (anim.stepAccum >= stepInterval) {
          anim.stepAccum = 0;
          const cpu = cpuRef.current;
          if (!cpu.halted) {
            const outcome = step8085Cpu(cpu);
            anim.packetPhase = 0;
            if (outcome.halted) {
              setIsRunning(false);
              audioRef.current?.playHaltTone();
            } else {
              audioRef.current?.playStepTick(outcome.isMemOrBranch);
            }
            syncCpuSnapshot();
          } else {
            setIsRunning(false);
          }
        }
      }

      // Render High-DPI 8085 Architecture Canvas
      const canvas = canvasRef.current;
      const wrap = canvasWrapRef.current;
      if (canvas && wrap) {
        const rect = wrap.getBoundingClientRect();
        const width = Math.max(260, Math.floor(rect.width));
        const height = Math.max(210, Math.floor(rect.height));
        const dpr = Math.min(2, window.devicePixelRatio || 1);

        if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
          canvas.width = width * dpr;
          canvas.height = height * dpr;
        }

        const ctx = canvas.getContext('2d');
        if (ctx) {
          const activeTheme = themeRef.current;
          const isSmart = smartboardRef.current;
          const cpu = cpuRef.current;

          ctx.save();
          ctx.scale(dpr, dpr);

          // Background Fill
          ctx.fillStyle = activeTheme.canvasBg;
          ctx.fillRect(0, 0, width, height);

          // Subtle Silicon Die Grid Dots
          ctx.fillStyle = activeTheme.gridDot;
          for (let gx = 16; gx < width; gx += 26) {
            for (let gy = 16; gy < height; gy += 26) {
              ctx.beginPath();
              ctx.arc(gx, gy, 1.2, 0, Math.PI * 2);
              ctx.fill();
            }
          }

          // Virtual Coordinate Space (840 x 500) scaled uniformly to fit viewport with zero clipping
          const VW = 840;
          const VH = 500;
          const pad = width < 520 ? 10 : 18;
          const scale = Math.min((width - pad * 2) / VW, (height - pad * 2) / VH);
          const offsetX = (width - VW * scale) / 2;
          const offsetY = (height - VH * scale) / 2;

          ctx.translate(offsetX, offsetY);
          ctx.scale(scale, scale);

          // Architectural Block Definitions in Virtual Coordinates
          const blocks = {
            ACC: {
              x: 45,
              y: 34,
              w: 165,
              h: 74,
              title: 'ACCUMULATOR (A)',
              sub: '8-Bit Primary Register',
              val: `${toHex2(cpu.regs.A)}H`,
              bin: cpu.regs.A.toString(2).padStart(8, '0')
            },
            TEMP: {
              x: 245,
              y: 34,
              w: 145,
              h: 74,
              title: 'TEMP REG',
              sub: 'ALU Operand Latch',
              val: `${toHex2(cpu.lastDataBus)}H`,
              bin: ''
            },
            FLAGS: {
              x: 34,
              y: 166,
              w: 150,
              h: 82,
              title: 'FLAG REGISTER',
              sub: 'S  Z  AC  P  CY',
              val: `${cpu.flags.S}  ${cpu.flags.Z}  ${cpu.flags.AC}  ${cpu.flags.P}  ${cpu.flags.CY}`,
              bin: ''
            },
            ALU: {
              x: 215,
              y: 162,
              w: 175,
              h: 92,
              title: '8-BIT ALU',
              sub: 'Arithmetic & Logic Unit',
              val: cpu.lastMnemonic.split(' ')[0],
              bin: ''
            },
            IR: {
              x: 45,
              y: 304,
              w: 170,
              h: 74,
              title: 'INSTRUCTION REG',
              sub: 'IR & Opcode Decoder',
              val: `${toHex2(cpu.ir)}H`,
              bin: cpu.lastMnemonic
            },
            CTRL: {
              x: 45,
              y: 404,
              w: 170,
              h: 68,
              title: 'TIMING & CONTROL',
              sub: 'CLK • RD̄ • WR̄ • ALE',
              val: cpu.halted ? 'HALTED' : `T=${cpu.tStates}`,
              bin: ''
            },
            REGS: {
              x: 455,
              y: 34,
              w: 185,
              h: 216,
              title: 'REGISTER ARRAY',
              sub: 'General Purpose Pairs',
              val: '',
              bin: ''
            },
            PC: {
              x: 455,
              y: 282,
              w: 185,
              h: 84,
              title: 'PROGRAM COUNTER',
              sub: '16-Bit Next Fetch Addr',
              val: `${toHex4(cpu.pc)}H`,
              bin: ''
            },
            SP: {
              x: 455,
              y: 388,
              w: 185,
              h: 84,
              title: 'STACK POINTER (SP)',
              sub: '16-Bit Stack Top Addr',
              val: `${toHex4(cpu.sp)}H`,
              bin: ''
            },
            RAM: {
              x: 685,
              y: 34,
              w: 128,
              h: 438,
              title: 'SYSTEM RAM',
              sub: '64KB Memory',
              val: `${toHex4(cpu.lastAddrBus)}H`,
              bin: `DATA: ${toHex2(cpu.lastDataBus)}H`
            }
          };

          const getCenter = (b) => ({ x: b.x + b.w / 2, y: b.y + b.h / 2 });

          // 1. Draw Internal 8-Bit Data Bus Spine & 16-Bit Address Bus Spine
          const busX = 420;
          ctx.save();
          ctx.strokeStyle = activeTheme.blockStroke;
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(busX, 26);
          ctx.lineTo(busX, 476);
          ctx.stroke();

          ctx.fillStyle = activeTheme.dataBus;
          ctx.font = '800 10px ui-monospace, SFMono-Regular, Menlo, monospace';
          ctx.textAlign = 'center';
          ctx.fillText('8-BIT INTERNAL DATA BUS', busX, 18);

          // Horizontal spurs connecting blocks to internal bus
          const spurTargets = [
            { y: 70, x1: 210, x2: busX },
            { y: 70, x1: 390, x2: busX },
            { y: 208, x1: 390, x2: busX },
            { y: 340, x1: 215, x2: busX },
            { y: 140, x1: busX, x2: 455 },
            { y: 324, x1: busX, x2: 455 },
            { y: 430, x1: busX, x2: 455 }
          ];
          ctx.lineWidth = 2.2;
          spurTargets.forEach((s) => {
            ctx.beginPath();
            ctx.moveTo(s.x1, s.y);
            ctx.lineTo(s.x2, s.y);
            ctx.stroke();
          });

          // External 16-Bit Address Bus & 8-Bit Data Bus to RAM
          ctx.strokeStyle = activeTheme.addrBus;
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(640, 324);
          ctx.lineTo(685, 324);
          ctx.stroke();

          ctx.strokeStyle = activeTheme.dataBus;
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(640, 140);
          ctx.lineTo(685, 140);
          ctx.stroke();

          ctx.strokeStyle = activeTheme.ctrlBus;
          ctx.setLineDash([5, 4]);
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(215, 444);
          ctx.lineTo(685, 444);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.restore();

          // Highlight set of blocks participating in current instruction
          const activeBlockIds = new Set();
          (cpu.activeFlows || []).forEach((f) => {
            activeBlockIds.add(f.from);
            activeBlockIds.add(f.to);
          });

          // 2. Render Each Architectural Block
          Object.entries(blocks).forEach(([key, b]) => {
            const isActive = activeBlockIds.has(key);
            ctx.save();

            if (isActive) {
              ctx.shadowColor = activeTheme.dataBusGlow;
              ctx.shadowBlur = 14;
            }

            ctx.fillStyle = isActive ? activeTheme.blockActive : activeTheme.blockFill;
            ctx.strokeStyle = isActive ? activeTheme.accent : activeTheme.blockStroke;
            ctx.lineWidth = isActive ? 2.4 : 1.6;

            ctx.beginPath();
            ctx.roundRect(b.x, b.y, b.w, b.h, 10);
            ctx.fill();
            ctx.stroke();
            ctx.shadowBlur = 0;

            // Block Title
            ctx.fillStyle = isActive ? activeTheme.accent : activeTheme.text;
            ctx.font = isSmart
              ? '800 12px ui-monospace, SFMono-Regular, Menlo, monospace'
              : '800 10.5px ui-monospace, SFMono-Regular, Menlo, monospace';
            ctx.textAlign = 'center';
            ctx.fillText(b.title, b.x + b.w / 2, b.y + 18);

            // Subtitle
            ctx.fillStyle = activeTheme.muted;
            ctx.font = '600 9px ui-monospace, SFMono-Regular, Menlo, monospace';
            ctx.fillText(b.sub, b.x + b.w / 2, b.y + 31);

            if (key === 'REGS') {
              // Render 2x3 Register Array Grid (B, C, D, E, H, L)
              const regPairs = [
                ['B', cpu.regs.B, 'C', cpu.regs.C],
                ['D', cpu.regs.D, 'E', cpu.regs.E],
                ['H', cpu.regs.H, 'L', cpu.regs.L]
              ];
              regPairs.forEach(([r1, v1, r2, v2], rowIdx) => {
                const ry = b.y + 44 + rowIdx * 54;
                const cellW = 76;
                const cellH = 44;

                [
                  { label: r1, val: v1, cx: b.x + 12 },
                  { label: r2, val: v2, cx: b.x + 97 }
                ].forEach((cell) => {
                  ctx.fillStyle = activeTheme.canvasBg;
                  ctx.strokeStyle = activeTheme.border;
                  ctx.lineWidth = 1.2;
                  ctx.beginPath();
                  ctx.roundRect(cell.cx, ry, cellW, cellH, 6);
                  ctx.fill();
                  ctx.stroke();

                  ctx.fillStyle = activeTheme.muted;
                  ctx.font = '700 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
                  ctx.textAlign = 'left';
                  ctx.fillText(`REG ${cell.label}`, cell.cx + 7, ry + 14);

                  ctx.fillStyle = activeTheme.text;
                  ctx.font = isSmart
                    ? '800 15px ui-monospace, SFMono-Regular, Menlo, monospace'
                    : '800 13px ui-monospace, SFMono-Regular, Menlo, monospace';
                  ctx.textAlign = 'right';
                  ctx.fillText(`${toHex2(cell.val)}H`, cell.cx + cellW - 7, ry + 34);
                });
              });
            } else if (key === 'RAM') {
              // Render RAM Bus Readout & Active Memory Cells
              ctx.fillStyle = activeTheme.addrBus;
              ctx.font = '800 12px ui-monospace, SFMono-Regular, Menlo, monospace';
              ctx.textAlign = 'center';
              ctx.fillText(`ADDR: ${b.val}`, b.x + b.w / 2, b.y + 56);

              ctx.fillStyle = activeTheme.dataBus;
              ctx.fillText(b.bin, b.x + b.w / 2, b.y + 76);

              // Mini live memory slots preview inside RAM block
              const sampleAddrs = [cpu.pc, 0x2050, 0x2051, 0x2052, 0x2055, 0x2060];
              sampleAddrs.forEach((mAddr, idx) => {
                const my = b.y + 102 + idx * 52;
                const isHighlight = mAddr === cpu.lastAddrBus;
                ctx.fillStyle = isHighlight ? activeTheme.accentSoft : activeTheme.canvasBg;
                ctx.strokeStyle = isHighlight ? activeTheme.accent : activeTheme.border;
                ctx.lineWidth = 1.2;
                ctx.beginPath();
                ctx.roundRect(b.x + 10, my, b.w - 20, 42, 6);
                ctx.fill();
                ctx.stroke();

                ctx.fillStyle = activeTheme.muted;
                ctx.font = '700 9px ui-monospace, SFMono-Regular, Menlo, monospace';
                ctx.textAlign = 'center';
                ctx.fillText(`${toHex4(mAddr)}H`, b.x + b.w / 2, my + 15);

                ctx.fillStyle = isHighlight ? activeTheme.accent : activeTheme.text;
                ctx.font = '800 12.5px ui-monospace, SFMono-Regular, Menlo, monospace';
                ctx.fillText(`${toHex2(cpu.ram[mAddr])}H`, b.x + b.w / 2, my + 33);
              });
            } else {
              // Standard Register / ALU / Flag / PC Value Readout
              ctx.fillStyle = isActive ? activeTheme.accent : activeTheme.text;
              ctx.font = isSmart
                ? '800 18px ui-monospace, SFMono-Regular, Menlo, monospace'
                : '800 15.5px ui-monospace, SFMono-Regular, Menlo, monospace';
              ctx.textAlign = 'center';
              ctx.fillText(b.val, b.x + b.w / 2, b.y + 54);

              if (b.bin) {
                ctx.fillStyle = activeTheme.muted;
                ctx.font = '700 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
                ctx.fillText(b.bin, b.x + b.w / 2, b.y + 68);
              }
            }

            ctx.restore();
          });

          // 3. Animate Glowing Data / Address / Control Packets Along Active Flows
          const t = anim.packetPhase;
          (cpu.activeFlows || []).forEach((flow, idx) => {
            const srcBlock = blocks[flow.from];
            const dstBlock = blocks[flow.to];
            if (!srcBlock || !dstBlock) return;

            const p1 = getCenter(srcBlock);
            const p2 = getCenter(dstBlock);
            const localT = (t + idx * 0.14) % 1;
            const px = p1.x + (p2.x - p1.x) * localT;
            const py = p1.y + (p2.y - p1.y) * localT;

            const col =
              flow.busType === 'addr'
                ? activeTheme.addrBus
                : flow.busType === 'ctrl'
                  ? activeTheme.ctrlBus
                  : activeTheme.dataBus;
            const glow =
              flow.busType === 'addr'
                ? activeTheme.addrBusGlow
                : flow.busType === 'ctrl'
                  ? activeTheme.ctrlBusGlow
                  : activeTheme.dataBusGlow;

            ctx.save();
            ctx.strokeStyle = col;
            ctx.lineWidth = 2.4;
            ctx.setLineDash([6, 4]);
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
            ctx.setLineDash([]);

            // Glowing Packet Pill
            ctx.shadowColor = glow;
            ctx.shadowBlur = 12;
            ctx.fillStyle = col;
            ctx.beginPath();
            ctx.roundRect(px - 22, py - 10, 44, 20, 10);
            ctx.fill();
            ctx.shadowBlur = 0;

            ctx.fillStyle = activeTheme.isLight ? '#FFFFFF' : '#060A10';
            ctx.font = '800 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(flow.label, px, py + 0.5);
            ctx.restore();
          });

          ctx.restore();
        }
      }

      rafId = requestAnimationFrame(drawLoop);
    };

    rafId = requestAnimationFrame(drawLoop);
    return () => cancelAnimationFrame(rafId);
  }, [isRunning, execSpeed, compiledInfo.ok, syncCpuSnapshot]);

  const currentLab = useMemo(
    () => SYLLABUS_LABS.find((l) => l.id === activeLabId) || SYLLABUS_LABS[0],
    [activeLabId]
  );

  const activeSourceLine = compiledInfo.addrToLine?.[uiSnapshot.pc] || null;

  const dismissBanner = () => {
    setShowQuickBanner(false);
    try {
      localStorage.setItem('microcore8085_banner_dismissed', 'true');
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div
      style={{
        backgroundColor: theme.bg,
        color: theme.text
      }}
      className="h-dvh w-screen overflow-hidden flex flex-col font-sans select-none"
    >
      {/* ====================================================================
          TOP HEADER BAR (BRAND, RUN/STEP/RESET/ASSEMBLE, SMARTBOARD, THEMES)
      ==================================================================== */}
      <header
        style={{
          backgroundColor: theme.panel,
          borderColor: theme.border
        }}
        className="h-13 shrink-0 border-b px-2.5 sm:px-4 flex items-center justify-between gap-2 overflow-hidden"
      >
        {/* Brand Identity */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            style={{
              backgroundColor: theme.accentSoft,
              borderColor: theme.accent
            }}
            className="w-8 h-8 rounded-lg border flex items-center justify-center"
          >
            <Cpu className="w-4 h-4" style={{ color: theme.accent }} />
          </div>
          <div className="leading-tight">
            <div className="flex items-center gap-1.5">
              <span className="text-sm sm:text-base font-bold tracking-tight">MicroCore 8085</span>
              <span
                style={{
                  backgroundColor: theme.accentSoft,
                  color: theme.accent
                }}
                className="px-1.5 py-0.2 rounded text-[10px] font-bold hidden sm:inline"
              >
                CPU LAB
              </span>
            </div>
            <div style={{ color: theme.muted }} className="text-[10.5px] hidden md:block">
              Intel 8085 Microprocessor &amp; Bus Architecture Studio
            </div>
          </div>
        </div>

        {/* CPU Execution Control Cluster (RUN, STEP, RESET, ASSEMBLE) */}
        <div
          style={{
            backgroundColor: theme.panelAlt,
            borderColor: theme.border
          }}
          className="flex items-center gap-1 p-1 rounded-lg border shrink-0"
        >
          <button
            type="button"
            onClick={() => {
              if (!compiledInfo.ok) return;
              if (uiSnapshot.halted) {
                handleResetCpu();
                setIsRunning(true);
              } else {
                setIsRunning((r) => !r);
              }
            }}
            disabled={!compiledInfo.ok}
            style={{
              backgroundColor: isRunning ? theme.accent : theme.accentSoft,
              color: isRunning ? (theme.isLight ? '#FFFFFF' : theme.bg) : theme.accent
            }}
            className="px-2.5 py-1 rounded text-[11px] font-bold flex items-center gap-1 disabled:opacity-40"
          >
            {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isRunning ? 'PAUSE' : 'RUN'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setIsRunning(false);
              handleSingleStep();
            }}
            disabled={!compiledInfo.ok || uiSnapshot.halted}
            style={{ color: theme.text }}
            className="px-2 py-1 rounded text-[11px] font-bold flex items-center gap-1 hover:opacity-80 disabled:opacity-40"
          >
            <StepForward className="w-3.5 h-3.5" style={{ color: theme.accent }} />
            <span className="hidden sm:inline">STEP</span>
          </button>

          <button
            type="button"
            onClick={handleResetCpu}
            title="Reset Registers, PC & RAM"
            style={{ color: theme.text }}
            className="px-2 py-1 rounded text-[11px] font-bold flex items-center gap-1 hover:opacity-80"
          >
            <RotateCcw className="w-3.5 h-3.5" style={{ color: theme.muted }} />
            <span className="hidden md:inline">RESET</span>
          </button>

          <button
            type="button"
            onClick={() => {
              const lab = SYLLABUS_LABS.find((l) => l.id === activeLabId) || SYLLABUS_LABS[0];
              assembleAndLoad(assemblyCode, lab.initialMemory);
            }}
            title="Assemble 8085 Code into RAM at 2000H"
            style={{
              backgroundColor: theme.panel,
              borderColor: theme.border,
              color: theme.text
            }}
            className="px-2 py-1 rounded border text-[11px] font-bold flex items-center gap-1 hover:opacity-90"
          >
            <Terminal className="w-3.5 h-3.5" style={{ color: theme.accent }} />
            <span className="hidden lg:inline">ASSEMBLE</span>
          </button>
        </div>

        {/* Right Controls: Smartboard Mode, Themes, Audio, Instructions */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setSmartboardMode((s) => !s)}
            title="Enlarge bus labels, registers & assembly font for classroom smartboards"
            style={{
              backgroundColor: smartboardMode ? theme.accent : theme.panelAlt,
              borderColor: smartboardMode ? theme.accent : theme.border,
              color: smartboardMode ? (theme.isLight ? '#FFFFFF' : theme.bg) : theme.text
            }}
            className="px-2.5 py-1.5 rounded-lg border text-[11px] font-bold flex items-center gap-1.5"
          >
            <Monitor className="w-3.5 h-3.5" />
            <span className="hidden xl:inline">Smartboard Mode</span>
          </button>

          {/* 4 Lab Theme Swatches */}
          <div
            style={{
              backgroundColor: theme.panelAlt,
              borderColor: theme.border
            }}
            className="hidden sm:flex items-center gap-1 p-1 rounded-lg border"
          >
            {Object.values(LAB_THEMES).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setThemeKey(t.id)}
                title={t.name}
                style={{
                  backgroundColor: t.isLight ? '#FFFFFF' : t.accent,
                  borderColor: t.isLight ? '#0284C7' : 'transparent',
                  outline: themeKey === t.id ? `2px solid ${theme.text}` : 'none'
                }}
                className="w-4 h-4 rounded-xs border transition-transform hover:scale-110"
              />
            ))}
          </div>

          {/* Web Audio Toggle */}
          <button
            type="button"
            onClick={() => {
              const next = !soundOn;
              setSoundOn(next);
              audioRef.current?.setEnabled(next);
            }}
            title="Toggle CPU Clock Tick Audio"
            style={{
              backgroundColor: soundOn ? theme.accentSoft : theme.panelAlt,
              borderColor: soundOn ? theme.accent : theme.border,
              color: soundOn ? theme.accent : theme.muted
            }}
            className="p-1.5 rounded-lg border hidden sm:flex"
          >
            {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* Built-In Lab Guide Button */}
          <button
            type="button"
            onClick={() => setInstructionsOpen(true)}
            style={{
              backgroundColor: theme.accentSoft,
              borderColor: theme.accent,
              color: theme.accent
            }}
            className="px-2.5 py-1.5 rounded-lg border text-[11px] font-bold flex items-center gap-1.5"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Instructions</span>
          </button>
        </div>
      </header>

      {/* ====================================================================
          MOBILE / TABLET TAB SWITCHER (<lg SCREENS ONLY)
      ==================================================================== */}
      <nav
        style={{
          backgroundColor: theme.panelAlt,
          borderColor: theme.border
        }}
        className="lg:hidden shrink-0 border-b px-2 py-1.5 grid grid-cols-4 gap-1"
      >
        {[
          { id: 'cpu', label: '1. CPU Architecture', icon: Cpu },
          { id: 'asm', label: '2. Assembly & Labs', icon: Code2 },
          { id: 'regs', label: '3. Registers & RAM', icon: Layers },
          { id: 'guide', label: '4. How It Works', icon: BookOpen }
        ].map((tab) => {
          const Icon = tab.icon;
          const active = mobileTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setMobileTab(tab.id)}
              style={{
                backgroundColor: active ? theme.accent : theme.panel,
                color: active ? (theme.isLight ? '#FFFFFF' : theme.bg) : theme.text,
                borderColor: active ? theme.accent : theme.border
              }}
              className="py-1.5 px-1 rounded-md border text-[11px] font-bold flex items-center justify-center gap-1 truncate"
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{tab.label}</span>
            </button>
          );
        })}
      </nav>

      {/* ====================================================================
          MAIN 3-ZONE 8085 VIRTUAL LAB WORKSPACE
      ==================================================================== */}
      <div className="flex-1 flex min-h-0 overflow-hidden">
        {/* ==================================================================
            ZONE 1: LEFT ASSEMBLY CODE EDITOR & 8 PRE-LOADED SYLLABUS LABS
        ================================================================== */}
        <aside
          style={{
            backgroundColor: theme.panel,
            borderColor: theme.border
          }}
          className={`${
            mobileTab === 'asm' ? 'flex w-full' : 'hidden'
          } lg:flex lg:w-80 xl:w-96 shrink-0 border-r flex-col overflow-hidden`}
        >
          {/* Left Panel Tabs: Assembly Editor vs. 8 Syllabus Labs */}
          <div
            style={{
              backgroundColor: theme.panelAlt,
              borderColor: theme.border
            }}
            className="h-10 shrink-0 border-b px-2 flex items-center gap-1"
          >
            <button
              type="button"
              onClick={() => setLeftTab('editor')}
              style={{
                backgroundColor: leftTab === 'editor' ? theme.accentSoft : 'transparent',
                color: leftTab === 'editor' ? theme.accent : theme.muted
              }}
              className="flex-1 py-1 px-2 rounded text-xs font-bold flex items-center justify-center gap-1.5"
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>8085 Assembly Editor</span>
            </button>
            <button
              type="button"
              onClick={() => setLeftTab('labs')}
              style={{
                backgroundColor: leftTab === 'labs' ? theme.accentSoft : 'transparent',
                color: leftTab === 'labs' ? theme.accent : theme.muted
              }}
              className="flex-1 py-1 px-2 rounded text-xs font-bold flex items-center justify-center gap-1.5"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Syllabus Labs (8)</span>
            </button>
          </div>

          {leftTab === 'editor' ? (
            <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
              {/* Active Lab Title & Quick Assemble Bar */}
              <div
                style={{
                  backgroundColor: theme.bg,
                  borderColor: theme.border
                }}
                className="px-3 py-2 border-b flex items-center justify-between gap-2 shrink-0"
              >
                <div className="min-w-0">
                  <div style={{ color: theme.accent }} className="text-[11px] font-bold truncate">
                    {currentLab.title}
                  </div>
                  <div style={{ color: theme.muted }} className="text-[10.5px] truncate">
                    Origin: 2000H • {compiledInfo.machineBytes.length} Bytes Assembled
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const lab =
                      SYLLABUS_LABS.find((l) => l.id === activeLabId) || SYLLABUS_LABS[0];
                    assembleAndLoad(assemblyCode, lab.initialMemory);
                    setMobileTab('cpu');
                  }}
                  style={{
                    backgroundColor: theme.accent,
                    color: theme.isLight ? '#FFFFFF' : theme.bg
                  }}
                  className="px-2.5 py-1 rounded-md text-[11px] font-bold shrink-0"
                >
                  Assemble &amp; Load
                </button>
              </div>

              {/* Compiler Error Alert if Invalid Syntax */}
              {!compiledInfo.ok && (
                <div className="px-3 py-2 bg-red-500/15 border-b border-red-500/40 text-red-400 text-xs font-semibold shrink-0">
                  {compiledInfo.errors[0]}
                </div>
              )}

              {/* Editable Assembly Source Textarea */}
              <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
                <textarea
                  value={assemblyCode}
                  onChange={(e) => setAssemblyCode(e.target.value)}
                  spellCheck={false}
                  style={{
                    backgroundColor: theme.canvasBg,
                    color: theme.text
                  }}
                  className={`flex-1 w-full p-3 font-mono resize-none focus:outline-none select-text leading-relaxed ${
                    smartboardMode ? 'text-sm' : 'text-xs'
                  }`}
                />

                {/* Compiled Hex Opcode & Active PC Line Listing */}
                <div
                  style={{
                    backgroundColor: theme.panelAlt,
                    borderColor: theme.border
                  }}
                  className="h-44 shrink-0 border-t flex flex-col overflow-hidden"
                >
                  <div
                    style={{ borderColor: theme.border, color: theme.muted }}
                    className="px-3 py-1 border-b text-[10.5px] font-bold flex items-center justify-between"
                  >
                    <span>ASSEMBLED HEX OPCODES (2000H+)</span>
                    <span style={{ color: theme.accent }}>PC = {toHex4(uiSnapshot.pc)}H</span>
                  </div>
                  <div className="flex-1 overflow-y-auto divide-y font-mono text-[11px]" style={{ borderColor: theme.border }}>
                    {compiledInfo.parsedRows
                      .filter((r) => !r.empty && r.bytes)
                      .map((r) => {
                        const isCurrentPc = r.addr === uiSnapshot.pc;
                        const hexBytesStr = r.bytes.map((b) => toHex2(b)).join(' ');
                        return (
                          <div
                            key={r.lineNum}
                            style={{
                              backgroundColor: isCurrentPc ? theme.accentSoft : 'transparent',
                              color: isCurrentPc ? theme.accent : theme.text,
                              borderColor: theme.border
                            }}
                            className={`px-3 py-1 flex items-center justify-between gap-2 ${
                              isCurrentPc ? 'font-bold' : ''
                            }`}
                          >
                            <span className="shrink-0">
                              {toHex4(r.addr)}: <span style={{ color: theme.addrBus }}>{hexBytesStr}</span>
                            </span>
                            <span className="truncate text-right">
                              {r.mnemonic} {r.operands.join(', ')}
                            </span>
                          </div>
                        );
                      })}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* 8 Pre-Loaded Syllabus Lab Programs Selector */
            <div className="flex-1 overflow-y-auto p-2.5 space-y-2">
              <div style={{ color: theme.muted }} className="text-[11px] px-1">
                Select any 8085 lab experiment to load its assembly code, initial RAM data, and
                expected flags:
              </div>
              {SYLLABUS_LABS.map((lab) => {
                const isSelected = lab.id === activeLabId;
                return (
                  <button
                    key={lab.id}
                    type="button"
                    onClick={() => {
                      selectSyllabusLab(lab.id);
                      setLeftTab('editor');
                      setMobileTab('cpu');
                    }}
                    style={{
                      backgroundColor: isSelected ? theme.accentSoft : theme.panelAlt,
                      borderColor: isSelected ? theme.accent : theme.border,
                      color: isSelected ? theme.accent : theme.text
                    }}
                    className="w-full text-left p-2.5 rounded-xl border transition-colors space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold leading-snug">{lab.title}</span>
                      {isSelected && <Check className="w-4 h-4 shrink-0" />}
                    </div>
                    <p style={{ color: theme.muted }} className="text-[11px] line-clamp-2">
                      {lab.aim}
                    </p>
                  </button>
                );
              })}
            </div>
          )}
        </aside>

        {/* ==================================================================
            ZONE 2: CENTER ANIMATED 8085 CPU ARCHITECTURE CANVAS + TRAINER BAR
        ================================================================== */}
        <main
          className={`${
            mobileTab === 'cpu' ? 'flex' : 'hidden'
          } lg:flex flex-1 flex-col min-w-0 min-h-0 overflow-hidden`}
        >
          {/* High-DPI Animated CPU Architecture Canvas */}
          <div ref={canvasWrapRef} className="relative flex-1 min-h-0 overflow-hidden">
            <canvas ref={canvasRef} className="w-full h-full block" />

            {/* Dismissible Classroom Quick-Start Banner */}
            {showQuickBanner && (
              <div
                style={{
                  backgroundColor: theme.panel,
                  borderColor: theme.accent
                }}
                className="absolute top-2.5 left-2.5 right-2.5 sm:right-auto sm:max-w-xl px-3 py-2 rounded-xl border shadow-lg flex items-center justify-between gap-2 text-xs"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <Zap className="w-4 h-4 shrink-0" style={{ color: theme.accent }} />
                  <span className="truncate">
                    Click <strong>STEP</strong> to trace single clock cycles or{' '}
                    <strong>RUN</strong> to watch live <strong>Data/Address Bus</strong> packets
                    flow!
                  </span>
                </div>
                <button
                  type="button"
                  onClick={dismissBanner}
                  style={{ color: theme.muted }}
                  className="p-1 rounded hover:opacity-80 shrink-0"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {/* Clock Speed Slider Floating Pill */}
            <div
              style={{
                backgroundColor: theme.panel,
                borderColor: theme.border
              }}
              className="absolute bottom-2.5 right-2.5 px-2.5 py-1.5 rounded-xl border shadow-md flex items-center gap-2 text-[11px]"
            >
              <Sliders className="w-3.5 h-3.5" style={{ color: theme.accent }} />
              <span style={{ color: theme.muted }} className="hidden sm:inline font-bold">
                Clock Speed:
              </span>
              <input
                type="range"
                min="0.5"
                max="4"
                step="0.5"
                value={execSpeed}
                onChange={(e) => setExecSpeed(parseFloat(e.target.value))}
                className="w-16 sm:w-24 accent-sky-500 cursor-pointer"
              />
              <span
                style={{ color: theme.accent }}
                className="font-mono font-bold w-8 text-right tabular-nums"
              >
                {execSpeed.toFixed(1)}x
              </span>
            </div>

            {/* Bus Color Legend Pill */}
            <div
              style={{
                backgroundColor: theme.panel,
                borderColor: theme.border
              }}
              className="hidden sm:flex absolute bottom-2.5 left-2.5 px-2.5 py-1.5 rounded-xl border shadow-md items-center gap-3 text-[10.5px] font-bold"
            >
              <span className="flex items-center gap-1">
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: theme.dataBus }}
                />
                <span>8-Bit Data Bus</span>
              </span>
              <span className="flex items-center gap-1">
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: theme.addrBus }}
                />
                <span>16-Bit Address Bus</span>
              </span>
              <span className="flex items-center gap-1">
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: theme.ctrlBus }}
                />
                <span>Control (RD̄/WR̄)</span>
              </span>
            </div>
          </div>

          {/* ================================================================
              8085 HARDWARE TRAINER KIT 7-SEGMENT LED DISPLAY BAR
          ================================================================ */}
          <div
            style={{
              backgroundColor: theme.panel,
              borderColor: theme.border
            }}
            className="shrink-0 border-t px-3 py-2 flex flex-wrap items-center justify-between gap-2"
          >
            {/* Glowing 7-Segment Style ADDR [2004] & DATA [80] Readouts */}
            <div className="flex items-center gap-2 sm:gap-3">
              <div
                style={{
                  backgroundColor: '#05070A',
                  borderColor: theme.border
                }}
                className="px-2.5 py-1 rounded-lg border flex items-center gap-2"
              >
                <span className="text-[10px] font-bold text-slate-400">ADDR</span>
                <span className="font-mono font-extrabold text-sm sm:text-base tracking-widest text-amber-400 tabular-nums">
                  [{toHex4(uiSnapshot.lastAddrBus)}]
                </span>
              </div>

              <div
                style={{
                  backgroundColor: '#05070A',
                  borderColor: theme.border
                }}
                className="px-2.5 py-1 rounded-lg border flex items-center gap-2"
              >
                <span className="text-[10px] font-bold text-slate-400">DATA</span>
                <span className="font-mono font-extrabold text-sm sm:text-base tracking-widest text-rose-500 tabular-nums">
                  [{toHex2(uiSnapshot.lastDataBus)}]
                </span>
              </div>

              <div
                style={{
                  backgroundColor: theme.panelAlt,
                  borderColor: theme.border
                }}
                className="hidden md:flex px-2.5 py-1 rounded-lg border items-center gap-2 text-xs font-mono font-bold"
              >
                <span style={{ color: theme.accent }}>{uiSnapshot.lastMnemonic}</span>
                <span style={{ color: theme.muted }}>• {uiSnapshot.tStates} T</span>
              </div>
            </div>

            {/* 5 Glowing Hardware Flag LEDs (S, Z, AC, P, CY) */}
            <div className="flex items-center gap-1.5">
              <span
                style={{ color: theme.muted }}
                className="text-[10.5px] font-bold hidden sm:inline mr-1"
              >
                FLAGS:
              </span>
              {['S', 'Z', 'AC', 'P', 'CY'].map((flagKey) => {
                const isSet = uiSnapshot.flags[flagKey] === 1;
                return (
                  <div
                    key={flagKey}
                    style={{
                      backgroundColor: isSet ? theme.flagOn : theme.panelAlt,
                      borderColor: isSet ? theme.flagOn : theme.border,
                      color: isSet ? '#FFFFFF' : theme.muted
                    }}
                    className="px-2 py-1 rounded-md border text-[11px] font-mono font-extrabold flex items-center gap-1 transition-colors"
                  >
                    <span>{flagKey}</span>
                    <span>={uiSnapshot.flags[flagKey]}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </main>

        {/* ==================================================================
            ZONE 3: RIGHT LIVE REGISTERS, HEX RAM VIEWER & STEP EXPLANATION
        ================================================================== */}
        <aside
          style={{
            backgroundColor: theme.panel,
            borderColor: theme.border
          }}
          className={`${
            mobileTab === 'regs' || mobileTab === 'guide' ? 'flex w-full' : 'hidden'
          } lg:flex lg:w-80 xl:w-96 shrink-0 border-l flex-col overflow-hidden`}
        >
          {/* Right Drawer Header */}
          <div
            style={{
              backgroundColor: theme.panelAlt,
              borderColor: theme.border
            }}
            className="h-10 shrink-0 border-b px-3 flex items-center justify-between text-xs font-bold"
          >
            <div className="flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5" style={{ color: theme.accent }} />
              <span>Registers, RAM &amp; Live CPU Trace</span>
            </div>
            <span
              style={{
                backgroundColor: uiSnapshot.halted ? 'rgba(239,68,68,0.18)' : theme.accentSoft,
                color: uiSnapshot.halted ? '#EF4444' : theme.accent
              }}
              className="px-2 py-0.5 rounded text-[10px] font-bold"
            >
              {uiSnapshot.halted ? 'HALTED' : `LINE ${activeSourceLine || 1}`}
            </span>
          </div>

          <div
            className={`flex-1 overflow-y-auto p-3 space-y-3 ${
              smartboardMode ? 'text-sm' : 'text-xs'
            }`}
          >
            {/* 1. Plain-English "What Just Happened" Live Trace Box */}
            <div
              style={{
                backgroundColor: theme.accentSoft,
                borderColor: theme.accent
              }}
              className={`${
                mobileTab === 'regs' ? 'hidden lg:block' : 'block'
              } p-3 rounded-xl border space-y-1.5`}
            >
              <div className="font-bold flex items-center gap-1.5" style={{ color: theme.accent }}>
                <Zap className="w-3.5 h-3.5" />
                <span>What Just Happened (Live Trace)</span>
              </div>
              <p className="leading-relaxed font-medium">{uiSnapshot.traceText}</p>
            </div>

            {/* 2. Lab Aim & Expected Outcome Card */}
            <div
              style={{
                backgroundColor: theme.panelAlt,
                borderColor: theme.border
              }}
              className={`${
                mobileTab === 'regs' ? 'hidden lg:block' : 'block'
              } p-3 rounded-xl border space-y-1`}
            >
              <div className="font-bold" style={{ color: theme.accent }}>
                {currentLab.title}
              </div>
              <p style={{ color: theme.muted }} className="leading-relaxed text-[11.5px]">
                {currentLab.aim}
              </p>
              <div
                style={{
                  backgroundColor: theme.bg,
                  borderColor: theme.border
                }}
                className="px-2.5 py-1.5 rounded-lg border font-mono text-[11px] font-bold mt-1"
              >
                Expected: <span style={{ color: theme.flagOn }}>{currentLab.expectedSummary}</span>
              </div>
            </div>

            {/* 3. Live 8-Bit & 16-Bit Registers Table */}
            <div
              style={{
                backgroundColor: theme.panelAlt,
                borderColor: theme.border
              }}
              className={`${
                mobileTab === 'guide' ? 'hidden lg:block' : 'block'
              } rounded-xl border overflow-hidden`}
            >
              <div
                style={{ borderColor: theme.border }}
                className="px-3 py-1.5 border-b font-bold flex items-center justify-between"
              >
                <span>CPU Registers (Hex / Bin)</span>
                <span style={{ color: theme.muted }} className="text-[10.5px] font-mono">
                  PC:{toHex4(uiSnapshot.pc)}H • SP:{toHex4(uiSnapshot.sp)}H
                </span>
              </div>

              <div className="p-2 grid grid-cols-2 gap-1.5 font-mono">
                {[
                  {
                    name: 'A (Accumulator)',
                    hex: `${toHex2(uiSnapshot.regs.A)}H`,
                    extra: uiSnapshot.regs.A.toString(2).padStart(8, '0'),
                    highlight: true
                  },
                  {
                    name: 'HL Pointer',
                    hex: `${toHex2(uiSnapshot.regs.H)}${toHex2(uiSnapshot.regs.L)}H`,
                    extra: `H=${toHex2(uiSnapshot.regs.H)} L=${toHex2(uiSnapshot.regs.L)}`,
                    highlight: false
                  },
                  {
                    name: 'BC Pair',
                    hex: `${toHex2(uiSnapshot.regs.B)}${toHex2(uiSnapshot.regs.C)}H`,
                    extra: `B=${toHex2(uiSnapshot.regs.B)} C=${toHex2(uiSnapshot.regs.C)}`,
                    highlight: false
                  },
                  {
                    name: 'DE Pair',
                    hex: `${toHex2(uiSnapshot.regs.D)}${toHex2(uiSnapshot.regs.E)}H`,
                    extra: `D=${toHex2(uiSnapshot.regs.D)} E=${toHex2(uiSnapshot.regs.E)}`,
                    highlight: false
                  }
                ].map((item) => (
                  <div
                    key={item.name}
                    style={{
                      backgroundColor: item.highlight ? theme.accentSoft : theme.bg,
                      borderColor: item.highlight ? theme.accent : theme.border
                    }}
                    className="p-2 rounded-lg border"
                  >
                    <div style={{ color: theme.muted }} className="text-[10px] font-sans font-bold">
                      {item.name}
                    </div>
                    <div
                      style={{ color: item.highlight ? theme.accent : theme.text }}
                      className="text-sm font-extrabold"
                    >
                      {item.hex}
                    </div>
                    <div style={{ color: theme.muted }} className="text-[10px]">
                      {item.extra}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 4. Interactive Hex Memory Viewer (2000H–206FH) */}
            <div
              style={{
                backgroundColor: theme.panelAlt,
                borderColor: theme.border
              }}
              className={`${
                mobileTab === 'guide' ? 'hidden lg:block' : 'block'
              } rounded-xl border overflow-hidden`}
            >
              <div
                style={{ borderColor: theme.border }}
                className="px-3 py-1.5 border-b font-bold flex items-center justify-between"
              >
                <span>Hex RAM Viewer (2000H–206FH)</span>
                <span style={{ color: theme.addrBus }} className="text-[10px]">
                  Data RAM Highlighted
                </span>
              </div>

              <div className="p-2 max-h-56 overflow-y-auto font-mono text-[11px] space-y-1">
                {Array.from({ length: 14 }, (_, rowIdx) => {
                  const baseAddr = 0x2000 + rowIdx * 8;
                  const rowCells = uiSnapshot.memSlice.slice(rowIdx * 8, rowIdx * 8 + 8);
                  if (rowCells.length === 0) return null;
                  return (
                    <div key={baseAddr} className="flex items-center justify-between gap-1">
                      <span style={{ color: theme.muted }} className="font-bold shrink-0">
                        {toHex4(baseAddr)}:
                      </span>
                      <div className="grid grid-cols-8 gap-0.5 flex-1 text-center">
                        {rowCells.map((cell) => (
                          <span
                            key={cell.addr}
                            title={`Address ${toHex4(cell.addr)}H = ${toHex2(cell.val)}H`}
                            style={{
                              backgroundColor: cell.isPc
                                ? theme.accent
                                : cell.isModified
                                  ? 'rgba(245, 158, 11, 0.22)'
                                  : theme.bg,
                              color: cell.isPc
                                ? theme.isLight
                                  ? '#FFFFFF'
                                  : theme.bg
                                : cell.isModified
                                  ? theme.addrBus
                                  : theme.text
                            }}
                            className="py-0.5 rounded-xs font-bold"
                          >
                            {toHex2(cell.val)}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* ====================================================================
          BUILT-IN "? INSTRUCTIONS / LAB GUIDE" MODAL
      ==================================================================== */}
      {instructionsOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5">
          <div
            style={{
              backgroundColor: theme.panel,
              borderColor: theme.border
            }}
            className="w-full max-w-2xl max-h-[88dvh] rounded-2xl border shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Modal Header */}
            <div
              style={{
                backgroundColor: theme.panelAlt,
                borderColor: theme.border
              }}
              className="px-4 py-3 border-b flex items-center justify-between shrink-0"
            >
              <div className="flex items-center gap-2">
                <HelpCircle className="w-5 h-5" style={{ color: theme.accent }} />
                <span className="text-sm sm:text-base font-bold">
                  MicroCore 8085 — Student &amp; Teacher Lab Manual
                </span>
              </div>
              <button
                type="button"
                onClick={() => setInstructionsOpen(false)}
                style={{
                  backgroundColor: theme.panel,
                  borderColor: theme.border,
                  color: theme.text
                }}
                className="p-1.5 rounded-lg border"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3 text-xs sm:text-sm leading-relaxed">
              {[
                {
                  title: '1. Select a Pre-Loaded Syllabus Lab Program (Labs 01 to 08)',
                  body: 'Click "Syllabus Labs (8)" in the left panel (or tap "2. Assembly & Labs" on mobile) to load any of the 8 standard microprocessor experiments—including 8-bit Addition/Subtraction, Repeated Addition Multiplication, Array Largest Number, Block Memory Copy, 1’s/2’s Complement, Bit Counting, and Fibonacci Series.'
                },
                {
                  title: '2. Edit 8085 Assembly Code & Click ASSEMBLE',
                  body: 'Modify any mnemonic, register, hex literal (e.g., 9BH, 2050H), or label (LOOP:) directly in the editor and click ASSEMBLE (or Assemble & Load) to compile machine opcodes into RAM starting at 2000H.'
                },
                {
                  title: '3. Use STEP vs. RUN to Observe CPU Execution',
                  body: 'Press STEP in the top bar to execute one instruction cycle at a time and read the plain-English "What Just Happened" explanation. Press RUN to animate continuous execution at adjustable clock speeds (0.5x to 4.0x).'
                },
                {
                  title: '4. Read Animated CPU Buses, Trainer LEDs & Hex RAM',
                  body: 'Watch glowing cyan 8-bit Data Bus packets, amber 16-bit Address Bus packets, and violet Control Signals move between Accumulator A, ALU, Register Array (B–L), Program Counter (PC), and RAM. Check the bottom Trainer Kit LED bar for ADDR [2004], DATA [80], and live Flags (S, Z, AC, P, CY).'
                },
                {
                  title: '5. Classroom Smartboard & Projector Mode',
                  body: 'Click "Smartboard Mode" in the top header to enlarge bus labels, register hex values, and assembly fonts, and select the white swatch for "Classroom Whiteboard Light" high-contrast projection.'
                }
              ].map((step) => (
                <div
                  key={step.title}
                  style={{
                    backgroundColor: theme.panelAlt,
                    borderColor: theme.border
                  }}
                  className="p-3.5 rounded-xl border space-y-1"
                >
                  <div className="font-bold flex items-center gap-1.5" style={{ color: theme.accent }}>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                    <span>{step.title}</span>
                  </div>
                  <p style={{ color: theme.muted }}>{step.body}</p>
                </div>
              ))}
            </div>

            {/* Modal Footer */}
            <div
              style={{
                backgroundColor: theme.panelAlt,
                borderColor: theme.border
              }}
              className="px-4 py-3 border-t flex items-center justify-between shrink-0"
            >
              <div style={{ color: theme.muted }} className="text-xs flex items-center gap-1.5">
                <Smartphone className="w-3.5 h-3.5" />
                <span>Responsive across Phones, Laptops &amp; Classroom Smartboards</span>
              </div>
              <button
                type="button"
                onClick={() => setInstructionsOpen(false)}
                style={{
                  backgroundColor: theme.accent,
                  color: theme.isLight ? '#FFFFFF' : theme.bg
                }}
                className="px-4 py-2 rounded-lg text-xs font-bold"
              >
                Start 8085 Lab
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}