import { FC, HTMLAttributes, useEffect, useState } from 'react';

interface IconProps extends HTMLAttributes<HTMLSpanElement> {
  name: 'microphone' | 'arrow-right' | 'message';
  size?: number;
}

export const Icon: FC<IconProps> = ({ name, size = 20, className = '', ...props }) => {
  const [SvgContent, setSvgContent] = useState<string>('');

  useEffect(() => {
    const loadSvg = async () => {
      try {
        const svgModule = await import(`../../assets/icons/${name}.svg?raw`);
        setSvgContent(svgModule.default);
      } catch (error) {
        console.error(`Failed to load icon: ${name}`, error);
      }
    };

    void loadSvg();
  }, [name]);

  return (
    <span
      className={`inline-flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
      dangerouslySetInnerHTML={{ __html: SvgContent }}
      {...props}
    />
  );
};
