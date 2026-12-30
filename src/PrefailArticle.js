import { PREFAIL_POST } from './Blog';
import oilTrials from './assets/blog/prefail/oil-container-trials.webp';
import bottleTrial from './assets/blog/prefail/water-bottle-trial.webp';
import simulationObjects from './assets/blog/prefail/simulation-objects.webp';

const PRODUCT_URL = 'https://americas.shop.elephantrobotics.com/products/mycobot-280-pi-worlds-smallest-and-lightest-six-axis-collaborative-robot';
const RESEARCH_URL = 'https://americas.shop.elephantrobotics.com/blogs/robotics-research-publications-2/prefail-predictive-feasibility-from-accumulated-introspective-logs';

function ExternalLink({ href, children }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline">{children}</a>;
}

function ResearchFigure({ src, alt, width, height, caption }) {
  return (
    <figure className="my-6 md:my-8 md:max-w-2xl md:mx-auto">
      <img src={src} alt={alt} width={width} height={height} loading="lazy" className="w-full h-auto rounded border border-gray-200" />
      <figcaption className="text-sm text-gray-500 mt-2 leading-relaxed">{caption}</figcaption>
    </figure>
  );
}

function DemoVideo({ id, title, start = 0 }) {
  const watchUrl = `https://www.youtube.com/watch?v=${id}${start ? `&t=${start}s` : ''}`;
  return (
    <figure className="my-6 md:my-8">
      <iframe
        title={title}
        src={`https://www.youtube-nocookie.com/embed/${id}${start ? `?start=${start}` : ''}`}
        className="w-full aspect-video rounded border border-gray-200"
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
      <figcaption className="text-sm text-gray-500 mt-2 flex flex-wrap gap-x-2 justify-between">
        <span>{title}</span>
        <ExternalLink href={watchUrl}>Watch on YouTube ↗</ExternalLink>
      </figcaption>
    </figure>
  );
}

const RESULTS = [
  { value: '478', label: 'Planning trials' },
  { value: '90%', label: 'Failure prediction precision' },
  { value: '37.7%', label: 'Estimated planning time saved' },
];

const ARTICLE_SECTIONS = [
  { id: 'mycobot-heading', label: 'Why the myCobot 280 Pi?' },
  { id: 'prefail-heading', label: 'How PREFAIL works' },
  { id: 'results-heading', label: 'Experimental results' },
  { id: 'physical-heading', label: 'From simulation to hardware' },
  { id: 'conclusion-heading', label: 'Accessible robotics' },
  { id: 'further-reading-heading', label: 'Further reading' },
];

function ArticleContents() {
  return (
    <nav aria-label="On this page" className="hidden xl:block self-start sticky top-24 border-l border-gray-200 pl-5 text-sm">
      <p className="font-semibold mb-4">On this page</p>
      <ul className="space-y-3 leading-relaxed">
        {ARTICLE_SECTIONS.map(({ id, label }) => (
          <li key={id}>
            <a href={`${PREFAIL_POST.href}/${id}`} className="nav-link text-gray-500 transition-colors">{label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function PrefailArticle() {
  return (
    <article className="blog-article mb-16 xl:grid xl:grid-cols-[minmax(0,1fr)_13rem] xl:gap-x-12">
      <a href="#blog" className="nav-link text-sm text-gray-500 transition-colors xl:col-span-2 xl:justify-self-start">← Back to blog</a>
      <header className="mt-6 mb-8 md:mb-12 md:max-w-4xl xl:col-span-2">
        <p className="text-sm text-gray-500 mb-3"><time dateTime={PREFAIL_POST.dateTime}>{PREFAIL_POST.date}</time> · Robotics &amp; AI</p>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight leading-tight grad-text mb-4">{PREFAIL_POST.title}</h1>
        <p className="text-xl md:text-2xl md:max-w-3xl text-gray-600 leading-relaxed mb-4">Turning motion-planning failures into knowledge through my graduate research in collaboration with Elephant Robotics.</p>
        <p className="text-sm font-semibold">Saurabh Gaglani</p>
      </header>

      <div className="space-y-5 leading-relaxed md:text-lg md:leading-relaxed md:space-y-7 min-w-0">
        <p>Imagine asking a robot to pick up a water bottle. A language model can understand the request, identify the object, and propose an action. The difficult part is determining whether the robot can actually perform that action. Can its gripper hold the bottle? Can its joints reach the required pose? Is there enough room to approach and lift it?</p>
        <p>For my master’s project at California State University, Northridge, I wanted to find a way for robots to learn the answers to these questions from their own planning experience. The result was <strong>PREFAIL (Predictive Feasibility From Accumulated Introspective Logs)</strong>, a framework that learns to predict whether a manipulation task is likely to fail before running a full motion planner. The robot at the center of the project was Elephant Robotics’ myCobot 280 Pi.</p>

        <section className="pt-5" aria-labelledby="mycobot-heading">
          <h2 id="mycobot-heading" className="text-2xl font-semibold mb-4">Why I chose the myCobot 280 Pi</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-5 md:gap-8 items-start mb-5">
            <figure>
              <img src={PREFAIL_POST.image} alt="White myCobot 280 arm with adaptive gripper beside household objects on a tabletop" width="880" height="980" className="w-full h-auto rounded border border-gray-200" />
              <figcaption className="text-sm text-gray-500 mt-2">My desktop setup for pick-and-place experiments. From the graduate project, Fig. 6.</figcaption>
            </figure>
            <div>
              <p className="mb-4">The <ExternalLink href={PRODUCT_URL}>myCobot 280 Pi</ExternalLink> brought a full six-axis manipulator into a space small enough to conduct experiments at my desk. Its Raspberry Pi platform and support for ROS and Python were an excellent fit for the perception, planning, and control components I wanted to bring together.</p>
              <dl className="border-y border-gray-200 divide-y divide-gray-200 dark:divide-gray-800 text-sm">
                <div className="flex justify-between gap-2 py-2"><dt className="text-gray-500">Degrees of freedom</dt><dd className="font-semibold">6</dd></div>
                <div className="flex justify-between gap-2 py-2"><dt className="text-gray-500">Working radius</dt><dd className="font-semibold">280 mm</dd></div>
                <div className="flex justify-between gap-2 py-2"><dt className="text-gray-500">Rated payload</dt><dd className="font-semibold">250 g</dd></div>
                <div className="flex justify-between gap-2 py-2"><dt className="text-gray-500">Test gripper aperture</dt><dd className="font-semibold">~38 mm</dd></div>
              </dl>
            </div>
          </div>
          <p className="mb-4">The compact design was particularly valuable for this research. Within a small workspace, slight changes to an object’s position, dimensions, or approach angle can change a feasible grasp into an infeasible one. That gave me a rich range of planning outcomes to learn from while keeping the experimental setup accessible and manageable.</p>
          <p>Elephant Robotics’ software ecosystem was equally important. Using ROS 2 Humble, MoveIt 2, MoveIt Task Constructor (MTC), and the company’s Python library, <code className="text-sm">pymycobot</code>, I could develop a simulation of the arm, collect structured planning diagnostics, and connect the same planning pipeline to the physical myCobot. It made the platform a practical bridge between robotics research and real-world experimentation.</p>
          <DemoVideo id="BwEZXYk-cx4" title="myCobot 280 collaboration video" />
        </section>

        <section className="pt-5" aria-labelledby="prefail-heading">
          <h2 id="prefail-heading" className="text-2xl font-semibold mb-4">How PREFAIL works</h2>
          <p className="mb-4">A typical task-and-motion planner breaks a pick-and-place request into stages such as generating a grasp, solving inverse kinematics, approaching the object, lifting it, and placing it. When a stage fails, the planner produces diagnostic information. PREFAIL saves those outcomes, including successful plans, so that future requests can benefit from past experience.</p>
          <figure className="my-6 border border-gray-200 rounded p-4 sm:p-5">
            <ol className="flex flex-col sm:flex-row items-stretch gap-3 text-sm text-center">
              <li className="flex-1 border border-gray-200 rounded p-3"><strong>Task request</strong><span className="block text-gray-500 mt-1">Object &amp; pose</span></li>
              <li className="self-center text-gray-400" aria-hidden="true"><span className="sm:hidden">↓</span><span className="hidden sm:inline">→</span></li>
              <li className="flex-1 border border-gray-200 rounded p-3"><strong className="grad-text">PREFAIL</strong><span className="block text-gray-500 mt-1">Predict feasibility</span></li>
              <li className="self-center text-gray-400" aria-hidden="true"><span className="sm:hidden">↓</span><span className="hidden sm:inline">→</span></li>
              <li className="flex-1 border border-gray-200 rounded p-3"><strong>MoveIt</strong><span className="block text-gray-500 mt-1">Plan if admitted</span></li>
            </ol>
            <div className="mt-4 pt-4 border-t border-gray-200 text-sm text-gray-600 text-center leading-relaxed">Likely infeasible requests receive an early rejection. Planner outcomes feed back into the feasibility memory to improve future predictions.</div>
            <figcaption className="text-sm text-gray-500 mt-3 text-center">Simplified PREFAIL architecture, adapted from Fig. 3 of my thesis.</figcaption>
          </figure>
          <p className="mb-4">The predictor is a lightweight Random Forest trained on seven features describing the object’s geometry and its position relative to the robot. These include distance, angle, height, dimensions, shape, and size relative to the gripper. The training labels come directly from MoveIt’s planning results, while the stage-level diagnostics are retained for further analysis.</p>
          <p>Before invoking MoveIt on a new task, PREFAIL estimates the likelihood of success. A low probability triggers an early rejection, which can be communicated to the language model so it can propose a different arrangement or action. Requests that pass the filter still go through the regular motion planner.</p>
          <ResearchFigure src={simulationObjects} alt="Nine simulated object configurations around the myCobot model, including cubes, boxes and cylinders" width={924} height={765} caption="Nine primary objects used in the simulation experiments, spanning different shapes and sizes. From Fig. 7 of the thesis." />
        </section>

        <section className="pt-5" aria-labelledby="results-heading">
          <h2 id="results-heading" className="text-2xl font-semibold mb-4">What the experiments showed</h2>
          <p className="mb-5">I collected 478 planning trials in simulation across 11 object configurations, including cubes, cylinders, and household-object proxies. The dataset contained 225 successful plans and 253 failures, giving the model a broad view of the myCobot’s manipulation capabilities.</p>
          <dl className="grid grid-cols-3 gap-3 border-y border-gray-200 py-5 my-6">
            {RESULTS.map(({ value, label }) => (
              <div key={label}>
                <dt className="text-2xl sm:text-3xl font-semibold grad-text mb-1">{value}</dt>
                <dd className="text-xs sm:text-sm text-gray-500 leading-snug">{label}</dd>
              </div>
            ))}
          </dl>
          <p className="mb-4">On repeated random train-test splits, PREFAIL achieved 88.6% accuracy and 90% precision when identifying failures. When tested on held-out workspace regions, it identified 90.8% of failing configurations. Applying that recall to the recorded planning times gives an estimated 37.7% reduction in total planning computation, equivalent to about 58 minutes of avoided computation across the dataset.</p>
          <p className="mb-4">The response to unfamiliar objects was more mixed, with 68.9% accuracy in the leave-one-object-out evaluation. This is a valuable insight for further research: an arm can learn useful feasibility patterns with relatively little experience, and a more diverse set of grasps and objects can help it learn even more.</p>
          <p>With the same framework and a newly collected dataset, I also tested a simulated Franka Emika Panda and obtained 91.4% accuracy. Starting with the myCobot gave me an accessible foundation for developing a technique that can be adapted to other robot platforms.</p>
        </section>

        <section className="pt-5" aria-labelledby="physical-heading">
          <h2 id="physical-heading" className="text-2xl font-semibold mb-4">From simulation to a real robot</h2>
          <p className="mb-4">The most exciting stage was bringing the prediction system to the physical myCobot. An RGB-D camera provides a point cloud of the workspace, which is processed to estimate the objects’ shapes and poses. A language model interprets the user’s request and calls the manipulation pipeline. PREFAIL evaluates the resulting configuration, and MoveIt plans and executes motions on the arm for admitted requests.</p>
          <ResearchFigure src={oilTrials} alt="Four successive photographs of the real myCobot arm grasping, lifting, moving and placing an oil container" width={1384} height={1384} caption="Physical oil-container trials. The simulation-trained predictor admitted feasible requests and MoveIt executed the corresponding motions on the myCobot. From Fig. 4 of the thesis." />
          <p className="mb-4">In one physical experiment, the myCobot successfully handled an oil container after PREFAIL admitted the request. I also tested a water bottle whose body was wider than the gripper. The system allowed planning to continue, and the arm grasped the narrower cap. It was a great example of how object geometry, grasp selection, and the robot’s dexterity work together.</p>
          <ResearchFigure src={bottleTrial} alt="Overhead views of the myCobot positioning its gripper around the water bottle cap and moving the bottle" width={1170} height={902} caption="Water-bottle manipulation using a cap grasp on the physical myCobot. From Fig. 5 of the thesis." />
          <p>These were preliminary physical trials using the predictor trained on simulated planning records. A larger hardware evaluation will let me measure perception and execution errors, and incorporate actual grasp outcomes into the feasibility memory. Having a programmable, accessible arm already integrated with the full pipeline makes that next stage possible.</p>
          <DemoVideo id="aPKAyMz0q7w" start={83} title="myCobot 280 project collaboration video" />
        </section>

        <section className="pt-5" aria-labelledby="conclusion-heading">
          <h2 id="conclusion-heading" className="text-2xl font-semibold mb-4">Building the next generation of accessible robotics</h2>
          <p className="mb-4">What I appreciated about working with the myCobot 280 was the ability to explore a complete robotics stack on a desktop platform. I could work on perception, language-model integration, robot kinematics, motion planning, machine learning, and hardware execution within the same project. For students and researchers interested in embodied AI, that combination opens up an impressive range of experiments.</p>
          <p>I’m grateful to Elephant Robotics for their collaboration and assistance with the myCobot platform, and to my advisor, Dr. Ruting Jia, and the CSUN graduate project committee for supporting this research. I’m excited to keep exploring how robots can learn from their own experiences and make more informed decisions about the physical world.</p>
        </section>

        <aside className="border-t border-gray-200 pt-6 mt-8">
          <h2 id="further-reading-heading" className="text-xl font-semibold mb-3">Further reading</h2>
          <ul className="space-y-3 text-sm leading-relaxed">
            <li><ExternalLink href={RESEARCH_URL}>PREFAIL: Predictive Feasibility From Accumulated Introspective Logs ↗</ExternalLink><p className="text-gray-500">Elephant Robotics’ research feature and link to the full paper. Saurabh Mahesh Gaglani, M.S. graduate project, CSUN, August 2026.</p></li>
            <li><ExternalLink href={PRODUCT_URL}>Explore the myCobot 280 Pi ↗</ExternalLink><p className="text-gray-500">Elephant Robotics’ six-axis desktop arm, specifications, and development ecosystem.</p></li>
          </ul>
        </aside>
      </div>
      <ArticleContents />
      <span className="section-tail xl:col-span-2" />
    </article>
  );
}
