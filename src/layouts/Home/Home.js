// import gamestackTexture2Large from 'assets/gamestack-list-large.jpg';
import gamestackTexture2Placeholder from 'assets/gamestack-list-placeholder.jpg';
// import gamestackTexture2 from 'assets/gamestack-list.jpg';
// import gamestackTextureLarge from 'assets/gamestack-login-large.jpg';
import gamestackTexturePlaceholder from 'assets/gamestack-login-placeholder.jpg';
// import gamestackTexture from 'assets/gamestack-login.jpg';
// import sliceTextureLarge from 'assets/slice-app-large.jpg';
import sliceTexturePlaceholder from 'assets/slice-app-placeholder.jpg';
// import sliceTexture from 'assets/slice-app.jpg';
// import sprTextureLarge from 'assets/spr-lesson-builder-dark-large.jpg';
import nexus1 from 'assets/nexus3.png';
import nexus2 from 'assets/nexus2.png';
import Ideate1 from 'assets/Ideate1.png';
import Ideate2 from 'assets/ideate2.png';
import edition1 from 'assets/edition1.png';
import edition2 from 'assets/edition2.png';
import sprTexturePlaceholder from 'assets/spr-lesson-builder-dark-placeholder.jpg';
// import sprTexture from 'assets/spr-lesson-builder-dark.jpg';
import { Footer } from 'components/Footer';
import { Meta } from 'components/Meta';
import { Intro } from 'layouts/Home/Intro';
import { Profile } from 'layouts/Home/Profile';
import { ProjectSummary } from 'layouts/Home/ProjectSummary';
import { useEffect, useRef, useState } from 'react';
import styles from './Home.module.css';

const disciplines = [
  'Designer',
  'Researcher',
  'Animator',
  'Illustrator',
  'Blogger',
  'Writer',
];

export const Home = () => {
  const [visibleSections, setVisibleSections] = useState([]);
  const [scrollIndicatorHidden, setScrollIndicatorHidden] = useState(false);
  const intro = useRef();
  const projectOne = useRef();
  const projectTwo = useRef();
  const projectThree = useRef();
  const details = useRef();

  useEffect(() => {
    const sections = [intro, projectOne, projectTwo, projectThree, details];

    const sectionObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const section = entry.target;
            observer.unobserve(section);
            if (visibleSections.includes(section)) return;
            setVisibleSections(prevSections => [...prevSections, section]);
          }
        });
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.1 }
    );

    const indicatorObserver = new IntersectionObserver(
      ([entry]) => {
        setScrollIndicatorHidden(!entry.isIntersecting);
      },
      { rootMargin: '-100% 0px 0px 0px' }
    );

    sections.forEach(section => {
      sectionObserver.observe(section.current);
    });

    indicatorObserver.observe(intro.current);

    return () => {
      sectionObserver.disconnect();
      indicatorObserver.disconnect();
    };
  }, [visibleSections]);

  return (
    <div className={styles.home}>
      <Meta
        title="Creative Developer"
        description="Portfolio of SAISAKTHI, Creative Developer and CSE Student"
      />
      <Intro
        id="intro"
        sectionRef={intro}
        disciplines={disciplines}
        scrollIndicatorHidden={scrollIndicatorHidden}
      />
      <ProjectSummary
        id="project-1"
        sectionRef={projectOne}
        visible={visibleSections.includes(projectOne.current)}
        index={1}
        title="Nexus Dot"
        description="A social Networking Application for people who are interested in Learning new technologies, where people can share resources on various technologies and tools, they come across."
        buttonText="View project"
        buttonLink="/projects/smart-sparrow"
        model={{
          type: 'laptop',
          alt: 'Nexus Login screen',
          textures: [
            {
              srcSet: [nexus2, nexus1],
              // src: nexus1,
              placeholder: sprTexturePlaceholder,
            },
          ],
        }}
      />
      <ProjectSummary
        id="project-2"
        alternate
        sectionRef={projectTwo}
        visible={visibleSections.includes(projectTwo.current)}
        index={2}
        title="Edition 0"
        description="A web 3.0 website to sell Limited Edition Assets, developed using next.js, ganache, solidity, and metamask. Users can authenticate via their crypto wallets(Metamask) and buy assets using cryptocurrency, where 20% of the share goes to a charity. "
        buttonText="Github link"
        buttonLink="https://github.com/SaiSakthiMk"
        model={{
          type: 'phone',
          alt: 'App login screen',
          textures: [
            {
              srcSet: [edition1, edition1],
              placeholder: gamestackTexturePlaceholder,
            },
            {
              srcSet: [edition2, edition1],
              placeholder: gamestackTexture2Placeholder,
            },
          ],
        }}
      />

      <ProjectSummary
        id="project-3"
        sectionRef={projectThree}
        visible={visibleSections.includes(projectThree.current)}
        index={3}
        title="Ideate"
        description="Ideate is a website built to grow the blogging community. People can share thier ideas and inspirations on any subject on Ideate."
        buttonText="View project"
        buttonLink="/projects/Slice"
        model={{
          type: 'laptop',
          alt: 'Image of Ideate front',
          textures: [
            {
              srcSet: [Ideate1, Ideate2],
              placeholder: sliceTexturePlaceholder,
            },
          ],
        }}
      />

      <Profile
        sectionRef={details}
        visible={visibleSections.includes(details.current)}
        id="details"
      />
      <Footer />
    </div>
  );
};
