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
import { ClayDioramaStage } from './ClayStudioDefs';
import { getClayArtworkUrl } from './ClayArtworkMap';
import type { TopicVisualMetadata } from '@/data/topics/builder';

export interface SceneArtworkProps {
  sceneId: string;
  topicVisual?: TopicVisualMetadata | null;
  parallax?: { x: number; y: number };
  revealedIds?: Set<string>;
}

const FLAGSHIP_ACCENT_BY_ID: Record<string, string> = {
  'unit-01-classroom': '#15803D',
  'unit-02-people': '#0D9488',
  'unit-03-kitchen': '#65A30D',
  'unit-04-coffee-shop': '#C2410C',
  'unit-05-clothing': '#DB2777',
  'unit-06-health-insurance': '#0284C7',
  'unit-07-community': '#7C3AED',
  'unit-08-transportation': '#2563EB',
  'unit-09-job-search': '#0F766E',
  'unit-10-workplace': '#4F46E5',
  'unit-11-academic': '#B45309',
  'unit-12-recreation': '#059669',
};

function renderFlagshipSvg(sceneId: string) {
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

export function SceneArtwork({ sceneId, topicVisual, parallax, revealedIds }: SceneArtworkProps) {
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

  if (topicVisual) {
    return (
      <TopicVisualBoardArtwork
        visual={topicVisual}
        parallax={parallax}
        revealedIds={revealedIds}
      />
    );
  }

  const accent = FLAGSHIP_ACCENT_BY_ID[sceneId] ?? '#0F766E';
  return (
    <ClayDioramaStage uid={`flagship-${sceneId}`} accentColor={accent} sculptWholeScene>
      {renderFlagshipSvg(sceneId)}
    </ClayDioramaStage>
  );
}
