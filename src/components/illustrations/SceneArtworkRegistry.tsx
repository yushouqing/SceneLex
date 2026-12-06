import { ClassroomArtwork } from './ClassroomArtwork';
import { PeopleRoutinesArtwork } from './PeopleRoutinesArtwork';
import { KitchenArtwork } from './KitchenArtwork';
import { CoffeeShopArtwork } from './CoffeeShopArtwork';
import { ClothingWardrobeArtwork } from './ClothingWardrobeArtwork';
import { HealthClinicArtwork } from './HealthClinicArtwork';
import { CommunityCyberArtwork } from './CommunityCyberArtwork';
import { AirportTravelArtwork } from './AirportTravelArtwork';
import { JobInterviewArtwork } from './JobInterviewArtwork';
import { WorkplaceITArtwork } from './WorkplaceITArtwork';
import { AcademicWritingArtwork } from './AcademicWritingArtwork';
import { RecreationHobbiesArtwork } from './RecreationHobbiesArtwork';
import { TopicVisualBoardArtwork } from './TopicVisualBoardArtwork';
import { getClayArtworkUrl } from './ClayArtworkMap';
import { TOPIC_VISUALS } from '@/data/scenes';

export interface SceneArtworkProps {
  sceneId: string;
  parallax?: { x: number; y: number };
  revealedIds?: Set<string>;
}

export function SceneArtwork({ sceneId, parallax, revealedIds }: SceneArtworkProps) {
  const clayUrl = getClayArtworkUrl(sceneId);
  if (clayUrl) {
    return (
      <g aria-hidden="true">
        <rect x="0" y="0" width="1200" height="760" fill="#FAF8F4" />
        <image
          href={clayUrl}
          x="0"
          y="0"
          width="1200"
          height="760"
          preserveAspectRatio="xMidYMid slice"
        />
      </g>
    );
  }

  const topicVisual = TOPIC_VISUALS[sceneId];
  if (topicVisual) {
    return (
      <TopicVisualBoardArtwork
        visual={topicVisual}
        parallax={parallax}
        revealedIds={revealedIds}
      />
    );
  }

  switch (sceneId) {
    case 'unit-01-classroom':
      return <ClassroomArtwork />;
    case 'unit-02-people':
      return <PeopleRoutinesArtwork />;
    case 'unit-03-kitchen':
      return <KitchenArtwork />;
    case 'unit-04-coffee-shop':
      return <CoffeeShopArtwork />;
    case 'unit-05-clothing':
      return <ClothingWardrobeArtwork />;
    case 'unit-06-health-insurance':
      return <HealthClinicArtwork />;
    case 'unit-07-community':
      return <CommunityCyberArtwork />;
    case 'unit-08-transportation':
      return <AirportTravelArtwork />;
    case 'unit-09-job-search':
      return <JobInterviewArtwork />;
    case 'unit-10-workplace':
      return <WorkplaceITArtwork />;
    case 'unit-11-academic':
      return <AcademicWritingArtwork />;
    case 'unit-12-recreation':
      return <RecreationHobbiesArtwork />;
    default:
      return <KitchenArtwork />;
  }
}
