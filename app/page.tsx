import HeroHeader from "../components/HeroHeader";
import SkillFocusGrid from "../components/SkillFocusGrid";
import WeeklySprintCarousel from "../components/WeeklySprintCarousel";
import DeltaModuleMatrix from "../components/DeltaModuleMatrix";
import ScenarioDeck from "../components/ScenarioDeck";
import AssessmentPanel from "../components/AssessmentPanel";
import ActionConsole from "../components/ActionConsole";
import {
  assessmentPrompts,
  deltaModules,
  scenarioDrills,
  skillFocuses,
  weeklySprints
} from "../lib/mentor-data";

const Page = () => (
  <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-10 px-6 py-10 sm:px-8 sm:py-12">
    <HeroHeader />
    <SkillFocusGrid focuses={skillFocuses} />
    <WeeklySprintCarousel sprints={weeklySprints} />
    <DeltaModuleMatrix modules={deltaModules} />
    <ScenarioDeck drills={scenarioDrills} />
    <AssessmentPanel prompts={assessmentPrompts} />
    <ActionConsole />
  </main>
);

export default Page;
