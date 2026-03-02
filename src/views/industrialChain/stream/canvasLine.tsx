import React, { useEffect, useRef } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '@/store'; // 假设有一个根状态定义
import { IIndustryChainItem } from '@/model';
import { YXDialogProp } from '@/xhcy-common';

interface CanvasLineProps {
  canvasId: string;
  leftNum?: number;
  rightNum?: number;
}

const CanvasLine: React.FC<CanvasLineProps> = ({ canvasId, leftNum = 0, rightNum = 0 }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const companyId = useSelector((state: RootState) => state.companyId);
  const buttonList = useSelector((state: RootState) => state.buttonList);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      const context = canvas.getContext('2d');
      if (context) {
        const itemWidth = 120;
        const itemHeight = 28;
        const itemSpace = 5;
        const midWidth = 260;

        canvas.height = Math.max(leftNum, rightNum) * 33; // 动态设置高度

        for (let i = 0; i < leftNum; i++) {
          createLine('left', i);
        }
        for (let i = 0; i < rightNum; i++) {
          createLine('right', i);
        }

        function createLine(type: 'left' | 'right', index: number) {
          const mid = type === 'left' ? (midWidth - itemWidth) / 2 : (midWidth - itemWidth) / 2 + itemWidth;
          context.beginPath();
          if (type === 'left') {
            context.moveTo(mid, itemHeight / 2);
            context.lineTo(0, (itemHeight + (index > 0 ? itemSpace : 0)) * (index + 1) - (index > 0 ? itemHeight / 2 + itemSpace : itemHeight / 2));
          } else {
            context.moveTo(mid, itemHeight / 2);
            context.lineTo(midWidth, (itemHeight + (index > 0 ? itemSpace : 0)) * (index + 1) - (index > 0 ? itemHeight / 2 + itemSpace : itemHeight / 2));
          }
          context.strokeStyle = '#a2defa';
          context.stroke();
        }
      }
    }
  }, [canvasId, leftNum, rightNum]);

  return (
    <div style={{
      position: 'absolute',
      left: 0,
      right: 0,
      top: 0,
      bottom: 0
    }}>
      <canvas ref={canvasRef} id={canvasId} width={260} height={272}></canvas>
    </div>
  );
};

export default CanvasLine;