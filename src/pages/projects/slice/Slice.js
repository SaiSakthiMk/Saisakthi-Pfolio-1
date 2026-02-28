// import sliceAnnotationLarge from 'assets/slice-annotation-large.png';
// import sliceAnnotationPlaceholder from 'assets/slice-annotation-placeholder.png';
// import sliceAnnotation from 'assets/slice-annotation.png';
// import sliceAppLarge from 'assets/slice-app-large.jpg';
// import sliceAppPlaceholder from 'assets/slice-app-placeholder.jpg';
// import sliceApp from 'assets/slice-app.jpg';
// import sliceBackgroundBarLarge from 'assets/slice-background-bar-large.jpg';
// import sliceBackgroundBarPlaceholder from 'assets/slice-background-bar-placeholder.jpg';
// import sliceBackgroundBar from 'assets/slice-background-bar.jpg';
// import sliceBackgroundLarge from 'assets/slice-background-large.jpg';
// import sliceBackgroundPlaceholder from 'assets/slice-background-placeholder.jpg';
// import sliceBackground from 'assets/slice-background.jpg';
import sliceIrlPlaceholder from 'assets/slice-irl-placeholder.jpg';
// import sliceIrl from 'assets/slice-irl.jpg';
// import sliceSidebarAnnotationsLarge from 'assets/slice-sidebar-annotations-large.png';
import sliceSidebarAnnotationsPlaceholder from 'assets/slice-sidebar-annotations-placeholder.png';
// import sliceSidebarAnnotations from 'assets/slice-sidebar-annotations.png';
// import sliceSidebarLayersLarge from 'assets/slice-sidebar-layers-large.png';
import sliceSidebarLayersPlaceholder from 'assets/slice-sidebar-layers-placeholder.png';
// import sliceSidebarLayers from 'assets/slice-sidebar-layers.png';
// import sliceSlidesLarge from 'assets/slice-slides-large.jpg';
import sliceSlidesPlaceholder from 'assets/slice-slides-placeholder.jpg';
// import sliceSlides from 'assets/slice-slides.jpg';
import { Footer } from 'components/Footer';
import { Image } from 'components/Image';
import { Meta } from 'components/Meta';

import nexus1 from 'assets/nexus3.png';
import nexus2 from 'assets/nexus2.png';
import Ideate1 from 'assets/Ideate1.png';
import Ideate2 from 'assets/ideate2.png';
import Ideate3 from 'assets/ideate3.png';
import Ideate4 from 'assets/ideate4.png';
import sanity1 from 'assets/sanity1.png';

// import edition1 from 'assets/edition1.png';
// import edition2 from 'assets/edition2.png';
import {
  // ProjectBackground,
  ProjectContainer,
  // ProjectHeader,
  ProjectImage,
  ProjectSection,
  ProjectSectionColumns,
  ProjectSectionContent,
  ProjectSectionHeading,
  ProjectSectionText,
  ProjectTextRow,
} from 'layouts/Project';
import { Fragment } from 'react';
import { media } from 'utils/style';
import styles from './Slice.module.css';

const title = 'Nexus Dot';
const description = 'A social Networking Application';
// const roles = ['User Research', 'UX Design', 'Interface Design'];

export const Slice = () => {
  return (
    <Fragment>
      <Meta title={title} prefix="Projects" description={description} />
      <ProjectContainer className={styles.slice}>
        {/* <ProjectBackground
          src={sliceBackground}
          srcSet={`${sliceBackground.src} 1280w, ${sliceBackgroundLarge.src} 2560w`}
          placeholder={sliceBackgroundPlaceholder}
          opacity={0.8}
        /> */}
        {/* <ProjectHeader
          title={title}
          description={description}
          url="https://www.best.edu.au/s/q2yjjvl7?data=8%404!9%4020303!10%40-15087&version=1"
          roles={roles}
        /> */}
        <ProjectSection padding="top">
          <ProjectSectionContent>
            <ProjectImage
              srcSet={[Ideate1, nexus2]}
              placeholder={nexus1}
              alt="Its nexus dot."
              sizes={`(max-width: ${media.mobile}px) 100vw, (max-width: ${media.tablet}px) 90vw, 80vw`}
            />
          </ProjectSectionContent>
        </ProjectSection>
        <ProjectSection>
          <ProjectSectionColumns centered className={styles.columns}>
            <div className={styles.imagesText}>
              <ProjectSectionHeading>Bringing it together</ProjectSectionHeading>
              <ProjectSectionText>
                Ideate is a website built to grow the blogging community. People can share
                thier ideas and inspirations on any subject on Ideate.
              </ProjectSectionText>
              {/* <ProjectSectionText>hello Buddy</ProjectSectionText> */}
            </div>
            <div className={styles.sidebarImages}>
              <Image
                className={styles.sidebarImage}
                srcSet={[Ideate4, Ideate4]}
                placeholder={sliceSidebarLayersPlaceholder}
                alt="The layers sidebar design, now with user profiles."
                sizes={`(max-width: ${media.mobile}px) 200px, 343px`}
              />
              <Image
                className={styles.sidebarImage}
                srcSet={[Ideate3, Ideate3]}
                placeholder={sliceSidebarAnnotationsPlaceholder}
                alt="Multiple user annotations on a shared layer."
                sizes={`(max-width: ${media.mobile}px) 200px, 343px`}
              />
            </div>
          </ProjectSectionColumns>
        </ProjectSection>
        <ProjectSection light>
          <ProjectSectionContent>
            <ProjectTextRow>
              <ProjectSectionHeading>TECH STACK USED</ProjectSectionHeading>
              <ProjectSectionText>
                To build this project, I have used Next.js for the frontend,
                Framer-motions, and Sanity CMS for the Content Management system. The
                content of the blog will be writtern in the sanity cms. It will be updated
                in the blog on hot reload. This is a Medium like blog, anyone can share
                thier Ideas or content through this.
              </ProjectSectionText>
            </ProjectTextRow>
            <Image
              srcSet={[sanity1, sanity1]}
              placeholder={sliceSlidesPlaceholder}
              alt="The new My Slides tab in slice, showing annotated and favorited slides."
              sizes={`(max-width: ${media.mobile}px) 500px, (max-width: ${media.tablet}px) 800px, 1000px`}
            />
          </ProjectSectionContent>
        </ProjectSection>

        <ProjectSection>
          <ProjectSectionContent>
            <Image
              src={Ideate2}
              placeholder={sliceIrlPlaceholder}
              alt="Comment section of Ideate"
            />
          </ProjectSectionContent>
        </ProjectSection>
      </ProjectContainer>
      <Footer />
    </Fragment>
  );
};
