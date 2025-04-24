
'use client';

import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const Calculator = () => {
  const [displayValue, setDisplayValue] = useState('0');
  const [expression, setExpression] = useState('');

  const handleNumberClick = (number: string) => {
    if (displayValue === '0') {
      setDisplayValue(number);
      setExpression(number)
    } else {
      setDisplayValue(displayValue + number);
      setExpression(expression + number)
    }
  };

  const handleOperatorClick = (operator: string) => {
    setDisplayValue(displayValue + operator);
    setExpression(expression + operator)
  };

  const handleClearClick = () => {
    setDisplayValue('0');
    setExpression('')
  };

  const handleEqualsClick = () => {
    try {
      // eslint-disable-next-line no-eval
      const result = eval(expression);
      setDisplayValue(String(result));
      setExpression(String(result))
    } catch (error) {
      setDisplayValue('Error');
      setExpression('')
    }
  };

  const inputStyle = 'text-2xl font-bold text-right p-4 border-2 rounded-md bg-secondary text-foreground h-16 w-full'
  const buttonStyle = 'p-5 m-1 rounded-md text-xl font-semibold shadow-md w-20 h-20 flex items-center justify-center'

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background p-4">
      <h1 className="mb-8 text-3xl font-bold text-primary">SimpleCalc</h1>
      <div className="w-full max-w-md rounded-xl shadow-2xl bg-card">
        <Input
          type="text"
          readOnly
          value={displayValue}
          className={cn(inputStyle)}
        />

        <div className="grid grid-cols-4 p-4">
          <Button onClick={handleClearClick} className={cn(buttonStyle, 'bg-muted text-destructive')}>
            Clear
          </Button>
          <Button onClick={() => handleOperatorClick('/')} className={cn(buttonStyle, 'bg-muted text-primary')}>
            /
          </Button>
          <Button onClick={() => handleOperatorClick('*')} className={cn(buttonStyle, 'bg-muted text-primary')}>
            *
          </Button>
          <Button onClick={() => handleOperatorClick('-')} className={cn(buttonStyle, 'bg-muted text-primary')}>
            -
          </Button>

          <Button onClick={() => handleNumberClick('7')} className={cn(buttonStyle, 'bg-secondary text-foreground')}>
            7
          </Button>
          <Button onClick={() => handleNumberClick('8')} className={cn(buttonStyle, 'bg-secondary text-foreground')}>
            8
          </Button>
          <Button onClick={() => handleNumberClick('9')} className={cn(buttonStyle, 'bg-secondary text-foreground')}>
            9
          </Button>
          <Button onClick={() => handleOperatorClick('+')} className={cn(buttonStyle, 'bg-muted text-primary')}>
            +
          </Button>

          <Button onClick={() => handleNumberClick('4')} className={cn(buttonStyle, 'bg-secondary text-foreground')}>
            4
          </Button>
          <Button onClick={() => handleNumberClick('5')} className={cn(buttonStyle, 'bg-secondary text-foreground')}>
            5
          </Button>
          <Button onClick={() => handleNumberClick('6')} className={cn(buttonStyle, 'bg-secondary text-foreground')}>
            6
          </Button>

          <Button onClick={() => handleNumberClick('1')} className={cn(buttonStyle, 'bg-secondary text-foreground')}>
            1
          </Button>
          <Button onClick={() => handleNumberClick('2')} className={cn(buttonStyle, 'bg-secondary text-foreground')}>
            2
          </Button>
          <Button onClick={() => handleNumberClick('3')} className={cn(buttonStyle, 'bg-secondary text-foreground')}>
            3
          </Button>
          <Button onClick={handleEqualsClick} className={cn(buttonStyle, 'bg-primary text-primary-foreground')}>
            =
          </Button>
          <Button onClick={() => handleNumberClick('0')} className={cn(buttonStyle, 'bg-secondary text-foreground')}>
            0
          </Button>
          <Button onClick={() => handleNumberClick('.')} className={cn(buttonStyle, 'bg-secondary text-foreground')}>
            .
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Calculator;
