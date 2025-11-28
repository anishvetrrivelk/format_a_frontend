import React from 'react';

interface AnimatedNavButtonsProps {
  buttons: Array<{
    label: string;
    onClick: () => void;
    active?: boolean;
  }>;
}

const AnimatedNavButtons: React.FC<AnimatedNavButtonsProps> = ({ buttons }) => {
  return (
    <>
      <style>{`
        .animated-nav-wrapper .outline {
          position: absolute;
          inset: 0;
          pointer-events: none;
        }

        .animated-nav-wrapper .rect {
          stroke-dashoffset: 5;
          stroke-dasharray: 0 0 10 40 10 40;
          transition: 0.5s;
          stroke: #9333ea;
        }

        .animated-nav-wrapper .nav {
          position: relative;
          width: 400px;
          height: 60px;
        }

        .animated-nav-wrapper .container:hover .outline .rect {
          transition: 999999s;
          stroke-dashoffset: 1;
          stroke-dasharray: 0;
        }

        .animated-nav-wrapper .container {
          position: absolute;
          inset: 0;
          background: rgba(147, 51, 234, 0.1);
          backdrop-filter: blur(10px);
          display: flex;
          flex-direction: row;
          justify-content: space-around;
          align-items: center;
          padding: 0.5em;
          border-radius: 12px;
        }

        .animated-nav-wrapper .btn {
          padding: 0.5em 1.5em;
          color: #6b21a8;
          cursor: pointer;
          transition: 0.1s;
          font-weight: 600;
          border-radius: 8px;
        }

        .animated-nav-wrapper .btn:hover {
          background: rgba(255, 255, 255, 0.3);
        }

        .animated-nav-wrapper .btn.active {
          background: rgba(147, 51, 234, 0.2);
          color: #7c3aed;
        }

        .animated-nav-wrapper .btn:nth-child(1):hover ~ svg .rect {
          stroke-dashoffset: 0;
          stroke-dasharray: 0 2 8 73.3 8 10.7;
        }

        .animated-nav-wrapper .btn:nth-child(2):hover ~ svg .rect {
          stroke-dashoffset: 0;
          stroke-dasharray: 0 12.6 9.5 49.3 9.5 31.6;
        }

        .animated-nav-wrapper .btn:nth-child(3):hover ~ svg .rect {
          stroke-dashoffset: 0;
          stroke-dasharray: 0 24.5 8.5 27.5 8.5 55.5;
        }

        .animated-nav-wrapper .btn:nth-child(4):hover ~ svg .rect {
          stroke-dashoffset: 0;
          stroke-dasharray: 0 34.7 6.9 10.2 6.9 76;
        }

        .animated-nav-wrapper .btn:hover ~ .outline .rect {
          stroke-dashoffset: 0;
          stroke-dasharray: 0 0 10 40 10 40;
          transition: 0.5s !important;
        }
      `}</style>
      <div className="animated-nav-wrapper">
        <div className="nav">
          <div className="container">
            {buttons.map((button, index) => (
              <div
                key={index}
                className={`btn ${button.active ? 'active' : ''}`}
                onClick={button.onClick}
              >
                {button.label}
              </div>
            ))}
            <svg
              className="outline"
              overflow="visible"
              width={400}
              height={60}
              viewBox="0 0 400 60"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect
                className="rect"
                pathLength={100}
                x={0}
                y={0}
                width={400}
                height={60}
                fill="transparent"
                strokeWidth={5}
              />
            </svg>
          </div>
        </div>
      </div>
    </>
  );
};

export default AnimatedNavButtons;
