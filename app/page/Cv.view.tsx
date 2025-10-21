import React from 'react';
import AnimatedContent from '~/components/AnimatedContent';
import TextType from '~/components/TextType';
import CvContent from '~/components/layouts/CvContent';

const CvView: React.FC = () => {
  return (
    <div className="space-y-8">
      <AnimatedContent distance={50} direction="vertical" duration={0.8}>
        <div className="text-center space-y-4">
          <TextType
            text="Curriculum Vitae"
            className="text-4xl font-bold text-white"
            typingSpeed={100}
            loop={false}
            showCursor={false}
          />
          <p className="text-slate-400 text-lg">
            My professional background and experience
          </p>
        </div>
      </AnimatedContent>

      <AnimatedContent distance={40} direction="vertical" delay={0.5}>
        <CvContent />
      </AnimatedContent>
    </div>
  );
};

export default CvView;
