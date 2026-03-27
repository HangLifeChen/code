'use client';
import { memo, useState, useEffect } from 'react';
import { type SpinnerProps } from '@heroui/react';
import { FileManage } from '@/utils';

export interface ImgProps {
  src?: string;
  spinnerProps?: SpinnerProps;
  [key: string]: any;
  isAws?: boolean;
}
export const Img = memo((props: ImgProps) => {
  const { src, spinnerProps, isAws = true, ...otherProps } = props;
  const [imgUrl, setImgUrl] = useState<string>();
  const getImgUrl = async () => {
    if (!src) return;
    const filePath = isAws ? await FileManage.getFilePath(src, "aws") : await FileManage.getFilePath(src);
    setImgUrl(filePath);
    const img = new Image();
    img.src = filePath;
    img.onerror = () => {
      setImgUrl(src);
    };
  };
  useEffect(() => {
    getImgUrl();
  }, [src]);
  return imgUrl ? <img {...otherProps} src={imgUrl} /> : null;
});
