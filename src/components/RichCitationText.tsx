import React from 'react';
import { TextSegment } from '../types/apa';

interface RichCitationTextProps {
  segments: TextSegment[];
  className?: string;
}

export const RichCitationText: React.FC<RichCitationTextProps> = ({ segments, className = '' }) => {
  return (
    <span className={className}>
      {segments.map((seg, idx) => {
        if (seg.italic) {
          return (
            <em key={idx} className="italic font-normal">
              {seg.text}
            </em>
          );
        }
        return <React.Fragment key={idx}>{seg.text}</React.Fragment>;
      })}
    </span>
  );
};
