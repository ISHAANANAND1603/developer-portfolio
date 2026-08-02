import React from 'react';

interface TechLogoProps {
  name: string;
  className?: string;
}

export const TechLogo: React.FC<TechLogoProps> = ({ name, className = "w-6 h-6" }) => {
  const normalized = name.toLowerCase();

  // C / C++
  if (normalized.includes('c++') || normalized.includes('c / c++') || normalized.includes('c/c++')) {
    return (
      <svg className={className} viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M117.5 33.5L65.5 3.5C64.6 3 63.4 3 62.5 3.5L10.5 33.5C9.6 34 9 35 9 36.1V96.1C9 97.2 9.6 98.2 10.5 98.7L62.5 128.7C63 129 63.5 129.1 64 129.1C64.5 129.1 65 129 65.5 128.7L117.5 98.7C118.4 98.2 119 97.2 119 96.1V36.1C119 35 118.4 34 117.5 33.5Z" fill="#00599C"/>
        <path d="M64 121.5L18 95V37L64 10.5L110 37V95L64 121.5Z" fill="#004482"/>
        <path d="M46.1 48.5C40.6 48.5 36.8 52.8 36.8 59.8C36.8 66.8 40.6 71.1 46.1 71.1C49.8 71.1 52.8 69.1 54.3 66.1L60.5 69.1C57.9 74.3 52.5 77.5 46.1 77.5C36.5 77.5 30 70.3 30 59.8C30 49.3 36.5 42.1 46.1 42.1C52.5 42.1 57.9 45.3 60.5 50.5L54.3 53.5C52.8 50.5 49.8 48.5 46.1 48.5ZM72 53.5H77V46.5H83V53.5H90V59.5H83V66.5H77V59.5H72V53.5ZM92 53.5H97V46.5H103V53.5H110V59.5H103V66.5H97V59.5H92V53.5Z" fill="white"/>
      </svg>
    );
  }

  // Python
  if (normalized.includes('python')) {
    return (
      <svg className={className} viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M63.1 3C34.2 3 35.8 15.5 35.8 15.5L35.9 28.5H64V32.4H24.3C11.8 32.4 3 40.2 3 53.5C3 66.8 10.2 74 22.8 74H30.5V63.1C30.5 49.2 41.5 38.3 55.4 38.3H79.5V23.6C79.5 9.1 69.9 3 63.1 3ZM48.6 11.2C51.6 11.2 54 13.6 54 16.6C54 19.6 51.6 22 48.6 22C45.6 22 43.2 19.6 43.2 16.6C43.2 13.6 45.6 11.2 48.6 11.2Z" fill="#3776AB"/>
        <path d="M64.9 125C93.8 125 92.2 112.5 92.2 112.5L92.1 99.5H64V95.6H103.7C116.2 95.6 125 87.8 125 74.5C125 61.2 117.8 54 105.2 54H97.5V64.9C97.5 78.8 86.5 89.7 72.6 89.7H48.5V104.4C48.5 118.9 58.1 125 64.9 125ZM79.4 116.8C76.4 116.8 74 114.4 74 111.4C74 108.4 76.4 106 79.4 106C82.4 106 84.8 108.4 84.8 111.4C84.8 114.4 82.4 116.8 79.4 116.8Z" fill="#FFE873"/>
      </svg>
    );
  }

  // JavaScript
  if (normalized.includes('javascript') || normalized === 'js') {
    return (
      <svg className={className} viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="128" height="128" rx="16" fill="#F7DF1E"/>
        <path d="M67 101.8C70 106.8 75.3 110.1 82.7 110.1C91 110.1 96.3 105.9 96.3 98.7C96.3 84 76 82.3 76 68.3C76 61.3 81.7 56 91.3 56C97.7 56 103 58.7 106.3 64.3L95.7 71C93.7 67.7 90.3 66.3 86.3 66.3C82.3 66.3 79.3 68.7 79.3 72.3C79.3 85.3 99.7 86 99.7 101C99.7 112.7 90.3 118 78 118C68.3 118 61 113.3 56.7 104L67 101.8ZM33.3 101.3C36 106 40 109 46.3 109C52 109 56.7 106.3 56.7 97.3V57H68V98C68 113.7 58.7 118 45.3 118C34.7 118 28 112 23 102.3L33.3 101.3Z" fill="#000000"/>
      </svg>
    );
  }

  // TypeScript
  if (normalized.includes('typescript') || normalized === 'ts') {
    return (
      <svg className={className} viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="128" height="128" rx="16" fill="#3178C6"/>
        <path d="M72 101.8C75 106.8 80.3 110.1 87.7 110.1C96 110.1 101.3 105.9 101.3 98.7C101.3 84 81 82.3 81 68.3C81 61.3 86.7 56 96.3 56C102.7 56 108 58.7 111.3 64.3L100.7 71C98.7 67.7 95.3 66.3 91.3 66.3C87.3 66.3 84.3 68.7 84.3 72.3C84.3 85.3 104.7 86 104.7 101C104.7 112.7 95.3 118 83 118C73.3 118 66 113.3 61.7 104L72 101.8ZM21 66.3H38.5V117H49.5V66.3H67V56.3H21V66.3Z" fill="#FFFFFF"/>
      </svg>
    );
  }

  // React.js
  if (normalized.includes('react')) {
    return (
      <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="10" fill="#61DAFB"/>
        <g stroke="#61DAFB" strokeWidth="4.5" fill="none">
          <ellipse cx="50" cy="50" rx="42" ry="16" />
          <ellipse cx="50" cy="50" rx="42" ry="16" transform="rotate(60 50 50)" />
          <ellipse cx="50" cy="50" rx="42" ry="16" transform="rotate(120 50 50)" />
        </g>
      </svg>
    );
  }

  // Tailwind CSS
  if (normalized.includes('tailwind')) {
    return (
      <svg className={className} viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M32 32C42.7 32 49.3 37.3 52 48C46.7 48 42.7 45.3 40 40C36 32 32 32 32 32ZM32 64C42.7 64 49.3 69.3 52 80C46.7 80 42.7 77.3 40 72C36 64 32 64 32 64Z" fill="#06B6D4"/>
        <path d="M64 48C74.7 48 81.3 53.3 84 64C78.7 64 74.7 61.3 72 56C68 48 64 48 64 48ZM64 80C74.7 80 81.3 85.3 84 96C78.7 96 74.7 93.3 72 88C68 80 64 80 64 80Z" fill="#06B6D4"/>
      </svg>
    );
  }

  // Node.js & Express.js
  if (normalized.includes('node') || normalized.includes('express')) {
    return (
      <svg className={className} viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M64 8L112 36V92L64 120L16 92V36L64 8Z" fill="#339933"/>
        <path d="M64 22L98 42V84L64 104L30 84V42L64 22Z" fill="#215732"/>
        <path d="M64 38C52 38 44 46 44 58C44 70 52 78 64 78C76 78 84 70 84 58C84 46 76 38 64 38ZM64 68C58 68 54 64 54 58C54 52 58 48 64 48C70 48 74 52 74 58C74 64 70 68 64 68Z" fill="#FFFFFF"/>
      </svg>
    );
  }

  // MongoDB
  if (normalized.includes('mongo')) {
    return (
      <svg className={className} viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M63.7 8C63.7 8 36 43.1 36 71.5C36 86.8 48.4 99.2 63.7 99.2C79 99.2 91.4 86.8 91.4 71.5C91.4 43.1 63.7 8 63.7 8Z" fill="#47A248"/>
        <path d="M63.7 8V99.2C79 99.2 91.4 86.8 91.4 71.5C91.4 43.1 63.7 8 63.7 8Z" fill="#499D4A"/>
        <path d="M63.7 99.2V120" stroke="#3F3E3E" strokeWidth="4" strokeLinecap="round"/>
      </svg>
    );
  }

  // HTML5 & CSS3
  if (normalized.includes('html') || normalized.includes('css')) {
    return (
      <svg className={className} viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M19 11L28 113L64 123L100 113L109 11H19Z" fill="#E34F26"/>
        <path d="M64 113L92 105L99 20H64V113Z" fill="#EF652A"/>
        <path d="M64 44H41L42 56H64V44ZM64 77H43L44 88L64 93.5V81.5L53.5 78.5L53 71H64V77Z" fill="#FFFFFF"/>
        <path d="M64 44H87L88 32H64V44ZM64 77V65H76L75 77.5L64 81V93.5L85 87.5L87 56H64V77Z" fill="#ECECEC"/>
      </svg>
    );
  }

  // Chart.js / Visualization
  if (normalized.includes('chart') || normalized.includes('visualization')) {
    return (
      <svg className={className} viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="64" cy="64" r="50" fill="#FF6384" />
        <path d="M64 24A40 40 0 1 0 104 64H64V24Z" fill="#FFFFFF"/>
        <path d="M64 34A30 30 0 1 0 94 64H64V34Z" fill="#36A2EB"/>
      </svg>
    );
  }

  // REST APIs
  if (normalized.includes('api') || normalized.includes('rest')) {
    return (
      <svg className={className} viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="128" height="128" rx="20" fill="#FF3E00" />
        <path d="M30 64L50 44V84L30 64ZM98 64L78 44V84L98 64ZM48 64H80" stroke="white" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    );
  }

  // LeetCode
  if (normalized.includes('leetcode')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="#FFA116" xmlns="http://www.w3.org/2000/svg">
        <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392a1.38 1.38 0 0 0-.011-1.95 1.38 1.38 0 0 0-1.951.011l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-4.276-4.193a3.178 3.178 0 0 1-.681-.973 3.07 3.07 0 0 1-.188-.548 3.003 3.003 0 0 1-.033-1.266 3.08 3.08 0 0 1 .65-1.134l3.855-4.127 5.406-5.787A1.378 1.378 0 0 0 13.483 0zm2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382h5.289a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382h-5.289zm-1.808-4.282a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382h8.886a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382h-8.886z"/>
      </svg>
    );
  }

  // Security / Auth / OTP
  if (normalized.includes('auth') || normalized.includes('security') || normalized.includes('otp')) {
    return (
      <svg className={className} viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="128" height="128" rx="20" fill="#10B981"/>
        <path d="M64 24L34 40V68C34 90 47 108 64 116C81 108 94 90 94 68V40L64 24Z" fill="white"/>
        <path d="M64 52V76M52 64H76" stroke="#10B981" strokeWidth="8" strokeLinecap="round"/>
      </svg>
    );
  }

  // Default Fallback Icon
  return (
    <svg className={className} viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="128" height="128" rx="20" fill="#2563EB"/>
      <path d="M40 48L24 64L40 80M88 48L104 64L88 80M72 36L56 92" stroke="white" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
};
