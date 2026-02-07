import React from 'react';
import HeroSection from '../components/HeroSection';
import StorySection from '../components/StorySection';
import SplitExperience from '../components/SplitExperience';
import SocialProof from '../components/SocialProof';
import FooterCTA from '../components/FooterCTA';

const Home = ({ onJoinClick }) => {
    return (
        <>
            <HeroSection onJoinClick={onJoinClick} />
            <StorySection />
            <SplitExperience onJoinClick={onJoinClick} />
            {/* <SocialProof /> */}
            <FooterCTA onJoinClick={onJoinClick} />
        </>
    );
};

export default Home;
