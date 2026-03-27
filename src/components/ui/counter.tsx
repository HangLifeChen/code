import { useEffect } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';
import { cn } from '@/utils';

export const Counter = ({ value, height = 24, className }: any) => {
  const match = value.toString().match(/^([\d.]+)([a-zA-Z]*)$/);
  const [, count = 0, text] = match || [];
  const [intPart, decPart] = Number(count).toFixed(2).split('.');
  const intPlaces = getPlacesArray(Number(intPart));

  return (
    <div
      className={cn('text-[16px] flex overflow-hidden font-bold', className)}
      style={{ lineHeight: `${height}px` }}
    >
      {intPlaces.map(item => (
        <Digit key={`int-${item}`} place={item} value={Number(intPart)} height={height} />
      ))}

      {!!Number(decPart) && (
        <>
          <span>.</span>
          {[10, 1].map(item => (
            <Digit key={`dec-${item}`} place={item} value={Number(decPart)} height={height} />
          ))}
        </>
      )}

      {text}
    </div>
  );
};

function getPlacesArray(num: number): number[] {
  const length = num.toString().length;
  return Array.from({ length }, (_, index) => Math.pow(10, length - index - 1));
}

function CounterNumber({ mv, number, height }) {
  let y = useTransform(mv, (latest: number) => {
    let placeValue = latest % 10;
    let offset = (10 + number - placeValue) % 10;
    let memo = offset * height;
    if (offset > 5) {
      memo -= 10 * height;
    }
    return memo;
  });

  const style = {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  } as const;

  return <motion.span style={{ ...style, y }}>{number}</motion.span>;
}

function Digit({ place, value, height }) {
  let valueRoundedToPlace = Math.floor(value / place);
  let animatedValue = useSpring(valueRoundedToPlace);

  useEffect(() => {
    animatedValue.set(valueRoundedToPlace);
  }, [animatedValue, valueRoundedToPlace]);

  const defaultStyle = {
    height,
    position: 'relative',
    width: '0.9ch',
  } as const;

  return (
    <div style={{ ...defaultStyle }}>
      {Array.from({ length: 10 }, (_, i) => (
        <CounterNumber key={i} mv={animatedValue} number={i} height={height} />
      ))}
    </div>
  );
}
